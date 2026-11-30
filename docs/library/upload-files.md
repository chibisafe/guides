---
title: Upload and resume files
---

Open **Files** and choose **Upload files**, or drop files into the page. From a folder or tag detail page, the same controls send files to that collection. You can also paste a clipboard file on a signed-in page. Clipboard text and links do not start an upload.

The upload dock shows transfer and processing separately. A file can finish transferring while the server is still assembling it or generating thumbnails. Expand the dock to see progress, errors, and available actions.

## Resume a transfer

- Pause and resume an upload from its queue row. The server keeps chunks it already acknowledged.
- After a reload or session expiry, sign back in to the same account and select the original file when prompted. Chibisafe stores a recovery record in the browser and asks you to supply the file bytes again.
- Sessions expire after 24 hours. Start again when the saved session expires. Once assembly starts, wait for the server to finish.
- If a connection fails while creating a session and the browser never receives its ID, check Files before starting over. The browser cannot safely identify that session from its recovery record.

The browser chooses the transport for you. Nonempty files use resumable sessions. Empty files use a direct upload. The instance's file-size, extension, quota, and permission rules still apply.

See [external uploaders](../integrations/uploads.md) for a multipart API example or [troubleshooting](../administration/troubleshooting.md) for connection and processing failures.
