<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

/**
 * FlovaChat switch (CHAT_ENABLED). Off: GET /chat -> / and GET /chat/{id|name} -> the Flovatar page (301, the old
 * shared links), every other chat endpoint 404. On: pass through.
 */
class FlovaChatEnabled
{
    public function handle(Request $request, Closure $next)
    {
        if (config('flovatar.chatEnabled')) {
            return $next($request);
        }
        if ($request->isMethod('GET') || $request->isMethod('HEAD')) {
            $route = $request->route();
            if ($route && $route->getName() === 'chat.index') {
                return redirect('/', 301);
            }
            if ($route && $route->getName() === 'chat.show') {
                return redirect('/flovatars/'.rawurlencode((string) $route->parameter('flovatarId')), 301);
            }
        }
        abort(404);
    }
}
