<x-guest-layout>
{{-- Hidden code page (PUZZLE_MODE, App\Support\Takeover). Exists only at /{tool_path}/{code} with the code from the server
     .env; texts come from the runtime config file on the server. The claim uses the normal ĐUST Quests endpoint
     (passkey account, one per account, caps + per-IP review) with the code as evidence. --}}
<style>
.pz{padding:60px 0 90px;color:#fff}
.pz .container{max-width:760px}
.pz-card{position:relative;background:#180830;border:2px solid #23EDFC;border-radius:18px;padding:28px 26px;box-shadow:0 0 0 6px rgba(35,237,252,.08),0 10px 0 rgba(0,0,0,.4);overflow:hidden}
.pz-card::before{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(255,255,255,.04) 0 1px,transparent 1px 3px)}
.pz-head{display:flex;align-items:center;gap:14px;margin-bottom:14px}
.pz-head img{width:56px;height:56px}
.pz h1{font-family:'Staatliches','Arial Narrow',sans-serif;font-size:40px;letter-spacing:.05em;margin:0;color:#23EDFC;text-shadow:2px 0 #EF2AC1}
.pz p{font-size:18px;line-height:1.5;margin:0 0 10px;color:#e9e6ff}
.pz-sig{margin-top:16px;font-size:14px;color:#9DA4C7}
.pz-claim{margin-top:26px;background:#212741;border:2px solid #000;border-radius:14px;padding:18px}
.pz-claim h2{font-family:'Staatliches','Arial Narrow',sans-serif;font-size:26px;letter-spacing:.04em;margin:0 0 6px;color:#FCEB4F}
.pz-claim .pz-msg{min-height:22px;margin:10px 0 0;color:#e9e6ff}
.pz-claim .pz-msg.err{color:#F84F64}
.pz-claim button{background:#FFEE50;color:#1A1E2D;border:2px solid #000;border-radius:10px;padding:10px 16px;font-weight:700;cursor:pointer}
.pz-claim button[disabled]{opacity:.5;cursor:not-allowed}
</style>
<section class="pz" data-puzzle data-quest="{{ $questKey }}" data-code="{{ $code }}">
    <div class="container">
        <div class="pz-card">
            <div class="pz-head">
                @if($content['glyph'])<img src="{{ $content['glyph'] }}" alt="">@endif
                <h1>{{ $content['title'] ?? '' }}</h1>
            </div>
            @foreach($content['lines'] as $line)
            <p>{{ $line }}</p>
            @endforeach
            @if($content['signature'])<p class="pz-sig">{{ $content['signature'] }}</p>@endif
        </div>
        @if($questsOn)
        <div class="pz-claim" data-claim>
            <h2 data-claim-title>{{ $content['labels']['claim_title'] ?? 'ĐUST Quest' }}</h2>
            <p data-claim-text>{{ $content['labels']['claim_text'] ?? '' }}</p>
            <button type="button" data-claim-btn disabled>{{ $content['labels']['claim'] ?? 'Claim' }}</button>
            <button type="button" data-signin-btn hidden>{{ $content['labels']['signin'] ?? 'Sign in with Email + passkey' }}</button>
            <p class="pz-msg" data-claim-msg role="status" aria-live="polite"></p>
        </div>
        @endif
    </div>
</section>
@if($questsOn)
<script>
(function () {
    var root = document.querySelector('[data-puzzle]');
    if (!root) return;
    var key = root.getAttribute('data-quest'), code = root.getAttribute('data-code');
    var btn = root.querySelector('[data-claim-btn]'), signin = root.querySelector('[data-signin-btn]'), msg = root.querySelector('[data-claim-msg]');
    var L = @json($content['labels']);
    function say(t, err) { msg.textContent = t || ''; msg.className = 'pz-msg' + (err ? ' err' : ''); }
    function state() {
        return fetch('/quests/state', {credentials: 'same-origin', headers: {Accept: 'application/json'}}).then(function (r) { return r.json(); });
    }
    function refresh() {
        state().then(function (s) {
            signin.hidden = true; btn.hidden = false; btn.disabled = true;
            if (!s || s.reason === 'signed_out') { btn.hidden = true; signin.hidden = false; say(L.signed_out || ''); return; }
            if (!s.eligible) { say(s.message || L.not_eligible || '', true); return; }
            var c = (s.challenges || []).filter(function (x) { return x.key === key; })[0];
            if (c && c.status && c.status !== 'open') { say(L.done || 'Done.'); return; }
            btn.disabled = false; say('');
        }).catch(function () { say('', false); });
    }
    signin.addEventListener('click', function () { window.dispatchEvent(new CustomEvent('open-signin', {detail: {}})); });
    btn.addEventListener('click', function () {
        if (!window.axios) return;
        btn.disabled = true; say('…');
        window.axios.post('/quests/' + key + '/claim', {code: code}, {headers: {Accept: 'application/json'}}).then(function (r) {
            say((r.data && r.data.message) || L.done || 'Done.');
        }).catch(function (e) {
            say((e.response && e.response.data && e.response.data.error) || 'Please try again.', true);
            btn.disabled = false;
        });
    });
    ['logged-in', 'user-loaded', 'passkey-signed-in'].forEach(function (n) { window.addEventListener(n, function () { setTimeout(refresh, 400); }); });
    refresh();
})();
</script>
@endif
</x-guest-layout>
