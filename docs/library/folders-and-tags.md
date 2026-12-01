---
title: Organize files with folders and tags
---

A file can belong to several folders and tags. Folders support collaboration and public share links. Tags support hierarchy and filtering across folders.

## Change memberships

1. Open **Files**, a folder, or a tag and select the files to update.
2. Open **Actions → Manage folders and tags**. Add or remove collections and review the affected file counts.
3. Save the changes. If some changes fail, successful changes stay applied and the dialog shows what can still be retried.

Removing a membership keeps the original file. Deleting a folder also keeps its files by default. The folder owner can choose **Purge** and type the folder name to confirm permanent deletion of their files that belong only to that folder, including quarantined files. The purge preserves files owned by other users and files attached to other folders. It removes affected tag memberships and cached ZIP exports, refreshes collection views, and records a folder purge in the [audit log](../administration/audit-log.md).

## Collaborate in a folder

Open **Settings → Sharing and collaborators → Collaborators** as the folder owner and add a user by username. Access starts immediately. Collaborators can attach or detach their own files. The folder owner can detach any file in the folder. Collaborators can leave the folder themselves.

Collaborators can view the folder and need their usual upload permission to add new uploads. The owner manages the folder and its sharing. The collaborator API accepts either `{ "uuid": "…" }` or `{ "username": "…" }` to add a collaborator. Its list excludes the owner's membership.

Removing a collaborator leaves attached files in place. To revoke a separate public link, use [Share links](sharing.md). Direct media links have their own access rules.

## Create a tag hierarchy

Create a tag from **Tags** and optionally select parent tags. Tag filters can include descendant files. A file can appear in several tags without storing another copy. Use the search and filter controls within a tag or folder to keep the results scoped to that collection.
