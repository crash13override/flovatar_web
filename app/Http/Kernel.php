<?php

namespace App\Http;

use Illuminate\Foundation\Http\Kernel as HttpKernel;

class Kernel extends HttpKernel
{
    /**
     * The application's global HTTP middleware stack.
     *
     * These middleware are run during every request to your application.
     *
     * @var array
     */
    protected $middleware = [
        // Runs defer() callbacks after the response is sent (Cache::flexible background refresh)
        \Illuminate\Foundation\Http\Middleware\InvokeDeferredCallbacks::class,
        // \App\Http\Middleware\TrustHosts::class,
        \App\Http\Middleware\TrustProxies::class,
        // Chain of the request from its host (App\Support\Chain: SOLANA_SITE_HOST = solana, else flow) + Solana-host noindex
        \App\Http\Middleware\ChainContext::class,
        // Visitor IP + origin-host noindex for requests proxied by the headless Worker (before any throttle)
        \App\Http\Middleware\HeadlessProxyRequest::class,
        // Deep links with the other chain's address format -> same path on the other host (App\Support\CrossChain)
        \App\Http\Middleware\CrossChainRedirect::class,
        // Stealth features: anonymous requests to their routes get a plain 404 before sessions/throttles (App\Support\Stealth)
        \App\Http\Middleware\StealthRoutes::class,
        \App\Http\Middleware\PreventRequestsDuringMaintenance::class,
        \Illuminate\Foundation\Http\Middleware\ValidatePostSize::class,
        \App\Http\Middleware\TrimStrings::class,
        \Illuminate\Foundation\Http\Middleware\ConvertEmptyStringsToNull::class,
    ];

    /**
     * The application's route middleware groups.
     *
     * @var array
     */
    protected $middlewareGroups = [
        'web' => [
            // Outermost: Cache-Control for the Cloudflare edge cache (App\Support\PublicCache)
            \App\Http\Middleware\PublicCacheHeaders::class,
            \App\Http\Middleware\EncryptCookies::class,
            \Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse::class,
            // No session for anonymous public GETs (edge-cacheable), Laravel's otherwise
            \App\Http\Middleware\StartSession::class,
            \Illuminate\Session\Middleware\AuthenticateSession::class,
            \Illuminate\View\Middleware\ShareErrorsFromSession::class,
            \App\Http\Middleware\VerifyCsrfToken::class,
            \Illuminate\Routing\Middleware\SubstituteBindings::class,
            // Solana host: Flow-only features render "This feature lives on Flow" (config solana_site.flow_only)
            \App\Http\Middleware\FlowOnlyOnSolana::class,
        ],

        'api' => [
            // \Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful::class,
            'throttle:api',
            \Illuminate\Routing\Middleware\SubstituteBindings::class,
        ],
    ];

    /**
     * The application's route middleware.
     *
     * These middleware may be assigned to groups or used individually.
     *
     * @var array
     */
    protected $routeMiddleware = [
        'auth' => \App\Http\Middleware\Authenticate::class,
        'auth.basic' => \Illuminate\Auth\Middleware\AuthenticateWithBasicAuth::class,
        'cache.headers' => \Illuminate\Http\Middleware\SetCacheHeaders::class,
        'can' => \Illuminate\Auth\Middleware\Authorize::class,
        'guest' => \App\Http\Middleware\RedirectIfAuthenticated::class,
        'password.confirm' => \Illuminate\Auth\Middleware\RequirePassword::class,
        'signed' => \Illuminate\Routing\Middleware\ValidateSignature::class,
        'throttle' => \App\Http\Middleware\ThrottleRequestsPerRoute::class,
        'verified' => \Illuminate\Auth\Middleware\EnsureEmailIsVerified::class,
        'queueit' => \App\Http\Middleware\QueueIt::class,
        'packsales' => \App\Http\Middleware\EnsurePackSalesEnabled::class,
        'stealth' => \App\Http\Middleware\EnsureStealthVisible::class,
        'solana.pointer' => \App\Http\Middleware\SolanaPointerPage::class,
        'flovachat' => \App\Http\Middleware\FlovaChatEnabled::class,
    ];

}
