/**
 * Desiglicious 3000 on the Solana FUB studio (/builder/fub/{draft}): the testnet vending machine (markup and UX of
 * resources/views/fub-v1/studio.blade.php, .fub-vm*) wired to Solana through ./assistant/session.mjs.
 *
 *   sign-in  = SIWS with the studio's wallet (window.FlovatarWallet on the site host); free, no transaction
 *   access   = a draft grant from this site (owner session + CSRF), carried by the draft's Desiglicious conversation
 *   messages = any number while the tank pays (sizes, prices and the name come from the assistant's /meta)
 *   refill   = FUB `refill_tank` on Solana: burns the wallet's ĐUST (Token-2022), credited once finalized
 *   voice    = /transcriptions with the same session
 *
 * The bearer token and the grant live ONLY in the session closure (never in Alpine state, the DOM, a URL or storage).
 * Mixed into the studio component with property descriptors (see index.js `mix`).
 */
import {createAssistant} from './assistant/session.mjs';
import {fmtDust, fmtDust2, mmss, refillProblem, parseDust, voiceLimit, voiceCost, receiptText, receiptShort, tankPercent, messagesLeft, fmtDustShort, subVendor, subLine, engineTag, subBridgeTitle, subVendorOption, subVendorNote, lastPaused} from '../fub/util.mjs';
import {mdToHtml} from '../fub/md.mjs';

export const A_UNREACHABLE = 'The assistant is not reachable right now. Close and reopen the panel to try again.';
export const A_SLOW = 'Still thinking\u2026 this level can take a few minutes.';
export const A_QUEUED = 'Queued: waiting for a free slot (other requests are running).';
const A_READS = ['get_draft', 'get_item_svg', 'validate_svg', 'plan_work'];
const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
const focusables = (root) => (root ? Array.from(root.querySelectorAll(FOCUSABLE)).filter((el) => el.offsetParent !== null) : []);
export function trapTab(e, root) {
    const f = focusables(root);
    if (!f.length) { e.preventDefault(); return; }
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || !root.contains(document.activeElement))) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && (document.activeElement === last || !root.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
}

/** Public meta of the assistant (name, sizes, refill range, voice) in the shape the machine markup reads. */
export function machineMeta(m) {
    if (!m || typeof m !== 'object') { return null; }
    const levels = (Array.isArray(m.levels) ? m.levels : []).filter((l) => l && typeof l.key === 'string')
        .map((l) => ({key: l.key, name: String(l.name || l.key), indicativeDust: Number(l.indicativeDust || 0), minToStart: Number(l.minToStart || 0), maxSteps: Number(l.maxSteps || 0)}));
    const r = m.refill || {};
    const min = Math.max(100, Number(r.min) || 100);
    const max = Math.min(10000000, Number(r.max) || 10000000);
    const chips = (Array.isArray(r.chips) ? r.chips : (m.refillPresets || [])).map(Number).filter((n) => Number.isFinite(n) && n >= min && n <= max);
    return {name: String(m.name || 'Design assistant'), note: m.note ? String(m.note) : '', levels, refill: {min, max, chips}, voice: m.voice || null};
}

const blankMachine = () => ({open: true, meta: null, authed: false, conv: null, messages: [], input: '', level: '', busy: '', error: '', tank: null, recording: false,
    refillAmount: '', confirm: null, dry: false, paused: null, convTotal: 0, live: null, recSec: 0, recLimit: 0, voiceNote: '', refillNote: '', refillSig: null, stick: true,
    unseen: 0, slotOpen: false, slotSeen: false, wide: false, peak: 0, sub: null, subBusy: false, subNote: ''});

/**
 * Admin-only engine switch (Desiglicious subscription engine, TEST ONLY: desiglicious docs/SUBSCRIPTIONS.md). The
 * server answers /admin/subscription only for admin wallets (404 for everyone else), so non-admins never get `sub`
 * and the panel is never rendered for them. Helpers live in fub/util.mjs (shared with the Flow studio).
 */
export {subVendor, subLine, engineTag, subBridgeTitle, subVendorOption, subVendorNote};

/**
 * @param {object} deps {boot: SolFubAssistant::bootstrap() or null, walletFor, chain, mock, csrf, explorerTx, dustOf}
 */
export function machineMixin(deps) {
    let session = null;
    let started = null;
    const boot = deps.boot && deps.boot.apiBase ? deps.boot : null;
    const runKey = (id) => 'sfA:run:' + id;
    const peakKey = (w) => 'sfA:peak:' + (w || '');
    const ss = () => { try { return window.sessionStorage; } catch (e) { return null; } };
    const ls = () => { try { return window.localStorage; } catch (e) { return null; } };

    return {
        assistant: null,     // machine state (public only)
        assistantName: 'Design assistant',
        rf: null,            // refill dialog state
        dust: 0,             // the wallet's ĐUST in Đ (refill dialog)
        sol: null,           // the wallet's SOL (fees)
        fmtDust2, fmtDustShort, mmss,
        get hasAssistant() { return !!boot && !deps.mock; },
        aSession() {
            if (!session) {
                session = createAssistant({
                    boot, walletFor: deps.walletFor, chain: deps.chain, csrf: deps.csrf,
                    page: {origin: window.location.origin, host: window.location.host, cluster: (window.SOLFUB || {}).cluster, programId: (window.SOLFUB || {}).programId},
                    onState: (s) => this.aOnState(s),
                });
            }
            return session;
        },
        aOnState(s) {
            const A = this.assistant;
            if (!A) { return; }
            if (A.authed && !s.authed) { A.authed = false; A.conv = null; A.tank = null; } // wallet change / sign-out cleared the session
            if (this.rf && this.rf.busy && this.rf.plan === 'signing' && s.refillStatus) { this.rf.busy = s.refillStatus; A.busy = s.refillStatus; }
        },
        /** x-effect: the studio's wallet, server session and open draft (a wallet change signs the machine out). */
        aBind(wallet, signedIn, draftId) {
            if (!this.hasAssistant) { return; }
            const r = this.aSession().bind({walletId: wallet ? wallet.id : null, address: wallet ? wallet.address : null, signedIn: signedIn || null, draftId: draftId || 0});
            if (r === 'cleared' && this.assistant) { Object.assign(this.assistant, {authed: false, conv: null, tank: null, messages: [], busy: '', error: 'Your wallet changed: sign in to the assistant again.'}); }
        },
        async aMeta() {
            const s = this.aSession();
            started = started || s.start();
            if (!(await started)) { started = null; throw new Error(s.state.refusal || A_UNREACHABLE); }
            const m = machineMeta(s.publicMeta());
            if (m && m.name) { this.assistantName = m.name; }
            return m;
        },
        /** the section button shows the assistant's name before it is opened */
        aPeek() { if (this.hasAssistant) { this.aMeta().catch(() => { /* the button keeps its generic label */ }); } },
        async openAssistant() {
            if (!this.hasAssistant) { return; }
            this.assistant = this.assistant || blankMachine();
            const A = this.assistant;
            A.open = true;
            this.tab = 'assistant';
            this.$nextTick(() => {
                const vm = this.$root.querySelector('[data-fub=assistant]');
                const cs = vm ? getComputedStyle(vm) : null; // same measure as the container query: the content box
                A.wide = !!(vm && vm.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) >= 540);
                if (A.wide && !A.slotSeen) { A.slotOpen = true; }
                A.slotSeen = true;
            });
            if (!A.busy) { A.error = ''; }
            A.peak = A.peak || Number((ls() && ls().getItem(peakKey(this.wallet && this.wallet.address))) || 0);
            this.aBind(this.wallet, this.signedIn, this.d && this.d.id);
            try { A.meta = await this.aMeta(); } catch (e) { A.error = e.message || A_UNREACHABLE; return; }
            A.level = A.level || (A.meta.levels[0] && A.meta.levels[0].key) || '';
            A.refillAmount = A.refillAmount || String(A.meta.refill.chips[1] || A.meta.refill.chips[0] || A.meta.refill.min);
            A.authed = this.aSession().hasToken();
            if (!A.authed) { return; }
            try { await this.aRefresh(); await this.aResume(); } catch (e) { this.aFail(e); }
        },
        aFail(e) {
            const A = this.assistant;
            if (e && e.status === 401) { A.authed = false; A.conv = null; this.aSession().signOut(); A.error = 'Your assistant session expired. Please sign in again.'; return; }
            A.error = (e && e.message ? e.message : A_UNREACHABLE).slice(0, 400);
        },
        async aLogin() {
            const A = this.assistant;
            if (!this.wallet) { this.openWallets(); return; }
            A.busy = 'Sign the login message in your wallet\u2026';
            A.error = '';
            try {
                this.aBind(this.wallet, this.signedIn, this.d && this.d.id);
                await this.aSession().signIn();
                A.authed = true;
                A.busy = 'Opening the machine\u2026';
                await this.aRefresh();
            } catch (e) { this.aFail(e); }
            A.busy = '';
        },
        async aRefresh() {
            const A = this.assistant;
            A.tank = (await this.aSession().request('GET', '/tank')).json;
            if (!A.conv) {
                A.conv = await this.aSession().openConversation();
                A.messages = A.conv.messages || [];
                A.paused = lastPaused(A.messages);
                A.convTotal = Number(A.conv.conversationTotal || 0);
            }
            await this.aSubLoad();
        },
        /** Admins only: the subscription-engine switch state (never fails the machine; non-admins get nothing). */
        async aSubLoad() {
            const A = this.assistant;
            try {
                const me = (await this.aSession().request('GET', '/me')).json;
                if (!me || me.admin !== true) { A.sub = null; return; }
                A.sub = (await this.aSession().request('GET', '/admin/subscription')).json;
            } catch (e) { A.sub = null; }
        },
        async aSubSave(patch) {
            const A = this.assistant;
            if (!A || !A.sub || A.subBusy) { return; }
            A.subBusy = true; A.subNote = '';
            try {
                A.sub = (await this.aSession().request('POST', '/admin/subscription', {...A.sub.pref, ...patch})).json;
                A.subNote = A.sub.pref.engine === 'subscription' ? 'Saved: your next messages run on the ' + ((subVendor(A.sub) || {}).label || '') + ' subscription.' : 'Saved: back on the API-key engine.';
            } catch (e) {
                A.subNote = (e && e.body && e.body.errors ? Object.values(e.body.errors).flat().join(' ') : (e && e.message) || 'Could not save.').slice(0, 300);
                await this.aSubLoad();
            }
            A.subBusy = false;
        },
        aSubLine() { const A = this.assistant; const l = this.aLevel(); return A && A.sub ? subLine(A.sub, A.level, l ? l.name : A.level) : ''; },
        aSubVendor() { const A = this.assistant; return A ? subVendor(A.sub) : null; },
        aSubBridgeTitle() { const A = this.assistant; return subBridgeTitle(A && A.sub); },
        aSubOption(v) { const A = this.assistant; return subVendorOption(v, A && A.sub ? A.sub.dailyCap : 0); },
        aSubNote() { const A = this.assistant; return subVendorNote(A && A.sub); },
        aEngineTag(rc) { return engineTag(rc); },
        aLevelBurn(l) { return '\u2248 ' + fmtDust(Math.round(Number(l.indicativeDust || 0))) + ' / message'; },
        aSeeTank(balance) { const A = this.assistant; const b = Number(balance) || 0; if (A && b > (Number(A.peak) || 0)) { this.aPeak(b); } },
        aPeak(b) { this.assistant.peak = b; try { ls().setItem(peakKey(this.wallet && this.wallet.address), String(b)); } catch (e) { /* private mode */ } },
        aTankPct() { const A = this.assistant; return A && A.tank ? tankPercent(A.tank.balance, A.peak) : 0; },
        aTankLow() { const A = this.assistant; const l = this.aLevel(); return !!(A && A.tank) && (Number(A.tank.balance) < Number((l && l.minToStart) || 0) || this.aTankPct() <= 15); },
        aNote() { const A = this.assistant; return (A && A.meta && A.meta.note) || 'Each message burns \u0110UST for the work the assistant actually does; the run continues while your tank can pay.'; },
        aMsgsLeft() { const A = this.assistant; const l = this.aLevel(); return A && A.tank && l ? messagesLeft(A.tank.balance, l.indicativeDust, l.name) : ''; },
        aScrolled(el) {
            const A = this.assistant;
            if (!A || !el.clientHeight) { return; }
            A.stick = el.scrollHeight - el.scrollTop - el.clientHeight < 48;
            if (A.stick) { A.unseen = 0; }
        },
        aFollow(el, n) {
            const A = this.assistant;
            if (!A) { return; }
            const added = Math.max(0, n - (el._n === undefined ? n : el._n));
            el._n = n;
            const stick = A.stick !== false;
            const pin = () => { if (A.stick !== false) { el.scrollTop = el.scrollHeight; } };
            this.$nextTick(() => { if (stick) { pin(); requestAnimationFrame(pin); setTimeout(pin, 150); } else if (added) { A.unseen = (A.unseen || 0) + added; } });
        },
        aJump() {
            const A = this.assistant;
            const el = this.$root.querySelector('[data-fub=assistant-msgs]');
            A.stick = true; A.unseen = 0;
            if (el) { el.scrollTop = el.scrollHeight; }
        },
        aMd(s) { return mdToHtml(s); },
        aReceiptShort(rc) {
            let t = receiptShort(rc);
            const n = ((rc && rc.actions) || []).filter((a) => a.ok && !A_READS.includes(a.tool)).length;
            if (n) { t += (t ? ' \u00b7 ' : '') + n + (n === 1 ? ' change' : ' changes'); }
            return t;
        },
        aRefillError() { const A = this.assistant; return A && A.meta ? refillProblem(A.refillAmount, A.meta.refill.min, A.meta.refill.max) : ''; },
        aVoiceLimit() { const A = this.assistant; return A && A.meta ? voiceLimit(A.tank && A.tank.voice, A.meta.voice) : 0; },
        aVoiceRate() { const A = this.assistant; return A && A.meta && A.meta.voice ? Number(A.meta.voice.dustPerSecond || 0) : 0; },
        aRecCost() { const A = this.assistant; return voiceCost(A ? A.recSec : 0, this.aVoiceRate()); },
        aLevel() { const A = this.assistant; return A && A.meta ? A.meta.levels.find((l) => l.key === A.level) : null; },
        async aSend() {
            const A = this.assistant;
            const text = (A.input || '').trim();
            if (!text || !A.conv || A.busy) { return; }
            const lvl = this.aLevel();
            if (lvl && A.tank && Number(A.tank.balance) < Number(lvl.minToStart || 0)) { A.dry = true; A.error = 'Your tank needs at least ' + fmtDust2(lvl.minToStart) + ' to start a ' + lvl.name + ' message. Refill to continue.'; return; }
            A.busy = 'Thinking\u2026'; A.error = ''; A.dry = false; A.paused = null; A.live = {burned: 0, steps: 0}; A.stick = true; A.unseen = 0;
            A.messages.push({role: 'user', content: text});
            A.input = '';
            A.sentAt = Date.now();
            const slow = setTimeout(() => { if (A.busy === 'Thinking\u2026') { A.busy = A_SLOW; } }, 12000);
            try {
                const r = (await this.aSession().request('POST', '/conversations/' + Number(A.conv.id) + '/messages', {content: text, level: A.level})).json;
                await this.aFinish(r, false);
            } catch (e) {
                this.aFail(e);
                await this.aTank();
            }
            clearTimeout(slow);
            A.busy = '';
            A.live = null;
        },
        /** Reply, or a background run (202 {pending: {run}}) polled until its reply is in the conversation. */
        async aFinish(r, resumed) {
            const A = this.assistant;
            if (r.pending) {
                A.busy = A_SLOW;
                if (r.tank) { A.tank = {...(A.tank || {}), ...r.tank}; }
                const run = Number(r.pending.run) || 0;
                if (ss()) { ss().setItem(runKey(this.id), String(run)); }
                r = await this.aPoll(run);
                if (!r) { A.error = 'Lost contact with this request. Its reply will appear in the conversation when it is done: close and reopen the assistant in a few minutes.'; return; }
                if (ss()) { ss().removeItem(runKey(this.id)); }
            }
            if (resumed) {
                const c = (await this.aSession().request('GET', '/conversations/' + Number(A.conv.id))).json;
                A.messages = c.messages || [];
            } else if (r.message) {
                A.messages.push(r.message);
            }
            if (r.pendingConfirm) { A.confirm = r.pendingConfirm; }
            const rc = r.message && r.message.receipt ? r.message.receipt : {};
            const st = rc.status || '';
            A.live = null;
            if (rc.conversationTotal !== undefined && rc.conversationTotal !== null) { A.convTotal = Number(rc.conversationTotal); }
            if (r.conversationTotal !== undefined && r.conversationTotal !== null) { A.convTotal = Number(r.conversationTotal); }
            if (st === 'refunded') { A.error = 'That request did not work out, so nothing was charged. Please try again.'; }
            if (st === 'failed') { A.error = 'That request stopped part-way. The changes listed in its receipt were saved; you paid only for the tokens used.'; }
            if (st === 'stopped' && rc.stopReason === 'tank') { A.dry = true; }
            A.paused = lastPaused(A.messages); // work budget: one block done -> "Continue" (same level)
            await this.aTank();
            await this.load();
        },
        /** Work budget: send "continue" at the level of the paused message (one click). */
        async aContinue() {
            const A = this.assistant;
            if (!A || !A.paused || A.busy) { return; }
            if (A.paused.level && A.meta && A.meta.levels.some((l) => l.key === A.paused.level)) { A.level = A.paused.level; }
            A.input = 'continue';
            await this.aSend();
        },
        async aPoll(run) {
            const A = this.assistant;
            if (!run) { return null; }
            const t0 = Date.now();
            let fails = 0;
            let writes = -1;
            while (Date.now() - t0 < 25 * 60 * 1000) {
                await new Promise((ok) => setTimeout(ok, 4000));
                let r;
                try { r = await this.aSession().request('GET', '/runs/' + run); fails = 0; } catch (e) {
                    if ([401, 403, 404].includes(e.status) || ++fails >= 10) { return null; }
                    continue;
                }
                const j = r.json;
                if (!j.pending) { return j; }
                const s = Math.round((Date.now() - (A.sentAt || t0)) / 1000);
                const burned = Number((j.run && j.run.burned) || (j.pending && j.pending.burned) || 0);
                const steps = Number((j.run && j.run.steps) || (j.pending && j.pending.steps) || 0);
                A.live = {burned, steps};
                if (j.tank) { A.tank = {...(A.tank || {}), balance: j.tank.balance}; }
                A.busy = (r.pending && r.pending.queued ? A_QUEUED : A_SLOW) + ' ' + mmss(s) + ' \u00b7 ' + fmtDust2(burned) + ' burned' + (steps ? ' \u00b7 ' + steps + (steps === 1 ? ' step' : ' steps') : '');
                const n = ((j.run && j.run.actions) || []).filter((a) => a.ok && !A_READS.includes(a.tool)).length;
                if (n !== writes) { if (writes >= 0) { try { await this.load(); } catch (e) { /* next time */ } } writes = n; }
            }
            return null;
        },
        /** After a reload / reopen: pick up a background run that was still thinking. */
        async aResume() {
            const A = this.assistant;
            const run = Number((ss() && ss().getItem(runKey(this.id))) || 0);
            if (!run || A.busy || !A.conv) { return; }
            A.sentAt = null;
            A.busy = A_SLOW;
            try {
                const r = (await this.aSession().request('GET', '/runs/' + run)).json;
                await this.aFinish(r.pending ? {pending: {run}} : r, true);
            } catch (e) {
                if (ss()) { ss().removeItem(runKey(this.id)); }
                if (e.status !== 404) { this.aFail(e); }
            }
            A.busy = '';
        },
        async aTank() {
            const A = this.assistant;
            try { A.tank = (await this.aSession().request('GET', '/tank')).json; } catch (e) { /* keep the last known value */ }
            if (A.sub) { await this.aSubLoad(); } // admins: fresh runs-today counters + bridge status
        },
        aReceipt(rc) {
            if (!rc) { return ''; }
            const A = this.assistant;
            const l = A && A.meta ? A.meta.levels.find((x) => x.key === rc.level) : null;
            let t = receiptText(rc, l ? l.name : rc.level);
            const n = (rc.actions || []).filter((a) => a.ok && !A_READS.includes(a.tool)).length;
            if (n) { t += ' \u00b7 ' + n + (n === 1 ? ' change' : ' changes'); }
            const tag = engineTag(rc);
            if (tag) { t += ' \u00b7 ' + tag; }
            return t;
        },
        aBurned(rc) { return rc && !['refunded', 'blocked', 'running'].includes(rc.status) ? fmtDust2(rc.charged) + ' burned' : ''; },
        async aConfirm(yes) {
            const A = this.assistant;
            const c = A.confirm;
            A.confirm = null;
            if (!c) { return; }
            try {
                const r = (await this.aSession().request('POST', '/conversations/' + Number(A.conv.id) + '/confirm', {action_id: c.id, approve: !!yes})).json;
                if (r.message) { A.messages.push(r.message); }
                if (r.tank) { A.tank = {...(A.tank || {}), ...r.tank}; }
                await this.load();
            } catch (e) { this.aFail(e); }
        },

        // ----- tank refill: the vending-machine dialog. On Solana: FUB `refill_tank` burns the wallet's ĐUST.
        async aWalletDust() {
            if (!this.wallet) { return; }
            try {
                const [d, l] = await Promise.all([deps.dustOf(this.wallet.address), deps.solOf(this.wallet.address)]);
                this.dust = Number(d) / 1e8;
                this.sol = l;
            } catch (e) { /* shown by the checks */ }
        },
        async aRefill() {
            const A = this.assistant;
            const bad = this.aRefillError();
            if (bad) { A.error = bad; return; }
            const amt = parseDust(A.refillAmount);
            this.rfReturn = document.activeElement;
            this.rf = {amount: amt, method: 'dust', busy: 'Checking your refill on Solana\u2026', error: '', note: '', plan: null, sig: null};
            this.$nextTick(() => this.rfFocus());
            await this.aWalletDust();
            const R = this.rf;
            if (!R) { return; }
            if (this.dust < amt) { R.busy = ''; return; } // shown as the option's reason
            try {
                const p = await this.aSession().prepareRefill(amt);
                if (this.rf !== R) { return; }
                R.plan = {reference: p.reference, expiresAt: p.expiresAt, tokenAccount: p.tokenAccount, baseUnits: p.baseUnits};
                R.note = 'Checked and simulated on Solana ' + ((window.SOLFUB || {}).cluster || '') + ': ready for your wallet.';
            } catch (e) { R.error = (e && e.message ? e.message : 'Could not prepare the refill.').slice(0, 400); }
            R.busy = '';
            this.$nextTick(() => this.rfFocus());
        },
        rfFocus() {
            const root = this.$refs.rf;
            if (!root || !this.rf || root.contains(document.activeElement)) { return; }
            const el = root.querySelector('input[data-rf-method]:not([disabled])') || root.querySelector('[data-fub=refill-cancel]');
            if (el) { el.focus(); }
        },
        rfOpts() {
            const R = this.rf;
            if (!R) { return {}; }
            let dustReason = '';
            if (this.dust < R.amount) { dustReason = 'You have ' + fmtDust2(this.dust) + ' in this wallet: not enough for ' + fmtDust(R.amount) + '.'; } else if (this.sol !== null && this.sol < 10000) { dustReason = 'You need a little SOL for the network fee.'; }
            return {dustOk: !dustReason, dustReason};
        },
        rfCanPay() { const R = this.rf; return !!(R && !R.busy && R.plan && this.rfOpts().dustOk); },
        rfPayLabel() { const R = this.rf; return R ? 'Burn ' + fmtDust(R.amount) : ''; },
        rfClose() {
            if (this.rf && this.rf.busy && this.rf.plan === 'signing') { return; } // never hide a wallet / chain step in progress
            if (this.rf && this.rf.plan && this.rf.plan !== 'signing') { try { this.aSession().cancelRefill(); } catch (e) { /* nothing prepared */ } }
            this.rf = null;
            if (this.rfReturn && this.rfReturn.focus) { this.rfReturn.focus(); }
        },
        rfKey(e) {
            if (e.key === 'Escape') { e.preventDefault(); this.rfClose(); } else if (e.key === 'Tab') { trapTab(e, this.$refs.rf); }
        },
        async rfPay() {
            const A = this.assistant;
            const R = this.rf;
            if (!R || !this.rfCanPay()) { return; }
            R.error = ''; R.note = '';
            R.plan = 'signing';
            R.busy = 'Confirm in your wallet\u2026';
            A.busy = R.busy;
            try {
                // the dialog itself is the explicit confirmation (burn notice + amount + "Burn Đx")
                const r = await this.aSession().approveRefill(true);
                R.sig = this.aSession().state.signature;
                await this.aTank();
                if (A.tank) { this.aPeak(Number(A.tank.balance) || 0); }
                A.dry = false; A.error = '';
                A.refillNote = fmtDust(R.amount) + ' burned into your tank' + (r && r.already ? ' (already credited)' : '') + '.';
                A.refillSig = R.sig;
                if (!A.wide) { A.slotOpen = false; }
                await this.aWalletDust();
                A.busy = '';
                R.busy = '';
                R.plan = null;
                this.rfClose();
            } catch (e) {
                R.error = (e && e.message ? e.message : 'The refill failed.').slice(0, 400);
                R.sig = this.aSession().state.signature || null;
                R.busy = ''; R.plan = null; A.busy = '';
                // expired without landing (slow wallet): nothing burned, the same plan can be paid again
                const back = e && e.expired ? this.aSession().state.plan : null;
                if (back) { R.sig = null; R.plan = {reference: back.reference, expiresAt: back.expiresAt, tokenAccount: back.tokenAccount, baseUnits: back.baseUnits}; }
            }
        },
        async aCreditAgain() {
            const A = this.assistant;
            A.busy = 'Asking the assistant to credit your refill\u2026';
            try { await this.aSession().creditAgain(); await this.aTank(); A.error = ''; } catch (e) { this.aFail(e); }
            A.busy = '';
        },
        async aRecord() {
            const A = this.assistant;
            if (A.recording) { if (A.rec) { A.rec.stop(); } return; }
            await this.aTank();
            const maxSec = this.aVoiceLimit();
            if (maxSec < 1) { A.error = 'Your tank cannot pay for voice right now (' + fmtDust2(this.aVoiceRate() * 60) + ' per minute). Refill first.'; A.dry = true; return; }
            A.voiceNote = '';
            try {
                const stream = await navigator.mediaDevices.getUserMedia({audio: true});
                const chunks = [];
                let rec;
                try { rec = new MediaRecorder(stream, {audioBitsPerSecond: 32000}); } catch (e) { rec = new MediaRecorder(stream); }
                A.rec = rec; A.recSec = 0; A.recLimit = maxSec;
                const t0 = Date.now();
                const tick = setInterval(() => { A.recSec = Math.min(maxSec, (Date.now() - t0) / 1000); if (A.recSec >= maxSec && rec.state === 'recording') { rec.stop(); } }, 1000);
                rec.ondataavailable = (e) => chunks.push(e.data);
                rec.onstop = async () => {
                    clearInterval(tick);
                    A.recording = false;
                    A.recSec = Math.min(maxSec, (Date.now() - t0) / 1000);
                    stream.getTracks().forEach((t) => t.stop());
                    const fd = new FormData();
                    fd.append('audio', new Blob(chunks, {type: rec.mimeType || 'audio/webm'}), 'voice.webm');
                    fd.append('level', A.level);
                    if (A.conv) { fd.append('conversation_id', A.conv.id); }
                    A.busy = 'Transcribing ' + mmss(A.recSec) + '\u2026';
                    try {
                        const j = await this.aSession().transcribe(fd);
                        A.input = (A.input ? A.input + ' ' : '') + j.text;
                        A.voiceNote = 'Voice ' + mmss(j.seconds) + ' transcribed \u00b7 ' + fmtDust2(j.charged) + ' charged';
                        if (j.tank) { A.tank = {...(A.tank || {}), balance: j.tank.balance, voice: {...((A.tank && A.tank.voice) || {}), affordableSeconds: j.tank.voiceSeconds}}; }
                        if (j.conversationTotal !== undefined && j.conversationTotal !== null) { A.convTotal = Number(j.conversationTotal); }
                    } catch (e) { this.aFail(e); }
                    A.busy = ''; A.recSec = 0;
                };
                rec.start(1000);
                A.recording = true;
            } catch (e) { A.error = 'Microphone not available.'; }
        },
    };
}
