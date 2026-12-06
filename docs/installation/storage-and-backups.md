---
title: Storage and backups
---

Chibisafe v7 stores its SQLite database at `/app/database/local.db`. Files go under `/app/uploads` by default. To store new originals on network storage, configure an S3-compatible bucket or mount a network filesystem at `/app/uploads`. Compose uses named volumes by default. Use separate volumes for testing upgrades.

## Use an S3-compatible bucket

Create a private bucket. Give the API credentials permission to read, write, and delete objects, list multipart upload parts, and abort multipart uploads. On AWS, grant `s3:ListBucket` so the API can distinguish a missing object from a permissions error.

Resumable sessions send new originals directly from the browser to S3. Chibisafe verifies the completed object before publishing it. Existing originals stay on disk and keep their URLs. Chibisafe checks quarantine before streaming a download from the private bucket. Keep the uploads volume for verification, thumbnails, and media processing.

### Allow browser uploads

Use an S3 endpoint reachable from the browser. Serve it over HTTPS when your Chibisafe site uses HTTPS. Allow `PUT` from your Chibisafe origin in the bucket's CORS settings. On AWS S3, use a rule like the one below.

```json
[
  {
    "AllowedOrigins": ["https://files.example.com"],
    "AllowedMethods": ["PUT"],
    "AllowedHeaders": ["content-type"]
  }
]
```

Clients that send chunks to the API can set `"transport": "api"` when creating an upload session. Configure a bucket lifecycle rule to abort incomplete multipart uploads that outlive the session cleanup window.

### Configure through the environment

1. Set `UPLOAD_STORAGE=s3` and `S3_BUCKET` on the API. Set `AWS_REGION` to the region your provider expects. The default is `us-east-1`.
2. If you use a custom provider, set `S3_ENDPOINT` to its S3 API URL. Set `S3_FORCE_PATH_STYLE=true` if the provider expects the bucket name in the URL path. Set `S3_PREFIX` to group new objects under a prefix within the bucket.
3. Configure credentials through the AWS SDK credential chain. For static credentials in Compose, set `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY`. Include `AWS_SESSION_TOKEN` when using temporary credentials. [AWS SDK credential sources](https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/setting-credentials-node.html)
4. Recreate the container to apply the environment changes. Upload a test file and open it through its Chibisafe URL. [Install with Docker](running-with-docker.md)

### Configure through the API

With `canManageSettings` permission, send `PATCH /api/v1/settings/upload-storage` with the bucket settings. For a provider with a custom endpoint, include its access credentials.

```json
{
  "mode": "s3",
  "s3": {
    "bucket": "files",
    "region": "us-east-1",
    "endpoint": "https://s3.example.com",
    "forcePathStyle": true,
    "credentials": {
      "accessKeyId": "replace-with-access-key",
      "secretAccessKey": "replace-with-secret-key"
    }
  }
}
```

`GET /api/v1/settings/upload-storage` returns the active configuration and credential source. Settings saved through the API persist in SQLite and take precedence over the environment. The API omits credential values from its response. Restrict access to database backups that contain saved credentials.

Omitted fields keep their current values. Set `credentials` to `null` to use the AWS SDK credential chain with AWS or an endpoint configured in the environment. Include `sessionToken` with temporary credentials. Set `prefix` to a path such as `library/uploads` to group new objects within the bucket.

### Switch new uploads back to disk

If you configured storage through the API, send `{"mode":"local"}` to the same endpoint. If you configured it through the environment, set `UPLOAD_STORAGE=local` and recreate the container. Keep the bucket settings and credentials so Chibisafe can still read and delete previously uploaded objects. The API blocks bucket or endpoint changes while S3 uploads, originals, or pending deletions depend on the current location.

## Use a mounted network filesystem

Mount the network share at `/app/uploads` in the API container and keep SQLite on its database volume. Give UID and GID `1000` write access to the share. The combined image changes ownership of both mount points during startup. If your NFS export blocks that operation, provision ownership on the server and adapt the initialization script to skip the uploads mount. The split-service Compose deployments use the `storage` service for ownership setup. [Container initialization script](https://github.com/chibisafe/chibisafe/blob/master/docker/rootfs/usr/local/lib/chibisafe/initialize.sh)

## Back up an instance

1. Stop Chibisafe so uploads and database writes are paused.
2. Back up the database volume and uploads volume together. Preserve the uploads directory structure, including thumbnails and quarantine. If you use S3, back up the bucket objects with those volumes.
3. Keep the deployment configuration and environment secrets in a separate private backup. Restrict access to backups. They contain account and file metadata as well as uploaded files.
4. Restore into a test deployment and verify login, file listings, downloads, and a sample share. Start the original deployment again after collecting the backup.

Keep the volume owner writable by the application user, UID/GID 1000. Running `docker compose down` preserves named volumes. Adding `-v` removes them.

The v7 exporter requires local v6 uploads. Existing v6 S3 objects require a separate migration. See [upgrade from v6](upgrade-from-v6.md) for exporter requirements and [v6 storage](/docs/v6/storage/using-network-storage) for legacy S3 instructions.
