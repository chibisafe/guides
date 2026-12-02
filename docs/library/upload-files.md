---
title: Upload and resume files
---

To upload from the homepage, choose **Choose files** or drop files onto the upload area. When you’re signed in with upload permission, the files land in your library. You can also open **Files** and choose **Upload files**, or drop files into the page. From a folder or tag detail page, the same controls send files to that collection. You can also paste a clipboard file on a signed-in page. Clipboard text and links do not start an upload.

The homepage shows the instance’s per-file upload limit when you’re signed in. Your account’s available storage also applies. The upload dock shows transfer and processing separately. A file can finish transferring while the server is still assembling it or generating thumbnails. Expand the dock to see progress, errors, and available actions.

## Upload without signing in

When **Uploads without sign-in** is enabled in **Administration → Settings**, guests can use the homepage uploader. The homepage shows the per-file limit, which is the lower of 90 MiB and the instance’s maximum upload size. Copy your public links from the upload dock before leaving the homepage. The dock clears on reload and guest transfers start over if retried.

## Resume a transfer

- Pause and resume an upload from its queue row. The server keeps chunks it already acknowledged.
- After a reload or session expiry, sign back in to the same account and select the original file when prompted. Chibisafe stores a recovery record in the browser and asks you to supply the file bytes again.
- Sessions expire after 24 hours. Start again when the saved session expires. Once assembly starts, wait for the server to finish.
- If a connection fails while creating a session and the browser never receives its ID, check Files before starting over. The browser cannot safely identify that session from its recovery record.

The browser chooses the transport for you. Nonempty files uploaded while signed in use resumable sessions. Empty files and guest uploads use a direct upload. The instance's file-size, extension, quota, and permission rules still apply.

See [external uploaders](../integrations/uploads.md) for a multipart API example or [troubleshooting](../administration/troubleshooting.md) for connection and processing failures.
