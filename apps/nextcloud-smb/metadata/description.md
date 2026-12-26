# Nextcloud (SMB)

Nextcloud with the PHP `smbclient` module, so SMB/CIFS shares can be added as external storage.
Adapted from the Nextcloud app in [runtipi-appstore](https://github.com/runtipi/runtipi-appstore/tree/master/apps/nextcloud).
The image is built from [images/nextcloud-smb](https://github.com/larray/TRFTipi/tree/main/images/nextcloud-smb).

This is a separate app with its own empty data. It does not take over an existing Nextcloud.

## Adding a share

The External Storage app is turned on during installation. Go to **Administration settings > External storage**,
add **SMB/CIFS**, and enter the server, share and account.

## Keeping credentials safe

- Use an SMB account made for Nextcloud, with access to only the shares it needs.
- Nextcloud stores share passwords encrypted with a secret in `config.php`. Anyone with both a database
  backup and `config.php` can recover them, so protect your backups.
- Require SMB 2 or later on the file server.
