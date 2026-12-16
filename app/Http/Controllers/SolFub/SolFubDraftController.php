<?php

namespace App\Http\Controllers\SolFub;

use App\Http\Controllers\Controller;
use App\Models\SolFubDraft;
use App\Models\SolFubDraftItem;
use App\Services\SolFub\SolChain;
use App\Services\SolFub\SolDraftEditor;
use App\Support\SolFub;
use App\Support\SolWalletAuth;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Throwable;

/**
 * Studio JSON API for the signed-in Solana wallet. Thin: rules live in SolDraftEditor. Chain steps (commit, publish,
 * additions) are wallet transactions in the browser; the server only verifies the resulting FUB account and links it.
 */
class SolFubDraftController extends Controller
{
    public function __construct(protected SolDraftEditor $editor, protected SolChain $chain) {}

    protected function wallet(): string
    {
        $w = SolWalletAuth::wallet();
        abort_unless($w !== null, 401, 'Sign in with your Solana wallet first');

        return $w;
    }

    protected function draft(int $id, string $wallet): SolFubDraft
    {
        $d = SolFubDraft::where('id', $id)->where('status', '!=', 'abandoned')->firstOrFail();
        abort_unless($d->isOwnedBy($wallet), 404);

        return $d;
    }

    protected function item(SolFubDraft $d, int $itemId): SolFubDraftItem
    {
        return $d->items()->whereKey($itemId)->firstOrFail();
    }

    protected function snap(SolFubDraft $d, int $status = 200): JsonResponse
    {
        return response()->json($this->editor->snapshot($d->fresh()), $status);
    }

    public function index(): JsonResponse
    {
        $w = $this->wallet();

        return response()->json(['wallet' => $w, 'drafts' => SolFubDraft::where('owner', $w)->where('status', '!=', 'abandoned')->orderByDesc('updated_at')->get()
            ->map(fn ($d) => ['id' => $d->id, 'name' => $d->name, 'status' => $d->status, 'fub' => $d->fub_address, 'chainId' => $d->chain_id,
                'syncState' => $d->sync_state, 'items' => $d->items()->count(), 'updatedAt' => $d->updated_at->toIso8601String(),
                'layers' => $d->layers()->count(), 'cover' => self::cover($d)])]);
    }

    /** Thumbnail of a draft in the studio's lists: the first item of every layer, back to front (content hashes). */
    private static function cover($d): array
    {
        $items = $d->items()->get(['id', 'layer_key', 'sha256']);
        $out = [];
        foreach ($d->layers()->get(['key']) as $l) {
            $first = $items->where('layer_key', $l->key)->sortBy('id')->first();
            if ($first && $first->sha256) {
                $out[] = (string) $first->sha256;
            }
        }

        return $out;
    }

    public function store(Request $request): JsonResponse
    {
        return $this->snap($this->editor->createDraft($this->wallet(), $request->only(['name', 'description'])), 201);
    }

    public function show(int $id): JsonResponse
    {
        return $this->snap($this->draft($id, $this->wallet()));
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $w = $this->wallet();

        return $this->snap($this->editor->updateDraft($w, $this->draft($id, $w), $request->all()));
    }

    public function destroy(Request $request, int $id): JsonResponse
    {
        $w = $this->wallet();
        $this->editor->abandon($w, $this->draft($id, $w), $request->boolean('confirm'));

        return response()->json(['ok' => true]);
    }

    public function addLayer(Request $request, int $id): JsonResponse
    {
        $w = $this->wallet();
        $d = $this->draft($id, $w);
        $this->editor->addLayer($w, $d, $request->all());

        return $this->snap($d, 201);
    }

    public function updateLayer(Request $request, int $id, string $key): JsonResponse
    {
        $w = $this->wallet();
        $d = $this->draft($id, $w);
        $this->editor->updateLayer($w, $d, $key, $request->all());

        return $this->snap($d);
    }

    public function reorderLayers(Request $request, int $id): JsonResponse
    {
        $w = $this->wallet();
        $d = $this->draft($id, $w);
        $this->editor->reorderLayers($w, $d, array_values(array_map('strval', (array) $request->input('keys', []))));

        return $this->snap($d);
    }

    public function deleteLayer(Request $request, int $id, string $key): JsonResponse
    {
        $w = $this->wallet();
        $d = $this->draft($id, $w);
        $this->editor->deleteLayer($w, $d, $key, $request->boolean('confirm'));

        return $this->snap($d);
    }

    public function addItem(Request $request, int $id): JsonResponse
    {
        $w = $this->wallet();
        $d = $this->draft($id, $w);
        $in = $request->except(['file']);
        $in['svg'] = $this->svgInput($request);
        $r = $this->editor->createItem($w, $d, $in);

        return response()->json(['report' => $r['report'], 'draft' => $this->editor->snapshot($d->fresh())], 201);
    }

    public function updateItem(Request $request, int $id, int $itemId): JsonResponse
    {
        $w = $this->wallet();
        $d = $this->draft($id, $w);
        $this->editor->updateItem($w, $d, $this->item($d, $itemId), $request->all());

        return $this->snap($d);
    }

    public function replaceSvg(Request $request, int $id, int $itemId): JsonResponse
    {
        $w = $this->wallet();
        $d = $this->draft($id, $w);
        $r = $this->editor->replaceItemSvg($w, $d, $this->item($d, $itemId), $this->svgInput($request), $request->has('large') ? $request->boolean('large') : null);

        return response()->json(['report' => $r['report'], 'draft' => $this->editor->snapshot($d->fresh())]);
    }

    public function deleteItem(Request $request, int $id, int $itemId): JsonResponse
    {
        $w = $this->wallet();
        $d = $this->draft($id, $w);
        $this->editor->deleteItem($w, $d, $this->item($d, $itemId), $request->boolean('confirm'));

        return $this->snap($d);
    }

    public function validateSvg(Request $request): JsonResponse
    {
        $this->wallet();

        return response()->json($this->editor->validateSvg($this->svgInput($request), $request->boolean('large')));
    }

    protected function svgInput(Request $request): string
    {
        if ($request->hasFile('file')) {
            $f = $request->file('file');
            if (! $f->isValid() || $f->getSize() > (int) config('solfub.max_upload_bytes', 524288)) {
                throw ValidationException::withMessages(['file' => 'Upload an SVG file up to 512 KB']);
            }

            return (string) file_get_contents($f->getRealPath());
        }

        return (string) $request->input('svg', '');
    }

    /**
     * After the creator's commit transaction: the FUB account must exist, belong to the program, be created by this
     * wallet and not be linked to another draft. Capacity (tier, slots, mint cap) is copied from the chain.
     */
    public function commit(Request $request, int $id): JsonResponse
    {
        $w = $this->wallet();
        $d = $this->draft($id, $w);
        $fub = (string) $request->input('fub', '');
        $sig = (string) $request->input('signature', '');
        if (! SolFub::isAddress($fub) || ! preg_match('/^[1-9A-HJ-NP-Za-km-z]{64,90}$/', $sig)) {
            throw ValidationException::withMessages(['fub' => 'The FUB account and the commit signature are required']);
        }
        if ($d->fub_address !== null) {
            if ($d->fub_address !== $fub) {
                throw ValidationException::withMessages(['fub' => 'This draft is already linked to another FUB']);
            }

            return $this->snap($d);
        }
        if (SolFubDraft::where('fub_address', $fub)->exists()) {
            throw ValidationException::withMessages(['fub' => 'That FUB is linked to another draft']);
        }
        $f = $this->readFub($fub);
        if ($f['creator'] !== $w) {
            throw ValidationException::withMessages(['fub' => 'That FUB was not committed by this wallet']);
        }
        $s = $d->settings ?? [];
        $s['tier'] = $f['tier'];
        $s['slots'] = $f['slots'];
        $s['mint_cap'] = $f['mintCap'];
        $s['max_supply'] = min((int) ($s['max_supply'] ?? 0) ?: $f['mintCap'], $f['mintCap']);
        $d->update(['fub_address' => $fub, 'island_address' => $f['island'], 'chain_id' => $f['id'], 'commit_signature' => $sig, 'status' => 'committed',
            'settings' => $s, 'sync_state' => 'pending']);

        return $this->snap($d);
    }

    /** Ask the operator for a sync (it polls /api/solfub/operator/pending). */
    public function sync(int $id): JsonResponse
    {
        $w = $this->wallet();
        $d = $this->draft($id, $w);
        abort_unless($d->committed(), 422, 'Commit first');
        if ($d->sync_state !== 'running') {
            $d->update(['sync_state' => 'pending', 'sync_error' => null]);
        }

        return $this->snap($d);
    }

    /** After the creator's publish transaction: the chain says open (or later) -> the draft is published, items live. */
    public function published(Request $request, int $id): JsonResponse
    {
        $w = $this->wallet();
        $d = $this->draft($id, $w);
        abort_unless($d->committed(), 422, 'Commit first');
        $f = $this->readFub((string) $d->fub_address);
        if ($f['status'] === 'building') {
            throw ValidationException::withMessages(['fub' => 'The chain does not show this FUB as published yet. Try again in a few seconds.']);
        }
        $sig = (string) $request->input('signature', '');
        $d->update(['status' => 'published', 'published_at' => $d->published_at ?? now(), 'publish_signature' => preg_match('/^[1-9A-HJ-NP-Za-km-z]{64,90}$/', $sig) ? $sig : $d->publish_signature]);
        $d->items()->whereNotNull('chain_item_id')->update(['live' => true]);

        return $this->snap($d);
    }

    /** After fub_commit_additions: no staged items left on chain -> every synced item is live. */
    public function additions(int $id): JsonResponse
    {
        $w = $this->wallet();
        $d = $this->draft($id, $w);
        abort_unless($d->status === 'published', 422);
        $f = $this->readFub((string) $d->fub_address);
        if ($f['staged'] > 0) {
            throw ValidationException::withMessages(['fub' => 'The chain still shows staged items. Try again in a few seconds.']);
        }
        $d->items()->whereNotNull('chain_item_id')->update(['live' => true]);

        return $this->snap($d);
    }

    /** @return array<string, mixed> */
    protected function readFub(string $fub): array
    {
        try {
            $f = $this->chain->fub($fub);
        } catch (Throwable $e) {
            throw ValidationException::withMessages(['fub' => 'Could not read the FUB on chain: '.substr($e->getMessage(), 0, 160)]);
        }
        if (! $f) {
            throw ValidationException::withMessages(['fub' => 'The FUB account was not found on chain (yet). Try again in a few seconds.']);
        }

        return $f;
    }
}
