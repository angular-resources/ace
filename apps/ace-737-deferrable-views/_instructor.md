# Deferrable Views

Note: HMR (hot module replacement) is disabled for this step in order to
more clearly demonstrate the behavior of `@defer`. With HMR enabled,
`@defer` blocks are loaded immediately, no matter their associated trigger
conditions: <https://angular.dev/errors/NG0751>

As of this writing, HMR has been disabled by setting the "hmr" property
to false in the "serve" target "options" object:

```json
"serve": {
  "executor": "@angular-devkit/build-angular:dev-server",
  "options": {
    "port": 4300,
    "hmr": false,
    "proxyConfig": "proxy.conf.json"
  },
```
