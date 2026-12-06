---
title: "Upload destinations"
seoTitle: "Upload screenshots: HTTP, ShareX, FTP and SFTP"
description: "Send a capture straight to a custom HTTP endpoint, an imported ShareX .sxcu uploader, FTP or SFTP, S3, or a built-in host, with the link copied to your clipboard."
order: 6
group: "Sharing"
---

Uploading sends a capture to a remote host. It is an export option, alongside copying to the clipboard and saving to disk. Upload straight from the overlay or after editing in the [editor](/docs/editor). Manage destinations on the **Servers** page in the app.

## Destination types

### Custom HTTP destinations

Send the capture to any HTTP endpoint, as a multipart form upload or a raw JSON body.

### ShareX `.sxcu` import

Import a ShareX uploader definition (`.sxcu` file) to reuse an existing custom uploader.

### FTP / SFTP via curl

Upload to an FTP or SFTP server. Transfers run through curl.

### Amazon S3 and S3-compatible storage

A curl server with an S3 region signs its upload the way S3 requires, so a bucket on Amazon S3, Cloudflare R2, Backblaze B2, Wasabi or MinIO works as a destination. The request URL is the bucket address ending in `/%file%`.

### Built-in hosts

Ready to use: catbox.moe (the default), buzzheavier.com, and the expiring hosts uguu.se (48 h), litterbox (72 h) and tmpfiles.org (1 h).

Two more need your own credential before they upload. Imgur takes a Client-ID from an application you register. vgy.me takes the user key from your vgy.me account; paste it into the destination's settings.

## Link auto-copied

After a successful upload, Unisic copies the link to the clipboard. Turn that off in Settings > After capture > After upload, where you can also:

- **Shorten the link** through is.gd or TinyURL (off by default).
- **Move the file to the trash** once it has uploaded on its own (off by default). History keeps the link.

## Uploading other files

The Edit page's Share row uploads any file from disk, or what you copied: a copied file goes up as that file, copied pixels as an image. Settings > After capture > Upload from a folder watches a folder and uploads every new file that lands in it.

## Where destinations are stored

Settings and destinations live under `~/.config/unisic/`. Destinations are part of your settings, so a full settings export includes them. Export and import the complete settings as JSON:

```sh
unisic --export-settings <file> | --import-settings <file>
```

See [Configuration](/docs/configuration) for settings storage and JSON export/import.
