# websocket-headers-test

Minimal reproduction for a possible alchemy bug.

In local dev mode, when sending a websocket upgrade request, some headers are not received by the worker (Cookie, Authorization, etc.)

## Repro

### Standard request (fine)

```
curl -i \
  -H "Host: localhost:1344" \
  -H "Authorization: Bearer rSGRz5o3mO8H4eDIGQS1EIgMOSsphKPt.c+7ZRg392ojVgbn1HEVArRaHDbDR7lRIPTHvkFSHAJQ=" \
  -H "Cookie: auth-token=rSGRz5o3mO8H4eDIGQS1EIgMOSsphKPt.c+7ZRg392ojVgbn1HEVArRaHDbDR7lRIPTHvkFSHAJQ=" \
  http://localhost:1344/request
```

Worker logs:
```
Headers(10) {
  'accept' => '*/*',
  'accept-encoding' => 'br, gzip',
  'accept-language' => '*',
  'authorization' => 'Bearer rSGRz5o3mO8H4eDIGQS1EIgMOSsphKPt.c+7ZRg392ojVgbn1HEVArRaHDbDR7lRIPTHvkFSHAJQ=',
  'cf-connecting-ip' => '127.0.0.1',
  'connection' => 'keep-alive',
  'cookie' => 'auth-token=rSGRz5o3mO8H4eDIGQS1EIgMOSsphKPt.c+7ZRg392ojVgbn1HEVArRaHDbDR7lRIPTHvkFSHAJQ=',
  'host' => '127.0.0.1:64591',
  'sec-fetch-mode' => 'cors',
  'user-agent' => 'curl/8.7.1',
  [immutable]: true
}
```

### Websocket upgrade request (missing headers)

```
curl -i \
  -H "Host: localhost:1344" \
  -H "Upgrade: websocket" \
  -H "Connection: Upgrade" \
  -H "Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==" \
  -H "Sec-WebSocket-Version: 13" \
  -H "Authorization: Bearer rSGRz5o3mO8H4eDIGQS1EIgMOSsphKPt.c+7ZRg392ojVgbn1HEVArRaHDbDR7lRIPTHvkFSHAJQ=" \
  -H "Cookie: auth-token=rSGRz5o3mO8H4eDIGQS1EIgMOSsphKPt.c+7ZRg392ojVgbn1HEVArRaHDbDR7lRIPTHvkFSHAJQ=" \
  http://localhost:1344/sync/v37/connect
```

Worker logs:
```
Headers(8) {
  'accept-encoding' => 'br, gzip',
  'cf-connecting-ip' => '127.0.0.1',
  'connection' => 'Upgrade',
  'host' => '127.0.0.1:64591',
  'sec-websocket-extensions' => 'permessage-deflate; client_max_window_bits',
  'sec-websocket-key' => 'ngw8yKlGBi7zQJ1/k5OMFg==',
  'sec-websocket-version' => '13',
  'upgrade' => 'websocket',
  [immutable]: true
}
```
