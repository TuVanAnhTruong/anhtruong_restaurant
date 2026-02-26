<?php

namespace App\Http;

use Illuminate\Foundation\Http\Kernel as HttpKernel;

class Kernel extends HttpKernel
{
    /**
     * Global HTTP middleware stack.
     */
    /**
     * Route middleware groups.
     */
    /**
     * Route middleware.
     */
    protected $routeMiddleware = [
        'admin.api' => \App\Http\Middleware\AdminApiMiddleware::class, // api
    ];
}
