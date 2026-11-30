---
title: Review the audit log
---

Open **Administration → Audit logs** with the required permissions. Filter by action, actor, authentication method, or date to find recorded events. Newer events appear first. System events and actions by a deleted actor or API key remain readable.

Use the log to review events such as user and role changes, invitation creation, impersonation, key management, moderation, and settings updates. It records selected operations. For request status and latency, use [service logs](troubleshooting.md).

API-key events identify the key by public UUID. Sensitive settings such as the instance secret are redacted. Treat audit exports as private because they can still contain account and operational information.
