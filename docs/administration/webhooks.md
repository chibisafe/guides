---
title: Webhook notifications
---

Open **Administration → Webhooks** while signed in with the built-in `admin` role and the **Manage settings** permission. Webhooks cover the whole instance. Impersonated sessions, API keys and OAuth clients can't manage them.

## Connect a destination

1. Select **Add webhook**, give it a name and choose **Generic JSON**, **Discord** or **ntfy**.
2. Enter the endpoint, Discord webhook URL or ntfy topic URL. Use a public HTTPS address on port 443. Chibisafe checks DNS on each attempt and doesn't follow redirects. Private network addresses, embedded credentials and URL fragments are blocked.
3. Select events and save. For JSON, copy the signing secret before closing the panel. Chibisafe displays it once.
4. Select **Send test** and expand **Recent deliveries** to check the result.

Use **Edit** to rename a webhook, change subscriptions or pause it. Pausing stops new events and holds pending deliveries until you enable it again. Create a replacement to change the destination or rotate a signing secret. Deleting a webhook removes its queue and history. Protect your SQLite database and backups because they contain destination URLs and signing secrets.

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
