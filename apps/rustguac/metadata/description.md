# rustguac

A browser-based gateway for SSH, RDP and VNC, built on Apache Guacamole's guacd.

## First sign-in

The first start prints an API key for an administrator, **once**. Save it:

```bash
sudo docker logs "$(sudo docker ps -qf name=rustguac_trfruntipi-rustguac-1)" 2>&1 | grep -A2 "API Key"
```

If you missed it, create another administrator:

```bash
sudo docker exec -u rustguac "$(sudo docker ps -qf name=rustguac_trfruntipi-rustguac-1)" /opt/rustguac/bin/rustguac --config /opt/rustguac/config.toml add-admin --name my-admin
```

## Reaching it

Expose the app with a domain and turn **Open port** off. The app itself serves plain HTTP, so Traefik
must provide HTTPS. Without it, your API key and sessions cross the network unencrypted.

## Saved connections

Saved connections need HashiCorp Vault or OpenBao. This store has an **OpenBao** app, whose description
lists the setup steps. Without one you can still start one-off sessions. See also the
[Vault setup](https://github.com/sol1/rustguac/blob/main/docs/integrations.md).

## Single sign-on

Enter the OIDC details at install and register `https://<your domain>/auth/callback` with your provider.
New users get the read-only `viewer` role. To let a provider group connect, map it to a role:

```bash
sudo docker exec -u rustguac "$(sudo docker ps -qf name=rustguac_trfruntipi-rustguac-1)" /opt/rustguac/bin/rustguac --config /opt/rustguac/config.toml map-group --group <group> --role operator
```

## Not included

- **Virtual desktops** need access to the Docker socket, which gives the app control of the whole server.
  This app does not mount it.
- **Web browser sessions** are not set up. By default they also use the Docker socket. rustguac can
  instead run the browser inside its own container, which needs an extra security profile.

The settings file is rewritten from the install settings at every start, so edits to `config.toml` are lost.
