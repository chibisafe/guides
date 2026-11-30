---
title: Quarantine files and manage IP bans
---

File managers can quarantine and restore files from **All files**, **Quarantine**, and eligible file actions. Quarantine preserves library memberships while making the original and thumbnails unavailable. Quarantined files are omitted from public ZIPs and cannot be used as collection covers. Copies someone has already downloaded remain outside the instance's control.

## Inspect or restore files

Open **Quarantine** to see the files and review their metadata and quarantine reasons. Choose **Restore** to make a file available again or delete it permanently. When a bulk selection contains both available and quarantined files, actions apply only to eligible items.

If a quarantined item is still visible through an external cache, check [proxy revalidation](../installation/reverse-proxy.md). Fresh media requests consult the availability state before serving the original or thumbnail.

## Block an IP address

Accounts with IP-ban permission can ban exact IPv4 or IPv6 addresses. A ban blocks authentication and uploads from the address. Existing files remain available until a file manager changes them.

**Purge uploads** also requires file-management permission. It removes uploads attributed to the address, including anonymous and quarantined files, while keeping the ban. Review the files and type the address to confirm. Use the [audit log](audit-log.md) for recorded changes.
