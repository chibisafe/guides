---
title: Manage users, invites, and roles
---

The dashboard shows administration sections that your account can access. Open **Users** to create an account, inspect its role and storage information, assign roles, or disable it. Use **Show disabled accounts** to find accounts hidden from the default list.

## Configure access and uploads

Use **Administration → Settings** for registration, anonymous uploads, file-size and extension limits, thumbnail generation, and ZIP controls. Enable public ZIP downloads separately from authenticated ZIPs. Each [public folder link](../library/sharing.md) also needs its own ZIP permission.

To invite someone, open **Users → Invites**, choose **New invite**, and set an optional expiry. Copy the invite when it is created and deliver it privately. The code is shown once and can be redeemed once. Revoke unused invites in the same list. The issuer must be allowed to grant the permissions of the role the new account will receive.

## Manage roles and quotas

A user's role permissions combine. The highest assigned quota applies, and an unlimited role gives unlimited quota. Storage totals include quarantined originals. Use role details to review members before editing permissions or quotas.

Disabling an account blocks its access. **Purge** removes its files and collections while retaining the account. Review the target and confirmation before purging. See [file moderation](moderation.md) for actions on individual files and IP addresses.

When impersonation is enabled and your account has permission, select an eligible user and confirm the switch. The target cannot hold permissions you lack. Use **Return to admin** to exit. Sensitive account settings, including API-key and passkey management, require the user's own session. See [audit logging](audit-log.md) to review recorded administrative actions.
