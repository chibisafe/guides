---
title: Upgrade from v6
---

Start with your live v6 instance. You'll set up a separate v7 directory, shut down v6 and back it up, then export the database and copy your uploads. You'll start v7 for the first time after its data is in place.

:::caution Check your v6 storage first
The exporter requires local v6 uploads. It stops if it finds files stored in S3 or in watched folders.
:::

## 1. Prepare your v7 deployment {#1-set-up-the-v7-checkout}

On the machine where you'll run v7, create a separate deployment directory and download the Compose files. This example uses `v7.0.0`. Use the same version for the Compose files and the image.

```sh
mkdir -p chibisafe-v7/docker
cd chibisafe-v7
version=v7.0.0
compose_files="https://raw.githubusercontent.com/chibisafe/chibisafe/${version}/docker"
curl -fsSL "$compose_files/compose.yml" -o docker/compose.yml
curl -fsSL "$compose_files/compose.env.example" -o docker/compose.env
mkdir -p -m 700 migration-output
```

Run the remaining commands from `chibisafe-v7/`, except when shutting down or restarting your v6 deployment.

Edit `docker/compose.env`. Replace the two `/srv/chibisafe-v6/` paths with the actual locations of your v6 data. Check the mounts for `/app/database` and `/app/uploads` in your v6 Docker configuration if you need to find them. For named volumes, set the paths to the host directories where you'll save the backup in step 2.

```dotenv
CHIBISAFE_IMAGE=ghcr.io/chibisafe/chibisafe:v7.0.0
PUBLIC_ORIGIN=https://files-test.example.com
PORT=24425
V6_DATABASE_DIR=/srv/chibisafe-v6/database
V6_UPLOADS_DIR=/srv/chibisafe-v6/uploads
V6_MIGRATION_OUTPUT=../migration-output
```

`V6_DATABASE_DIR` is the directory containing `database.sqlite`. `V6_UPLOADS_DIR` is the directory containing your originals and thumbnails. Compose resolves `../migration-output` from `docker/compose.yml`, so it points to the directory you just created in `chibisafe-v7/`.

Set `PUBLIC_ORIGIN` to your own HTTPS test address and use an available `PORT` for v7. Generate `JWT_SECRET` with `openssl rand -hex 32` and save it in the env file. Your existing administrator account comes over with the database. See [Configure the environment](running-with-docker.md#configure-the-environment) for the other settings.

Pull the image now so it's ready when you stop v6. Both the exporter and the v7 app use this image.

```sh
docker compose -p chibisafe-v7 --env-file docker/compose.env -f docker/compose.yml pull chibisafe
```

If the tag is unavailable in your registry, [build the image from source](running-with-docker.md#build-the-image-from-source) and set `CHIBISAFE_IMAGE` to the local tag in `docker/compose.env`. Once the local image is built, continue to step 2.

## 2. Shut down your live v6 instance and make a backup

Stop chibisafe v6 using the same setup you normally use to manage it. If you use Docker Compose, run `docker compose stop` from your existing v6 deployment directory with its usual Compose options.

Back up the entire v6 database directory and uploads directory together. Keep a private copy of your v6 deployment configuration and secrets, too. Leave v6 stopped through verification so the database and uploads stay in sync. Keep the original installation and its data available in case you need to switch back.

## 3. Export your v6 database {#export}

Back in `chibisafe-v7/`, run the exporter.

```sh
docker compose -p chibisafe-v7 --env-file docker/compose.env -f docker/compose.yml \
  run --rm --no-deps migrate-v6
```

The exporter's startup message mentions stopping v7. If this is your first v7 setup, you can continue once v6 is stopped and backed up. Enter the paths below when prompted. These paths are **inside the exporter container**.

| Prompt | Enter |
| --- | --- |
| v6 SQLite database | `/migration/source-db/database.sqlite` |
| v6 uploads directory | `/migration/uploads` |
| New v7 export directory | `/migration/output/v7` |

The exporter reads your v6 data and creates `migration-output/v7/` on the host. The `v7` subdirectory must be new. If you export again, choose a different subdirectory and use it in the steps below.

- `database/local.db` is your new v7 database.
- `legacy-v6.sqlite` is a v6 database backup. It also holds v6-only records such as snippets and shortened links.
- `migration-report.json` lists filename changes, account changes, and missing or unreadable media under `dimensions.issues`.

Keep the backup and report private. The exporter only reads your uploads, so you'll copy the files yourself in the next step.

For unattended runs, add `-T` before `migrate-v6` and pass the three paths after it with `--source-db`, `--source-uploads`, and `--output`. Use `--concurrency` with a value from 1 to 16 to adjust the number of media scanning workers.

## 4. Copy the database and uploads into v7 {#move-the-data}

In `chibisafe-v7/`, create fresh `database/` and `uploads/` directories for the new instance. The exporter writes the database with restricted permissions, so you may need `sudo` to copy it and read the report.

```sh
mkdir -p database uploads/quarantine uploads/thumbnails
sudo cp migration-output/v7/database/local.db database/local.db
```

Copy your media from the v6 directory you set in `V6_UPLOADS_DIR`. The paths in the right column are relative to `chibisafe-v7/`.

| From your v6 uploads directory | Destination in `chibisafe-v7/` |
| --- | --- |
| Original files at the top level | `uploads/`, for example `uploads/abc.jpg` |
| Originals inside `quarantine/` | `uploads/quarantine/` |
| Still thumbnails in `thumbs/` or `thumbnails/` | `uploads/thumbnails/` |
| Video previews in `thumbs/preview/` or `thumbnails/preview/` | `uploads/thumbnails/` directly, for example `uploads/thumbnails/abc.webm` |

Keep filenames exactly as they are, including short names, unless the report gives a replacement. When copying a top-level original listed under `renamedFiles`, copy the file named `from` using the filename in `to`. For quarantined originals, check `renamedQuarantineFiles`. Use the report from the same export as `local.db` because replacement names can change between exports. Files whose original names changed need new URLs.

Review `dimensions.issues` for missing or unreadable media before you start v7.

Set the owner of the new data directories and their contents to the container's application user.

```sh
sudo chown -R 1000:1000 database uploads
```

## 5. Start v7 and check your data

Save the following as `docker/compose.storage.yml` to mount the two directories you just prepared.

```yaml
services:
  chibisafe:
    volumes:
      - ../database:/app/database
      - ../uploads:/app/uploads
```

Include that file when you start v7 and whenever you manage this v7 deployment with Compose.

```sh
docker compose -p chibisafe-v7 --env-file docker/compose.env \
  -f docker/compose.yml -f docker/compose.storage.yml up --no-build -d chibisafe
```

Point the [HTTPS reverse proxy](reverse-proxy.md) for your test address at v7's host port, `24425` in this example. The exporter lowercases usernames and adds a suffix such as `_1` when names collide. Check `renamedUsers` for your new username if it changed, then sign in with your existing password.

Download an existing file, check a thumbnail and a folder share, and try a small upload. [Regenerate thumbnails](../library/browse-and-preview.md#select-multiple-files) for any files in `thumbnailsToRegenerate`.

Once you've verified v7, set `PUBLIC_ORIGIN` to your production HTTPS address. Run the same `up` command to apply the change, then point your public reverse proxy at v7. Look up affected accounts under **Admin → Users** and tell them their new sign-in names. The export preserves invite redemption history and revokes unused v6 invites. Create new invites for anyone who's still waiting to join.

If verification fails, stop v7 using the same Compose options with `stop chibisafe` in place of `up --no-build -d chibisafe`. Restart v6 with its original data and point your proxy back to it if you changed the upstream. Keep the export report for troubleshooting.
