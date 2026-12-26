---
title: Notifications
---

Open **Administration → Notifications** while signed in with the built-in `admin` role and the **Manage settings** permission. Notifications cover the whole instance. Impersonated sessions, API keys and OAuth clients can't manage them.

## Connect a destination

1. Select **Add destination**, enter a name and choose a service.
2. Enter the connection details listed below. For server URLs, enter the base URL including any deployment prefix. Chibisafe adds the API path.
3. Choose events and optional details, then select **Save destination**. For generic JSON, copy the signing secret before closing the panel. Chibisafe displays it once.
4. Select **Send test** and expand **Recent deliveries** to check the result.

| Destination | Connection details |
| --- | --- |
| Generic JSON | Endpoint URL |
| Discord or Slack | Incoming webhook URL |
| ntfy | Topic URL |
| Telegram | Bot token, chat ID or channel username, and optional numeric topic ID |
| Gotify | Server URL and application token |
| Apprise | API server URL and saved configuration key |
| Pushover | Application token and user or group key |
| Matrix | Homeserver URL, access token and room ID starting with `!`. Invite the sending account to an unencrypted room. Chibisafe checks the room encryption state before sending. |
| Signal | [signal-cli REST API](https://github.com/bbernhard/signal-cli-rest-api) server URL, linked sender number and one recipient number or group ID. Use international numbers starting with `+`. Supply a bearer token if your proxy requires one. |

By default, messages identify the event and target without filenames, usernames or media URLs. Enable these details per destination. File links and thumbnail URLs use `PUBLIC_ORIGIN` for new uploads. Anyone receiving a link may gain access to the file. Image and video thumbnails may still be processing when the message arrives.

Use **Edit** to rename a destination, change subscriptions or pause it. Pausing stops new events and holds pending deliveries until you enable it again. Create a replacement to change connection details or rotate a signing secret. Deleting a destination removes its queue and history. Protect your SQLite database and backups because they contain provider credentials, URLs and queued notification details.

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

The request body contains a stable event ID, a UTC timestamp and a target. A test delivery uses `webhook.test` with a sample message as its target.

```json
{
  "id": "01J9W9D4BRYNFMD8W1PX14T79M",
  "event": "file.uploaded",
  "createdAt": "2026-12-26T10:15:00.000Z",
  "target": "01J9W9D4BRYNFMD8W1PX14T79N"
}
```

Compute HMAC-SHA256 over the exact request bytes with the displayed secret as UTF-8 text. Compare `sha256=` followed by the lowercase hex digest with the `X-Chibisafe-Signature` header using a constant-time comparison. Deduplicate by event ID and return a 2xx status within 10 seconds.

Chibisafe retries connection errors, timeouts, HTTP 408, 429 and 5xx responses after 10 seconds, 1 minute, 5 minutes and 30 minutes. Use **Retry** on a failed delivery to start another attempt cycle. Each destination shows its latest 20 deliveries. Completed records expire after seven days.
