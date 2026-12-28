# OpenBao

An open source secrets manager, forked from HashiCorp Vault. rustguac can keep its saved connections here.

Run the commands below on your Docker host. First set a shortcut for the current terminal:

```bash
bao() { sudo docker exec -it "$(sudo docker ps -qf name=openbao_trfruntipi-openbao-1)" bao "$@"; }
```

## First start

OpenBao starts empty and **sealed**. Initialize it once:

```bash
bao operator init -key-shares=3 -key-threshold=2
```

This prints three unseal keys and a root token, **only once**. Keep them in a password manager, away
from this server. If you lose the unseal keys, the stored secrets cannot be recovered.

## Unseal after every restart

After an app restart or server reboot, run this twice, entering a different key each time:

```bash
bao operator unseal
```

Saved connections in rustguac are unavailable until you do.

## Set up for rustguac

1. Sign in with the root token:

   ```bash
   bao login
   ```

2. Create the secrets engine and a policy limited to rustguac's secrets:

   ```bash
   bao secrets enable -path=secret kv-v2
   ```

   ```bash
   sudo docker exec "$(sudo docker ps -qf name=openbao_trfruntipi-openbao-1)" sh -c 'printf "%s\n" "path \"secret/data/rustguac/*\" { capabilities = [\"create\",\"read\",\"update\",\"delete\"] }" "path \"secret/metadata/rustguac/*\" { capabilities = [\"list\",\"read\",\"delete\"] }" > /tmp/rustguac.hcl'
   ```

   ```bash
   bao policy write rustguac /tmp/rustguac.hcl
   ```

3. Create a login for rustguac and read its two IDs:

   ```bash
   bao auth enable approle
   ```

   ```bash
   bao write auth/approle/role/rustguac token_policies=rustguac token_ttl=1h token_max_ttl=4h secret_id_ttl=0
   ```

   ```bash
   bao read auth/approle/role/rustguac/role-id
   ```

   ```bash
   bao write -f auth/approle/role/rustguac/secret-id
   ```

4. In rustguac's app settings, enter:
   - **Vault or OpenBao address:** `http://openbao:8200`
   - **Role ID** and **secret ID** from step 3

   If rustguac cannot reach that address, use `http://openbao_trfruntipi-openbao-1:8200`.

5. Remove the saved root token from the container:

   ```bash
   sudo docker exec "$(sudo docker ps -qf name=openbao_trfruntipi-openbao-1)" sh -c 'rm -f "$HOME/.vault-token" /tmp/rustguac.hcl'
   ```

## Reaching it

Expose the app with a domain and turn **Open port** off, so that Traefik provides HTTPS.

## Backups

The data is encrypted on disk. A backup is only usable with the unseal keys.
