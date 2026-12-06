---
title: Troubleshoot an instance
---

| Symptom | Check |
| --- | --- |
| The container never becomes ready | Check `docker logs chibisafe`, the required environment values, SQLite migration output, and mount permissions. `/api/ready` checks database access. |
| Login or passkeys fail behind a proxy | Check that the browser opens the configured HTTPS `PUBLIC_ORIGIN`. Verify upstream Host, TLS, and [proxy hops](../installation/reverse-proxy.md). Passkeys are bound to the hostname. |
| Large uploads fail | Compare the instance file limit, available quota, extension rules, and proxy request limits. The dashboard sends chunks and requires the proxy to handle streamed requests. Check the upload dock for the failed stage. |
| Requests stall while an upload is processing | Check whether the proxy can stream server events and whether it closes long-lived connections. Chibisafe uses a dedicated backend connection pool for these events. |
| Thumbnails are missing | Confirm thumbnail generation is enabled. Retry regeneration for an eligible file. Quarantined or unsupported files may be skipped. |
| Thumbnails are slow | Compare time to first byte for a synthetic thumbnail at the API, frontend, and proxy. Compare cold requests and revalidation separately. |
| Storage usage looks different on disk | Library statistics count file metadata sizes. Backups, thumbnail files, partial uploads, and database files have separate disk usage. |

## Read logs

Frontend logs include a request ID, method, route or server function, status, and duration. A matching parent ID connects a frontend request to its upstream call. Compare when headers arrive with when the body finishes. A long-lived event stream can remain open after headers.

Application logs mask sensitive route segments and query values, and avoid logging request bodies and session headers. Use synthetic filenames and redact tokens, share URLs, account details, and private hosts when sharing logs.

## Understand the deployment boundary

The frontend checks browser origins, uses a trusted proxy chain, and applies content policies to proxied media. Active document types are sandboxed. Native audio/video and PDF previews use MIME-specific policies, and PDFs may only be framed by the same origin. If you configure a separate media origin, apply equivalent isolation there. Keep the API bound to container loopback in the combined image.

## API caching

The API caches search results, public folder summaries, and public folder file pages. Set `API_CACHE_BACKEND` to `memory` (the default), `redis`, or `cloudflare`. `API_RESPONSE_CACHE_TTL_SECONDS` defaults to 300. Set `API_RESPONSE_CACHE_ENABLED=false` to bypass the response cache.

Search keys include the caller, effective file-management permission, resolved scope, filters, sorting, pagination, and file, folder, and tag revisions. Reordering or repeating selected tags and omitting default pagination values reuse the same entries. Validation, OAuth scope checks, and collection access checks run before the cache lookup. REST and MCP searches share the cached data. Search responses use private, `no-store` HTTP caching directives.

Public folder keys include the share identifier, route, and file-page options. Each request verifies that the share still exists and is active before the cache lookup. Summaries include the cover, file count, and current ZIP-download policy. File pages cache only public metadata. Browser responses use `no-store`.

The API also keeps one parsed settings snapshot per process for internal `getSetting()` calls. It returns copies of arrays and bypasses the snapshot inside a database transaction so that uncommitted values cannot survive a rollback. Response-cache configuration does not control this snapshot.

Both caches use the SQLite change token. Writes from the API or another database connection invalidate their entries, including direct edits to metadata, memberships, or settings. The token covers the entire database, so an unrelated write can also cause a cache miss.

## Media processing

The API emits live events for upload assembly and file processing. Preview status is stored in file metadata and returned by file lists, search, shared folders, and file details. Pending and failed states survive refreshes. Successful regeneration clears failures. Files predating status tracking have an unknown status. Disabled or unsupported previews are skipped.

Each API process runs its own preview jobs. Concurrent regeneration requests for the same file share one job. If the process stops mid-job, the next API startup marks the interrupted jobs as failed so they can be retried.

The Docker image applies database migrations on startup. If you run Chibisafe from source, run `pnpm db:migrate` before starting the API after an upgrade.

Post-processing and thumbnail generation each allow two active jobs and 32 queued jobs per API process. Queue overflow marks processing as failed and leaves the stored file available for retry.

FFmpeg accepts an allowlist of input formats and uses the local-file protocol. It rejects frames above 40 million pixels. Each invocation has a 30-second deadline and is forcibly terminated after one additional second if it is still running. Thumbnails fit within 320 × 320 pixels. Large or unsupported media can remain stored when preview generation fails.

See [thumbnail regeneration](../integrations/files-api.md#regenerate-thumbnails) for API limits and results.
