---
title: Quarantine files and manage IP bans
---

Accounts with **Manage all files** (`canManageFiles`) can quarantine and restore files from **All files**, **Quarantine**, and eligible file actions. Quarantine preserves folder and tag memberships while making the original and thumbnails unavailable. Library previews show an unavailable indicator. Quarantined files are omitted from ZIP exports and cannot be used as collection covers. Copies someone has already downloaded remain outside the instance's control.

## Inspect or restore files

Open **Quarantine** to see the files and review their metadata and quarantine reasons. Choose **Restore** to make a file available again or delete it permanently. When a bulk selection contains both available and quarantined files, actions apply only to eligible items.

Restoring a file makes its original links available again. Quarantine, restore, and bulk-delete actions are recorded in the [audit log](audit-log.md).

If a quarantined item is still visible through an external cache, check [proxy revalidation](../installation/reverse-proxy.md). Fresh media requests consult the availability state before serving the original or thumbnail.

## Block an IP address

Accounts with `canManageIPBans` can ban exact IPv4 or IPv6 addresses. Each ban applies to a single address. A ban blocks authentication and uploads from the address. Existing files remain available until a file manager changes them.

**Purge uploads** also requires `canManageFiles`. It permanently removes uploads attributed to the address, including anonymous and quarantined files, while keeping the ban. Review the files and type the address to confirm. The [audit log](audit-log.md) records creating, editing, removing, and purging uploads under a ban.
