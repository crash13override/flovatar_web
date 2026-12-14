const mix = require('laravel-mix');

const NodePolyfillPlugin = require("node-polyfill-webpack-plugin")

mix.setPublicPath('public/');
/*
 |--------------------------------------------------------------------------
 | Mix Asset Management
 |--------------------------------------------------------------------------
 |
 | Mix provides a clean, fluent API for defining some Webpack build steps
 | for your Laravel applications. By default, we are compiling the CSS
 | file for the application as well as bundling up all the JS files.
 |
 */

mix.webpackConfig({
    plugins: [
        new NodePolyfillPlugin()
    ],
    // Lazy feature bundles (resources/js/app.js FX map) -> public/fx/<code>.js; bin/fx-assets.mjs then moves them to
    // storage/app/fx (served only where the feature is visible, App\Http\Controllers\FxAssetController).
    // (only the one-letter feature chunks; every other chunk keeps Mix's default js/[name].js)
    output: {
        chunkFilename: (pathData) => (/^[a-z]$/.test(String(pathData.chunk && pathData.chunk.name))
            ? 'fx/[name].js?id=[chunkhash]' : 'js/[name].js?id=[chunkhash]'),
    },
});

mix.extend("addWebpackLoaders", (webpackConfig, loaderRules) => {
    loaderRules.forEach((loaderRule) => {
        webpackConfig.module.rules.push(loaderRule);
    });
});

mix.addWebpackLoaders([
    {
        test: /\.glsl$/,
        loader: 'webpack-glsl-loader'
    }
]);

mix.sass('resources/scss/app.scss', 'css/')

mix.js('resources/js/app.js', 'js/');

// Standalone feature scripts (own <script> tag, not app.js chunks): moved to storage/app/fx with the bundles above and
// served by FxAssetController only where the feature is visible (k = takeover layer, j = avatar overlay tool,
// a = account-menu admin entry, Stealth::adminEntry).
mix.js('resources/js/standalone/takeover.js', 'fx/k.js');
mix.js('resources/js/standalone/pfp-tool.js', 'fx/j.js');
mix.js('resources/js/standalone/admin-entry.js', 'fx/a.js');

// Per-feature stylesheets for the lazy bundles (moved out of public/ by bin/fx-assets.mjs)
['p', 'm', 's', 'q', 't'].forEach((code) => mix.sass(`resources/scss/fx/${code}.scss`, 'fx/'));
    // .postCss('resources/css/app.css', 'public/css', [
    //     require('postcss-import'),
    //     require('tailwindcss')('./tailwind.config.js'),
    // ]);

if (mix.inProduction()) {
    mix.version();
}
