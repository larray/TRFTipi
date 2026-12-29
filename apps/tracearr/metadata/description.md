# Tracearr

Monitors Plex, Jellyfin and Emby servers from one dashboard: live streams, watch history, library
statistics and account-sharing alerts. It can import history from Tautulli and Jellystat.

## First sign-in

Open the app soon after installing it. Enter the **setup claim code** you chose at install, pick your
media server, then create the owner account.

To connect a server, use an address the container can reach, such as `http://<server IP>:32400` for
Plex. `localhost` will not work.

Expose the app with a domain and turn **Open port** off, so passwords and media server tokens travel
over HTTPS.

## Forgotten password

This prints a new password for the owner and signs out existing sessions:

```bash
sudo docker exec -u tracearr "$(sudo docker ps -qf name=tracearr_trfruntipi-tracearr-1)" node apps/server/dist/scripts/cli.js reset-password --generate
```

To see the accounts and how each one signs in:

```bash
sudo docker exec -u tracearr "$(sudo docker ps -qf name=tracearr_trfruntipi-tracearr-1)" node apps/server/dist/scripts/cli.js list-users
```

If password sign-in was turned off and you are locked out:

```bash
sudo docker exec -u tracearr "$(sudo docker ps -qf name=tracearr_trfruntipi-tracearr-1)" node apps/server/dist/scripts/cli.js enable-local-login
```

## Backup

Tracearr has scheduled backups and restore in its settings. To make one now:

```bash
sudo docker exec -u tracearr "$(sudo docker ps -qf name=tracearr_trfruntipi-tracearr-1)" node apps/server/scripts/backup.ts
```

Backups are saved in the app's `data/backup` folder. They hold your media server tokens, so keep
copies somewhere private.

## Single sign-on

Enter the OIDC details in the app settings and register this redirect address with your provider:
`https://<your domain>/api/v1/auth/oauth2/callback/oidc`

Your owner account is matched by email, so its Tracearr email must be the same as at the provider. To
change it:

```bash
sudo docker exec -u tracearr "$(sudo docker ps -qf name=tracearr_trfruntipi-tracearr-1)" node apps/server/dist/scripts/cli.js set-email <username> <new email>
```

## What it contacts

- GitHub, every 6 hours, for new versions of Tracearr, its plugin and your media servers. There is no
  setting to turn this off.
- Plex, when you use a Plex server.

The location database and map are included, so viewer addresses are looked up locally. The separate
phone app sends its own usage and crash reports.

## Links

- [Documentation](https://docs.tracearr.com)
- [Source](https://github.com/connorgallopo/Tracearr)
