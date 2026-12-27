---
title: Manage users, invites, and roles
---

The dashboard shows administration sections that your account can access. Open **Users** to create an account, inspect its role and storage information, assign roles, or disable it. Use **Show disabled accounts** to find accounts hidden from the default list.

## Configure access and uploads

Use **Administration → Settings** for registration, anonymous uploads, file-size and extension limits, thumbnail generation, and ZIP controls. Enable public ZIP downloads separately from authenticated ZIPs. Each [public folder link](../library/sharing.md) also needs its own ZIP permission.

Set **File identifier length** and **Folder share identifier length** independently from 6 to 64 characters. Both default to 26. Shorter identifiers make links easier to guess and increase the chance of generating a duplicate. Changes apply only to new identifiers.

## Use a minimal homepage

In **Administration → Settings**, enable **Minimal homepage** and choose **Save changes**. The homepage shows your site name and logo, a link to sign in or open the dashboard, and the uploader for visitors who can upload. Guests can upload when **Uploads without sign-in** is enabled.

## Issue and revoke invitations

Accounts with `canManageUsers` can issue and revoke invitations. To invite someone, open **Users → Invites**, choose **New invite**, and set an optional expiry. Copy the invite when it is created and deliver it privately. Each code is shown once and creates one account with the default `user` role. The issuer must be allowed to grant that role's permissions. Revoke unused invites in the same list.

To create an invite from the command line, run `docker exec` on the Docker host. If your container has a different name, use the name shown by `docker ps` in place of `chibisafe`.

```sh
docker exec -u node -w /app/apps/api chibisafe \
  node --import=tsx src/invite.ts --expires-in 7
```

If you run Chibisafe from source, use `pnpm invite` from the application repository root.

```sh
pnpm invite
pnpm invite --expires-in 30 --origin https://files.example.com
```

Use `--origin` when you operate a separate registration page at that origin and want the CLI to print a link. The CLI uses the configured `DATABASE_FILE` and records the system as the issuer. It can run without an active API or admin session. Initial administrator setup uses the [instance admin environment variables](../installation/running-with-docker.md#configure-the-environment).

Recipients send `inviteCode` with their username and password to `POST /api/v1/auth/register`. The API returns `inviteCode` only at creation and stores only its hash. Invite reads omit `identifier`. `DELETE /api/v1/invites/:uuid` revokes an invitation and retains its history.

The invite migration hashes existing codes, preserves redemption history, revokes unused invites without a verified issuer grant, and removes old codes from audit metadata. The [v6 exporter](../installation/upgrade-from-v6.md) also revokes imported unused invites. Create new invites to replace revoked ones.

The Docker image applies database migrations on startup. If you run Chibisafe from source, run `pnpm db:migrate` before starting the API.

## Manage roles and quotas

Managing users requires `canManageUsers`. Assigning roles requires `canManageRoles`. Leaving roles unselected at account creation assigns the default `user` role. Clearing an existing account's selection removes its roles.

Roles have named permission sets and quotas in bytes, MiB, GiB, or unlimited. A user's role permissions combine. The highest assigned quota applies, and an unlimited role gives unlimited quota. Storage totals include quarantined originals. Changes apply to existing members immediately. You can edit permissions and quotas for the built-in `admin` and `user` roles. Their names and existence are fixed. The API rejects and rolls back changes that would remove the last active holder of an existing user-management or role-management permission.

Disabling an account blocks its access. **Purge content** requires both `canManageUsers` and `canManageFiles`. Type the username to confirm. It deletes files, folders, and tags owned by that user, including their files in other people's shared collections. It preserves the account and files owned by other users. Purges are audited and invalidate affected usage and collection caches. See [file moderation](moderation.md) for actions on individual files and IP addresses.

When impersonation is enabled and your account has permission, select an eligible user and confirm the switch. The target cannot hold permissions you lack. Use **Return to admin** to exit. Sensitive account settings, including API-key and passkey management, require the user's own session. See [audit logging](audit-log.md) to review recorded administrative actions.
