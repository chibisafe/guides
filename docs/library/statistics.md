---
title: Understand library statistics
---

When your role can open **Administration → Statistics**, the panel shows **Your library**. Totals include your current files and quarantined items. Select **Refresh** to request an updated snapshot and check its timestamp.

- **File composition** displays counts or bytes by category, extension, or MIME type.
- **Upload activity** shows when the files still in your library were uploaded. Switch between 30 UTC days and 12 UTC months.
- **Largest and smallest files** list files with known sizes. Missing metadata contributes no known bytes, and an unavailable average does not represent zero bytes.
- **Duplicates** groups equal stored hashes. Redundant bytes measure the extra inventory per group. Actual disk savings depend on how the instance stores that data.
- **Media and organization** show dimensions, owned folder/tag usage, source coverage, and processing results.

The chart excludes deleted files and does not show cumulative historical storage, downloads, bandwidth, or system health. Clients can read the same personal inventory using the [statistics API](../integrations/statistics-api.md).
