---
title: Install with Docker
description: Run the combined Chibisafe v7 image and create your first administrator.
---

Chibisafe v7 runs the website and API in one image. An HTTPS [reverse proxy](reverse-proxy.md) forwards requests to the container's HTTP port, 24424.

:::info Upgrading?
Use the [v6-to-v7 migration guide](upgrade-from-v6.md) before pointing v7 at existing data. For the older split-container setup, see the [v6 Docker guide](/docs/v6/installation/running-with-docker).
:::

## Configure the environment

For `docker run`, create `chibisafe.env` with the values below. For Docker Compose, put these settings in `docker/compose.env`. Keep the env file private. Use your HTTPS hostname for `PUBLIC_ORIGIN`, without a path or trailing slash.

```dotenv
PUBLIC_ORIGIN=https://files.example.com
JWT_SECRET=
INSTANCE_ADMIN_USERNAME=admin
INSTANCE_ADMIN_PASSWORD=
FRONTEND_TRUST_PROXY_HOPS=1
```

Generate `JWT_SECRET` with `openssl rand -hex 32` and keep it stable across container replacements. The username must have 3 to 24 letters, numbers, or underscores. Use a password of at least 12 characters and at most 72 UTF-8 bytes. The username and password create the first administrator on an empty database. Changing these variables later does not reset an existing account's password.

The proxy hop count is one for the single local HTTPS proxy in this guide. Adjust it to match your [actual proxy chain](reverse-proxy.md).

## Start the container

Use a published v7 image tag. This example uses `v7.0.0` on GitHub Container Registry. You can use the same tag with `chibisafe/chibisafe` on Docker Hub. If the tag is unavailable in your registry, [build the image from source](#build-the-image-from-source).

```sh
docker run -d --name chibisafe --restart unless-stopped \
  --env-file chibisafe.env \
  -p 127.0.0.1:24424:24424 \
  -v chibisafe-database:/app/database \
  -v chibisafe-uploads:/app/uploads \
  ghcr.io/chibisafe/chibisafe:v7.0.0
```

Connect the HTTPS proxy to port 24424, then open your public origin and sign in. `/api/ready` should return `{"status":"ok"}`. Startup applies SQLite migrations before starting the API, then starts the frontend after readiness. Check `docker logs chibisafe` if the container cannot become healthy.

In **Administration → Settings**, set **Site name** to replace the initial `change me` name. The name appears on your homepage, in browser tabs and link previews, and in upload tools such as newly downloaded ShareX configurations.

## Use Docker Compose

Create a deployment directory and download the Compose files for the version you want to run.

```sh
mkdir -p chibisafe-v7/docker
cd chibisafe-v7
version=v7.0.0
compose_files="https://raw.githubusercontent.com/chibisafe/chibisafe/${version}/docker"
curl -fsSL "$compose_files/compose.yml" -o docker/compose.yml
curl -fsSL "$compose_files/compose.env.example" -o docker/compose.env
```

In `docker/compose.env`, fill in the [environment settings](#configure-the-environment) and set `CHIBISAFE_IMAGE=ghcr.io/chibisafe/chibisafe:v7.0.0`. If you choose a different version, use the same tag in the download and in `CHIBISAFE_IMAGE`.

Run the Compose commands from `chibisafe-v7/`. If you [built the image locally](#build-the-image-from-source), use the local image tag and proceed to `up`.

```sh
docker compose --env-file docker/compose.env -f docker/compose.yml pull chibisafe
docker compose --env-file docker/compose.env -f docker/compose.yml up --no-build -d
```

The Compose configuration limits the application container to 256 processes and threads, 1 GiB of memory, and two CPUs. Changes to these limits take effect when the container is recreated.

Keep the database and uploads volumes together. [Back up your storage](storage-and-backups.md#back-up-an-instance) before changing the image tag. To store new originals in a bucket, [configure S3-compatible storage](storage-and-backups.md#use-an-s3-compatible-bucket).

## Build the image from source

To build a local copy, clone the release tag into a separate source directory and build the image on the Docker host.

```sh
git clone --branch v7.0.0 --depth 1 https://github.com/chibisafe/chibisafe.git chibisafe-v7-source
docker build -f chibisafe-v7-source/docker/Dockerfile -t chibisafe:v7.0.0-local chibisafe-v7-source
```

Set `CHIBISAFE_IMAGE=chibisafe:v7.0.0-local` in your deployment's `docker/compose.env` for Compose. For `docker run`, use `chibisafe:v7.0.0-local` as the image name.
