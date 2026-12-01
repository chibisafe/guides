---
title: Upload files over HTTP
---

Create an [API key](api-keys.md) with upload permission and configure your client to send it to your instance over HTTPS. V7 uses `POST /api/v1/upload` with a multipart field called `file`.

```sh
curl --fail-with-body 'https://files.example.com/api/v1/upload' \
  -H "X-API-Key: ${CHIBISAFE_API_KEY}" \
  -F 'file=@screenshot.png'
```

Load `CHIBISAFE_API_KEY` from your local secret store. The JSON response includes the stored `filename`. With the standard deployment, prepend your public origin and a slash to form its media URL. Treat the result as a [direct share link](../library/sharing.md).

For a folder or tag destination, use the appropriate request headers `chibi-folder-uuid` and `chibi-tag-uuid` with the collection UUID. The account still needs access to that destination. To record provenance on an upload, supply [source metadata fields](files-api.md#record-where-a-file-came-from) such as `source`, `sourceCreator`, or `sourcePublishedDate`.

See your instance's API reference at `/api/docs` for current request and response schemas. Third-party clients hardcoded to the v6 `/api/upload` route need a v7-compatible configuration. The [v6 uploaders](/docs/v6/category/uploaders) remain available for v6 installations.

## Resumable uploads

Create an upload session, send its numbered chunks, then poll the session status. Sessions expire after 24 hours. The API emits events for upload assembly and background file processing. See [processing status and limits](../administration/troubleshooting.md#media-processing) for what happens after upload.

## Upload from a URL

`POST /api/v1/upload-from-url` requires upload permission and a public HTTPS URL on port 443. The API validates each redirect and connects to a validated public IP address. The download deadline is two minutes, including DNS resolution. The API follows up to three redirects and accepts files up to 90 MiB, or the instance's upload limit if lower.

Each API process accepts four concurrent URL uploads, with at most two per account. When these slots are full, it returns HTTP `429` with `Retry-After: 5`.
