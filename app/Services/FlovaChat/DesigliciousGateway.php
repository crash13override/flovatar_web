<?php

namespace App\Services\FlovaChat;

use Illuminate\Http\Client\PendingRequest;
use Illuminate\Http\Client\Response;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Throwable;

/**
 * HTTP client of the Desiglicious internal AI gateway (/internal/v1, Desiglicious docs/GATEWAY.md): server-to-server
 * over the private network (FLOVACHAT_GATEWAY_RESOLVE host:443:10.1.0.4, like FUB_TOOL_RESOLVE), TLS verified against
 * the Cloudflare Origin CA bundle (never verify=false), bearer caller token from .env.
 */
class DesigliciousGateway
{
    public static function configured(): bool
    {
        return strlen((string) config('flovachat.gateway.token')) >= 32 && (string) config('flovachat.gateway.url') !== '';
    }

    public function http(?int $timeout = null): PendingRequest
    {
        $cfg = (array) config('flovachat.gateway');
        $opts = [];
        $resolve = array_values(array_filter(array_map('trim', explode(',', (string) $cfg['resolve']))));
        if ($resolve) {
            $opts['curl'] = [CURLOPT_RESOLVE => $resolve];
        }
        if (($ca = (string) $cfg['ca_bundle']) !== '') {
            $opts['verify'] = str_starts_with($ca, '/') ? $ca : base_path($ca);
        }

        return Http::baseUrl((string) $cfg['url'])->withoutRedirecting()->acceptJson()->asJson()->withOptions($opts)
            ->timeout($timeout ?? (int) $cfg['timeout'])->connectTimeout(5)
            ->withToken((string) $cfg['token'])->withHeaders(['User-Agent' => 'FlovaChat/1.0 ('.parse_url((string) config('app.url'), PHP_URL_HOST).')']);
    }

    /**
     * POST and classify failures: unreachable / 503 / 429 -> ProviderUnavailable ("resting"), anything else non-2xx ->
     * ProviderException (retry message). Logs status + error code only, never the body we sent.
     * @throws ProviderException
     */
    public function post(string $path, array $body, string $what): Response
    {
        if (! self::configured()) {
            throw new ProviderUnavailable('gateway not configured');
        }
        try {
            $res = $this->http()->post($path, $body);
        } catch (Throwable $e) {
            Log::warning('flovachat: gateway unreachable', ['what' => $what, 'error' => class_basename($e)]);
            throw new ProviderUnavailable('gateway unreachable', 0, $e);
        }
        if (! $res->successful()) {
            $code = (string) (data_get($res->json(), 'error') ?? '');
            Log::warning('flovachat: gateway error', ['what' => $what, 'status' => $res->status(), 'error' => $code]);
            if (in_array($res->status(), [401, 403, 404, 429, 503], true)) {
                throw new ProviderUnavailable('gateway '.$res->status().' '.$code);
            }
            throw new ProviderException('gateway '.$res->status().' '.$code);
        }

        return $res;
    }

    /** Salted hash of the wallet for the gateway's metering (never the address itself). */
    public static function userRef(?string $address): ?string
    {
        return $address ? substr(hash_hmac('sha256', 'flovachat-user|'.$address, (string) config('app.key')), 0, 40) : null;
    }

    public static function site(): string
    {
        return (string) parse_url((string) config('app.url'), PHP_URL_HOST);
    }
}
