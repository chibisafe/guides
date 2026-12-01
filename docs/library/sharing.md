---
title: Share files and folders
---

Copy a file's link from its preview or file action menu. Treat a direct media link as a bearer link. Anyone with the URL can open the available file, independently of any folder share it appears in.

## Create a folder link

Creating a public folder link requires `canCreateFolderLinks`.

1. Open the folder and choose **Settings → Sharing and collaborators → Share links**.
2. Create a link and optionally set an expiry. If ZIPs are enabled for the instance, choose whether this link may download a ZIP.
3. Copy the link. Visitors can open it without an account while it is active.

Revoke a link in the same list. Revocation stops access through that folder link. Saved direct media URLs and files already downloaded remain accessible independently. A signed-in collaborator uses their account's folder access separately.

The share page shows the album name, items, and allowed downloads. Social previews can show the title, count, and a cover. A ZIP, when available, includes eligible files and omits quarantined files. See [administration](../administration/users-and-roles.md) for the controls that enable public ZIP downloads.

API clients can read public share metadata at `GET /api/v1/folders/public/:shareIdentifier`.

## Social cards and indexing

Public share pages can appear in search results. Direct media uses no-index rules. Known AI crawlers are denied access, while supported social preview fetchers can retrieve resources needed for cards or embeds. Crawler rules do not revoke an active share link or restrict access for someone who has its URL.

## Sensitive content

Mark a folder NSFW in its settings. Public share visitors must acknowledge the warning before opening files. Social cards conceal sensitive covers. These controls affect presentation. Use access controls and share expiry to control who can open a folder link.

To stop an original and its thumbnails from being served, [quarantine the file](../administration/moderation.md) or delete it with an account that has permission.
