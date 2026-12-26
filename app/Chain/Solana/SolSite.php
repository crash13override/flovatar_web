<?php

namespace App\Chain\Solana;

use App\Support\Chain;
use Illuminate\Support\Facades\Route;

/**
 * Switches + page helpers of the Solana data pages (config/solana_chain.php, routes/solana-site.php).
 */
class SolSite
{
    /** Data pages on: SOLANA_SITE_DATA and a Solana host configured (config/solana_site.php). */
    public static function enabled(): bool
    {
        return (bool) config('solana_chain.enabled') && Chain::solanaSiteConfigured();
    }

    /** Builders on the Solana site (config/solana_builders.php): needs the data pages too. */
    public static function buildersEnabled(): bool
    {
        return self::enabled() && (bool) config('solana_builders.enabled') && (string) config('solana_builders.program') !== '';
    }

    /** Register routes/solana-site.php on every Solana host (called from routes/web.php before the Flow routes). */
    public static function routes(string $file): void
    {
        if (! self::enabled()) {
            return;
        }
        foreach (Chain::solanaHosts() as $i => $host) {
            Route::domain($host)->name($i === 0 ? '' : 'h'.$i.'.')->group($file);
        }
    }

    /** mix() asset with a plain-path fallback (a manifest without the entry must not 500 the page). */
    public static function asset(string $path): string
    {
        try {
            return (string) mix($path);
        } catch (\Throwable) {
            return '/'.ltrim($path, '/');
        }
    }

    /** Public config for the page script (no RPC URL, no key). */
    public static function clientConfig(array $extra = []): array
    {
        $collections = [];
        foreach (Addresses::collections() as $addr => $kind) {
            $collections[$kind] = $addr;
        }

        return $extra + [
            'cluster' => (string) config('solana_chain.cluster'),
            'program' => Addresses::program(),
            // every indexed instance (default first); an item's own program is in its item config
            'programs' => Addresses::programs(),
            'mplCore' => (string) config('solana_chain.mpl_core'),
            'kindIds' => (array) config('solana_chain.kind_ids'),
            'collections' => $collections,
            'slots' => (array) config('solana_chain.slots'),
            'hostSlots' => (array) config('solana_chain.host_slots'),
            'api' => '/sol/api',
            'artHost' => Art::host(),
            'explorer' => 'https://explorer.solana.com/{type}/{id}'.(config('solana_chain.cluster') === 'mainnet-beta' ? '' : '?cluster='.config('solana_chain.cluster')),
            // builders (SOLANA_BUILDERS): null = off; the page script then installs no builder mixin
            'builders' => self::buildersEnabled() ? [
                'program' => (string) config('solana_builders.program'),
                // origin of the builders' template data AND art (App\Chain\Solana\RemoteTemplates; '' = this site)
                'templatesOrigin' => \App\Chain\Solana\RemoteTemplates::origin(),
                'likeeSeries' => (array) config('solana_builders.likee_series'),
                'getDust' => \App\Http\Controllers\Solana\BuilderController::getDustUrl(),
                'market' => self::marketEnabled() ? '/market' : null,
            ] : null,
            // Flobit Upgrader (SOLANA_UPGRADER, config/solana_upgrader.php): null = off; the collection page then keeps the
            // "not on Solana yet" note in the upgrade bar
            'upgrader' => self::upgraderEnabled() ? [
                'program' => (string) config('solana_upgrader.program'),
                'flovatarProgram' => (string) config('solana_upgrader.flovatar_program'),
            ] : null,
        ];
    }

    public static function explorer(string $type, string $id): string
    {
        $c = (string) config('solana_chain.cluster');

        return 'https://explorer.solana.com/'.$type.'/'.$id.($c === 'mainnet-beta' ? '' : '?cluster='.$c);
    }

    /** "1.25 SOL" / "12,000 ĐUST" from base units (SOL 9 decimals; the market's ĐUST mint 8; other mints: raw units). */
    public static function price(string $amount, ?string $currency): string
    {
        $dust = (string) config('solana_market.dust.mint', '');
        [$dec, $sym] = $currency === null ? [9, 'SOL'] : ($currency === $dust ? [8, 'ĐUST'] : [0, 'units']);
        $amount = ltrim(preg_replace('/\D/', '', $amount), '0') ?: '0';
        $int = strlen($amount) > $dec ? substr($amount, 0, -$dec ?: null) : '0';
        $frac = $dec ? rtrim(substr(str_pad($amount, $dec + 1, '0', STR_PAD_LEFT), -$dec), '0') : '';

        return number_format((float) $int, 0, '.', ',').($frac !== '' ? '.'.$frac : '').' '.$sym;
    }

    public static function upgraderEnabled(): bool
    {
        return (bool) config('solana_upgrader.enabled') && (string) config('solana_upgrader.program') !== '';
    }

    /** The Solana /upgrader page (routes/solana-site.php): data pages + the upgrader on. Nav / footer / collection links. */
    public static function upgraderPageEnabled(): bool
    {
        return self::enabled() && UpgraderPool::enabled();
    }

    public static function marketEnabled(): bool
    {
        return (bool) config('solana_market.enabled');
    }

    public static function short(?string $a): string
    {
        $a = (string) $a;

        return strlen($a) > 12 ? substr($a, 0, 4).'…'.substr($a, -4) : $a;
    }
}
