---
title: Create and use an API key
---

1. Open **Account → Settings → API Keys** and create a named key.
2. Choose the permissions the integration needs and a suitable expiry. Uploaders need **Upload files**.
3. Copy the secret when Chibisafe displays it. Save it in your client's secret store. The secret appears once.
4. Send the value in the `X-API-Key` request header. Browser clients should omit cookies when authenticating with a key.

Effective permissions are limited by both the key and the account. **Follow all account permissions** also follows future role changes. A key can still access ordinary operations on the account's own files and collections even with an empty set of additional permissions. Use a dedicated account with restricted access and quota for an uploader that should be isolated from your personal library.

Disable or delete a key when an integration is retired or a key is exposed. Create a replacement and update the client when rotating it. Session-only account routes, such as key management, require a signed-in session.

## Browser clients and trusted origins

Third-party uploaders can authenticate with API keys from any origin. Set `credentials: 'omit'` when sending the `X-API-Key` header with `fetch`. Keep `TRUSTED_ORIGINS` limited to your website origins, which can use session cookies and sign-in endpoints. ShareX and CLI clients that send no `Origin` header work without adding origins.

## Key management responses

The create response includes the secret in a one-time `key` field. The server stores only the secret's hash and disables caching on key-management responses. List and update responses include `inheritsPermissions`. Send `scope: null` to inherit account permissions or an array to select capabilities. An empty array selects zero additional capabilities.

See [upload via HTTP](uploads.md), [ShareX](sharex.md), or [connect a chat app](mcp.md). MCP uses a per-user OAuth grant.
