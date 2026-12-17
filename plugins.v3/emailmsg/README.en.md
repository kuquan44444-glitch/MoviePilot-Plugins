# Email Notifications

Sends email notifications through SMTP. Recipients are taken from user-management email addresses according to the notification send scope (all/user/admin); empty email addresses are skipped.

## Features

- Send email notifications through an SMTP server.
- Recipients are taken from user-management email addresses according to the notification send scope (all/user/admin).
- Users with an empty email address are skipped.
- Filter by message type (Download/Organize/Subscribe/SiteMessage/MediaServer/Manual/Plugin/Agent/Other).
- The email body uses a polished HTML template with the resource poster and a jump link ("View details" button).

## Configuration

| Option | Description |
| --- | --- |
| Enable plugin | Whether this plugin is enabled |
| SMTP server | For example `smtp.qq.com` |
| SMTP port | For example `465` |
| Sender email | Sending email address |
| SMTP authorization code/password | Email authorization code (most mailboxes require an authorization code instead of the login password) |
| Use SSL encryption | Whether to connect with SSL encryption |
| Message types | Message types to send |
| Notification template | Email body template (Flowing Night / Light Header / Immersive Full Screen) |

## Recipient logic

Recipients are taken from user-management email addresses according to the notification send scope (all/user/admin):

- `admin`: sent to the administrator (`SUPERUSER`) email.
- `user`: sent to the email of the user associated with the message.
- `all`: sent to all user emails.

Users with an empty email address are skipped.

## Notification templates

The email body supports three media templates, selected in plugin settings through "Notification template":

| Template | Characteristics |
| --- | --- |
| Flowing Night | Dark background with blue-purple gradient, landscape poster centered, fields shown as a left-aligned "field name: value" list |
| Light Header | Full-width landscape poster header with gradient overlay, title overlaid on the poster, fields arranged line by line top to bottom |
| Immersive Full Screen | Landscape poster filling the whole email background with gradient overlay, floating text layer, fields shown as capsule tags |

### Automatic fallback

The plugin chooses the template automatically based on whether the notification carries a poster:

- **Media notifications** (with poster, such as resource download, library organization, subscription): use the configured media template.
- **Non-media notifications** (no poster, such as site messages, plugin messages, system notifications): automatically fall back to the **generic text template** (a simple light text card), avoiding a media template without a poster.

- Poster and link come from notification event data (`image` and `link` fields); without a poster or link the corresponding area is hidden automatically.
- Body content of all notification types (type, category, quality, file count, size, and so on) is shown in full.
