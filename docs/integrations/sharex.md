---
title: Configure ShareX
---

1. Create a Chibisafe [API key](api-keys.md) with upload permission.
2. Open **Tools → ShareX config** in Chibisafe and paste the key.
3. Download the `.sxcu` file, then import it into ShareX as a custom uploader.
4. Test with a small file. The uploader uses the v7 multipart endpoint and builds the media link from the stored filename.

The `.sxcu` contains your key. Keep it private and delete any extra copies after importing it. If an upload is rejected, check the key's enabled state, expiration, and effective upload permission, plus the instance limits. To set up another client, follow the [HTTP upload guide](uploads.md).
