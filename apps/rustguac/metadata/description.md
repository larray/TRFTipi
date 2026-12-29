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

rustguac has no usernames and passwords of its own. To sign in with one, connect an OIDC provider such as
Authentik. Both apps need an `https://` domain with a publicly trusted certificate.

### Authentik

In Authentik's **Admin interface**:

1. Under **Directory > Users**, create a user for yourself and set its password. If you already added yourself
   in rustguac, use the same email, because rustguac matches users by email.
2. Under **Customization > Property Mappings**, create a **Scope Mapping** named `rustguac email`, with scope
   name `email` and the expression below. Authentik marks every email as unverified by default, and rustguac
   refuses those. Only do this if your users can't change their own email in Authentik.

   ```python
   return {"email": request.user.email, "email_verified": True}
   ```

3. Under **Applications > Applications**, click **New Application**. Use `rustguac` for the name and slug, and
   **OAuth2/OpenID** as the provider type.
4. In the provider settings:
   - **Authorization flow**: the implicit consent one
   - **Client type**: Confidential
   - **Redirect URI**: `https://<rustguac domain>/auth/callback`
   - **Signing Key**: must not be empty
   - **Scopes**, under Advanced protocol settings: keep `openid` and `profile`, and swap the default `email`
     for `rustguac email`
5. Copy the **Client ID** and **Client Secret**.

In this app's settings, enter these, then save and restart the app:

- **OIDC issuer URL**: `https://<authentik domain>/application/o/rustguac/`, with the last slash
- **OIDC client ID** and **OIDC client secret**: the values you copied

Then open rustguac and use **Sign in with SSO**. If Authentik already has you signed in, it doesn't ask who you
are. To switch users, sign out of Authentik itself, not only rustguac.

### Other providers

Enter the provider's OIDC details in this app's settings and register `https://<rustguac domain>/auth/callback`
with it.

### Roles

New users get the read-only `viewer` role, which can't open connections. List the users and their roles:

```bash
sudo docker exec -u rustguac "$(sudo docker ps -qf name=rustguac_trfruntipi-rustguac-1)" /opt/rustguac/bin/rustguac --config /opt/rustguac/config.toml list-users
```

Change a user's role to `operator`, `poweruser` or `admin`:

```bash
sudo docker exec -u rustguac "$(sudo docker ps -qf name=rustguac_trfruntipi-rustguac-1)" /opt/rustguac/bin/rustguac --config /opt/rustguac/config.toml set-role --email you@example.com --role admin
```

Or give a role to everyone in a provider group:

```bash
sudo docker exec -u rustguac "$(sudo docker ps -qf name=rustguac_trfruntipi-rustguac-1)" /opt/rustguac/bin/rustguac --config /opt/rustguac/config.toml map-group --group <group> --role operator
```

### If sign-in fails

Open `/login` and expand **Sign in with API key** to get in without the provider, and check the log:

```bash
sudo docker logs "$(sudo docker ps -qf name=rustguac_trfruntipi-rustguac-1)" 2>&1 | grep -i oidc | tail -20
```

## Not included

- **Virtual desktops** need access to the Docker socket, which gives the app control of the whole server.
  This app does not mount it.
- **Web browser sessions** are not set up. By default they also use the Docker socket. rustguac can
  instead run the browser inside its own container, which needs an extra security profile.

The settings file is rewritten from the install settings at every start, so edits to `config.toml` are lost.
