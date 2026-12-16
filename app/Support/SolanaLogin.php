<?php

namespace App\Support;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

/**
 * Sign-in on the Solana host (docs/SOLANA-SITE.md §Wallet): Sign In With Solana (SIWS). The wallet (Phantom / Solflare /
 * Backpack or the Solana account made with an email code) signs a one-time message, free and without a transaction; the
 * server checks the ed25519 signature against the address and logs the user into the Laravel session.
 *
 * The message carries only SIWS spec fields (wallets refuse anything else, see SolWalletAuth::chainId):
 *
 *   <host> wants you to sign in with your Solana account:
 *   <address>
 *
 *   Sign in to Flovatar. This is free and sends no transaction.
 *
 *   URI: https://<host>   (the page origin: scheme + host[:port])
 *   Version: 1
 *   Chain ID: devnet
 *   Nonce: <24 random chars>
 *   Issued At: 2026-12-07T03:00:00Z
 *
 * The nonce lives in the session (one pending challenge per browser), is bound to the address and the host, expires
 * after SOLANA_WALLET_LOGIN_TTL and is single-use (pulled on verify + a used-marker in the cache).
 *
 * Users: one row per Solana address (users.chain = 'solana', users.sol_address = the base58 address, compared
 * case-sensitively). users.email is the Flow address for Flow users; for Solana users it holds a stable placeholder
 * derived from the address ("sol:" + sha256), so Flow code that reads email as a Flow address never matches them.
 */
class SolanaLogin
{
    public const CHAIN = 'solana';

    private const NONCE = 'sol_site.siws';

    /** The FUB studio's own wallet session (App\Support\SolWalletAuth): one sign-in covers the site and the studio. */
    private const FUB_SESSION = 'solfub.wallet';

    public const STATEMENT = 'Sign in to Flovatar. This is free and sends no transaction.';

    public static function isAddress(?string $address): bool
    {
        return SolFub::isAddress($address);
    }

    /** SIWS "Chain ID" of the site's cluster (SOLANA_WALLET_CLUSTER). */
    public static function chainId(): string
    {
        return match ((string) config('solana_wallet.cluster', 'devnet')) {
            'mainnet', 'mainnet-beta' => 'mainnet',
            'testnet' => 'testnet',
            'localnet', 'localhost' => 'localnet',
            default => 'devnet',
        };
    }

    /**
     * The SIWS message. `domain` = the authority the browser sees (host, plus the port when it is not the default one:
     * Request::getHttpHost(), what wallets compare with the page's location.host); `origin` = scheme + domain.
     */
    public static function message(string $domain, string $address, string $nonce, string $issued, ?string $origin = null): string
    {
        return $domain." wants you to sign in with your Solana account:\n".$address."\n\n"
            .self::STATEMENT."\n\n"
            .'URI: '.($origin ?? 'https://'.$domain)."\n"
            .'Version: 1'."\n"
            .'Chain ID: '.self::chainId()."\n"
            .'Nonce: '.$nonce."\n"
            .'Issued At: '.$issued;
    }

    /** @return array{message: string, nonce: string, issuedAt: string} a fresh challenge for `address` */
    public static function challenge(Request $request, string $address): array
    {
        $nonce = Str::random(24);
        $issued = now()->utc()->format('Y-m-d\TH:i:s\Z');
        $request->session()->put(self::NONCE, ['nonce' => $nonce, 'address' => $address, 'issued' => $issued, 'at' => now()->getTimestamp(), 'host' => $request->getSchemeAndHttpHost()]);

        return ['message' => self::message($request->getHttpHost(), $address, $nonce, $issued, $request->getSchemeAndHttpHost()), 'nonce' => $nonce, 'issuedAt' => $issued];
    }

    /** Decodes a 64-byte signature sent as base58 or base64; null when it is neither. */
    public static function decodeSignature(string $signature): ?string
    {
        $sig = preg_match('/^[1-9A-HJ-NP-Za-km-z]{80,90}$/', $signature) ? SolFub::b58decode($signature) : base64_decode($signature, true);

        return is_string($sig) && strlen($sig) === SODIUM_CRYPTO_SIGN_BYTES ? $sig : null;
    }

    /** Checks the signature of the pending challenge (consumed either way). True = signature valid for `address`. */
    public static function verify(Request $request, string $address, string $signature): bool
    {
        $c = $request->session()->pull(self::NONCE);
        if (! is_array($c) || ! isset($c['nonce'], $c['address'], $c['issued'], $c['at'], $c['host'])
            || ! hash_equals((string) $c['address'], $address)
            || ! hash_equals((string) $c['host'], $request->getSchemeAndHttpHost())
            || now()->getTimestamp() - (int) $c['at'] > (int) config('solana_wallet.login_ttl_seconds', 600)
            || Cache::has(self::usedKey((string) $c['nonce']))) {
            return false;
        }
        $pub = SolFub::b58decode($address);
        $sig = self::decodeSignature($signature);
        if ($pub === null || strlen($pub) !== SODIUM_CRYPTO_SIGN_PUBLICKEYBYTES || $sig === null) {
            return false;
        }
        $msg = self::message($request->getHttpHost(), $address, (string) $c['nonce'], (string) $c['issued'], $request->getSchemeAndHttpHost());
        try {
            $ok = sodium_crypto_sign_verify_detached($sig, $msg, $pub);
        } catch (\SodiumException $e) {
            return false;
        }
        if ($ok) {
            Cache::put(self::usedKey((string) $c['nonce']), 1, (int) config('solana_wallet.login_ttl_seconds', 600) + 60);
        }

        return $ok;
    }

    private static function usedKey(string $nonce): string
    {
        return 'sol-siws-used:'.hash('sha256', $nonce);
    }

    /** Placeholder for users.email of a Solana user (unique, case-safe, never a Flow address). */
    public static function emailFor(string $address): string
    {
        return 'sol:'.hash('sha256', $address);
    }

    /** Is the users table migrated for Solana users (users.chain + users.sol_address)? */
    public static function usersReady(): bool
    {
        try {
            return Schema::hasColumn('users', 'sol_address') && Schema::hasColumn('users', 'chain');
        } catch (\Throwable $e) {
            return false;
        }
    }

    /** The user row of a Solana address (created on first sign-in). Exact, case-sensitive match on sol_address. */
    public static function userFor(string $address): User
    {
        $user = User::query()->where('sol_address', $address)->get()->first(fn (User $u) => $u->sol_address === $address);
        if ($user) {
            return $user;
        }
        $user = new User;
        $user->forceFill([
            'name' => $address,
            'email' => self::emailFor($address),
            'password' => Hash::make(Str::random(32)),
            'chain' => self::CHAIN,
            'sol_address' => $address,
        ])->save();

        return $user;
    }

    /** Logs `address` into the session (after a verified signature). */
    public static function login(Request $request, string $address): User
    {
        $user = self::userFor($address);
        Auth::login($user);
        $request->session()->regenerate();
        $request->session()->put(self::FUB_SESSION, $address);

        return $user;
    }

    /** Solana address of the signed-in user, or null (a Flow login on a shared session domain is not a Solana login). */
    public static function current(?Request $request = null): ?string
    {
        $user = Auth::user();
        if (! $user || ($user->chain ?? null) !== self::CHAIN) {
            return null;
        }
        $address = (string) ($user->sol_address ?? '');

        return self::isAddress($address) ? $address : null;
    }

    public static function logout(Request $request): void
    {
        Auth::logout();
        $request->session()->forget([self::NONCE, self::FUB_SESSION]);
        $request->session()->invalidate();
        $request->session()->regenerateToken();
    }

    /**
     * The test-environment banner on the Solana host (APP_BANNER set = a test deploy): SOLANA_SITE_BANNER, else
     * "TESTNET - Solana <cluster>, nothing here is real" (the Flow wording names the wrong chain there).
     */
    public static function banner(): string
    {
        $custom = trim((string) config('solana_wallet.banner', ''));
        if ($custom !== '') {
            return $custom;
        }
        // devnet rehearsal: the items are copies of Flow MAINNET ones, so no "TESTNET" wording (App\Support\PortalMode)
        if (PortalMode::rehearsal()) {
            // Luca 16 Dec (N4 / TRANSMISSION 05 tail): call it what it is, a devnet simulation, and say when the real one starts
            return 'DEVNET SIMULATION - Solana '.self::chainId().' copies of Flow mainnet items, nothing here is real yet. The real journey starts in January';
        }

        return 'TESTNET - Solana '.self::chainId().', nothing here is real';
    }

    /** URL of the wallet bundle (mix-versioned; plain path when the manifest has no entry yet, e.g. a fresh tree). */
    public static function scriptUrl(): string
    {
        return self::asset('js/sol-wallet.js');
    }

    /** Built asset URL through the mix manifest (falls back to the plain path when the manifest has no entry). */
    public static function asset(string $path): string
    {
        try {
            return (string) mix($path);
        } catch (\Throwable $e) {
            return '/'.ltrim($path, '/');
        }
    }

    /**
     * Static-safe boot data for resources/js/sol-wallet (window.SOL_WALLET): the same for every visitor of a URL, nothing
     * secret (the RPC must be a public endpoint, the Privy App ID is public).
     */
    public static function bootstrap(): array
    {
        $privy = config('solana_wallet.email', true) ? PortalPrivy::boot() : null;

        return [
            'cluster' => (string) config('solana_wallet.cluster', 'devnet'),
            'chainId' => self::chainId(),
            'rpc' => (string) config('solana_wallet.rpc'),
            // server relay for signAndSend (W2's Solana data routes): broadcast + confirmation polling through the
            // server's RPC; null = this site sends nothing from the wallet bundle (never a public RPC from the browser)
            'relay' => \Illuminate\Support\Facades\Route::has('sol.api.send') && \Illuminate\Support\Facades\Route::has('sol.api.rpc')
                ? ['send' => '/sol/api/send', 'rpc' => '/sol/api/rpc'] : null,
            'explorer' => (string) config('solana_wallet.explorer', 'https://explorer.solana.com'),
            'api' => '/api/v2/auth',
            'privy' => $privy,
            'flowUrl' => Chain::flowUrl(),
            'portalUrl' => Chain::portalUrl(),
            // account menu, /wallet, "Add SOL" (App\Chain\Solana\WalletKit): funding mode, ĐUST mints, page routes
            'kit' => \App\Chain\Solana\WalletKit::boot(),
        ];
    }
}
