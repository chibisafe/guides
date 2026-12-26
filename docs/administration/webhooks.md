---
title: Notifications
---

Sign in with the built-in `admin` role and the **Manage settings** permission. Notifications cover the whole instance. Impersonated sessions, API keys and OAuth clients can't manage them.

## Connect a destination

Manage destinations through the admin API. When creating a generic JSON destination, save the signing secret from the response. Chibisafe returns it only once.

Send a JSON request to `POST /api/v1/admin/webhooks` with your administrator session cookie. For example, to send Telegram alerts for failed uploads and quarantines, use this request body.

```json
{
  "name": "Operations",
  "kind": "telegram",
  "enabled": true,
  "events": ["upload.failed", "file.quarantined"],
  "details": ["username"],
  "options": {
    "token": "123456:replace-with-bot-token",
    "recipient": "-1001234567890"
  }
}
```

Use a top-level `url` for providers that need one. For server URLs, include any deployment prefix. Chibisafe appends the API path. Supply the remaining fields as strings inside `options`.

| `kind` | `url` | Fields inside `options` |
| --- | --- | --- |
| `json` | Endpoint URL | None |
| `discord`, `slack`, `mattermost` | Incoming webhook URL | None |
| `ntfy` | Topic URL | None |
| `telegram` | Omit | Bot `token`, chat ID or channel username in `recipient`, optional numeric `topic` |
| `gotify` | Server URL | Application `token` |
| `apprise` | API server URL | Saved configuration key in `token` |
| `pushover` | Omit | Application `token` and user or group key in `recipient` |
| `matrix` | Homeserver URL | Access `token` and room ID starting with `!` in `recipient`. Invite the sending account to an unencrypted room. Chibisafe checks the encryption state before sending. |
| `signal` | [signal-cli REST API](https://github.com/bbernhard/signal-cli-rest-api) server URL | Linked `sender` number, one `recipient` number or group ID, and optional bearer `token`. Use international numbers starting with `+`. |

Use the returned ID in `POST /api/v1/admin/webhooks/{id}/test`. Check history with `GET /api/v1/admin/webhooks`. Use `PUT /api/v1/admin/webhooks/{id}` to update `name`, `events`, `enabled` and optional `details`. Send an empty `details` array to remove all optional fields.

By default, messages identify the event and target without filenames, usernames or media URLs. Add any of `filename`, `username`, `link` and `thumbnail` to the destination’s `details` array. File links and thumbnail URLs use `PUBLIC_ORIGIN` for new uploads. Anyone receiving a link may gain access to the file. Image and video thumbnails may still be processing when the message arrives.

Set `enabled` to `false` to pause a destination. Pausing stops new events and holds pending deliveries until you enable it again. Create a replacement to change connection details or rotate a signing secret. Calling `DELETE /api/v1/admin/webhooks/{id}` removes its queue and history. Protect your SQLite database and backups because they contain provider credentials, URLs and queued notification details.

## Customize a message

Set `template` when creating or updating a destination. For example, this Mattermost destination sends a colored attachment for each new upload.

```json
{
  "name": "Upload alerts",
  "kind": "mattermost",
  "url": "https://chat.example.com/hooks/replace-me",
  "enabled": true,
  "events": ["file.uploaded"],
  "details": ["username", "filename", "link"],
  "template": {
    "title": "New upload from {{username}}",
    "body": "**{{filename}}**\n{{link}}",
    "color": "#3273DC"
  }
}
```

Use `{{title}}`, `{{event}}`, `{{target}}`, `{{id}}` and `{{createdAt}}` for the default event title, event name, target, event ID and UTC timestamp. Optional fields such as `{{filename}}` must also appear in `details`. Unavailable fields expand to empty text. Empty results use the default title or body. Templates accept up to 200 characters for a single-line title and 2,000 for the body. Providers may impose shorter limits.

Mattermost and Discord support a six-digit hex accent color and Markdown in the body. Other services use their own text presentation. By default, generic JSON keeps the event fields and adds `title` and `message` when a text template is configured. Set `template` to `null` to restore defaults. To use different formats for different events, create separate destinations with different subscriptions.

### Replace the entire JSON body

For `kind: "json"`, set `template.payload` to the JSON value your receiver expects. Chibisafe sends only that value, with no extra fields. For example, this destination groups file details under `data` and includes an event ID for deduplication.

```json
{
  "name": "Upload automation",
  "kind": "json",
  "url": "https://example.com/events",
  "enabled": true,
  "events": ["file.uploaded"],
  "details": ["filename", "link"],
  "template": {
    "payload": {
      "requestId": "{{id}}",
      "summary": "Uploaded {{filename}}",
      "data": { "url": "{{link}}", "tags": ["chibisafe", "{{event}}"] },
      "notify": true
    }
  }
}
```

Placeholders work in string values only. Keys stay fixed. Numbers, booleans, arrays and null retain their JSON types. Chibisafe escapes substituted values during JSON serialization. In the payload, `{{title}}` and `{{message}}` use the rendered title and body. Missing or disabled details become empty strings.

The template payload can contain up to 64 KiB of compact JSON, 16 levels of nesting and 128 substitutions. The signature covers the final request bytes. Set `template` to `null` to restore the default event body. Setting `template.payload` to `null` sends the literal JSON value `null`.

## Internal services

By default, use public HTTPS on port 443. Chibisafe checks DNS on each attempt and doesn't follow redirects. To reach a private service, set `NOTIFICATION_TRUSTED_ORIGINS` on the API and restart it. For example, on an isolated Docker network you could use the following setting.

```dotenv
NOTIFICATION_TRUSTED_ORIGINS=http://signal:8080,https://gotify.internal
```

List exact origins with no paths or trailing slashes. This allows administrators to send requests to any path on those origins, including private addresses. Use HTTPS wherever possible. HTTP sends credentials and message contents in clear text.

## Events

| Event | When it fires | Target |
| --- | --- | --- |
| `file.uploaded` | A new upload succeeds, including anonymous uploads. Duplicate matches are skipped. | File UUID |
| `file.processing_failed` | Post-processing an upload fails. | File UUID |
| `file.deleted` | Someone deletes a file through file deletion. Administrative purges are excluded. | File UUID |
| `file.quarantined` | A moderator quarantines a file. | File UUID |
| `user.signed_up` | A user registers publicly or by invitation. | User UUID |
| `upload.failed` | An upload session fails during assembly or its multipart upload disappears. | Session UUID |
| `storage.threshold_reached` | An upload brings a user from below 90% of a finite quota to 90% or more. | User UUID |

## Verify a JSON delivery

The default request body contains a stable event ID, a UTC timestamp and a target. A test delivery uses `webhook.test` with a sample message as its target.

```json
{
  "id": "01J9W9D4BRYNFMD8W1PX14T79M",
  "event": "file.uploaded",
  "createdAt": "2026-12-26T10:15:00.000Z",
  "target": "01J9W9D4BRYNFMD8W1PX14T79N"
}
```

Compute HMAC-SHA256 over the exact request bytes with the displayed secret as UTF-8 text. Compare `sha256=` followed by the lowercase hex digest with the `X-Chibisafe-Signature` header using a constant-time comparison. Deduplicate by event ID and return a 2xx status within 10 seconds.

Chibisafe retries connection errors, timeouts, HTTP 408, 429 and 5xx responses after 10 seconds, 1 minute, 5 minutes and 30 minutes. Use `POST /api/v1/admin/webhooks/{id}/retry/{delivery}` on a failed delivery to start another attempt cycle. Each destination shows its latest 20 deliveries. Completed records expire after seven days.
