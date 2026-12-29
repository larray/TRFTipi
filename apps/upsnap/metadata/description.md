# UpSnap

A Wake-on-LAN web app with sign-in, per-user permissions and scheduled wake and shutdown.

## Create the administrator

After installing, print the one-time setup link on your Docker host:

```bash
sudo docker logs "$(sudo docker ps -qf name=upsnap_trfruntipi-upsnap-1)" 2>&1 | grep pbinstall
```

Open the last link in a browser, replacing `0.0.0.0` with your server's IP address. If the link has
expired, restart the app and run the command again.

### Forgotten password

```bash
sudo docker exec "$(sudo docker ps -qf name=upsnap_trfruntipi-upsnap-1)" /app/upsnap superuser upsert you@example.com 'temporary-password' --dir /app/pb_data
```

`sudo` records this command in the host's log, so change the password in the web interface afterwards.

## Ports

- **8385** (app port): the web interface, through a small forwarder, so RunTipi's expose options work.
- **8383**: UpSnap itself, on the host network. It is reachable at `http://<server IP>:8383`. If your host
  has a firewall, containers must be able to reach it.

## Waking machines on other VLANs

A wake packet is a broadcast to the device's subnet. Give each device its correct IP address and netmask.
A device in another VLAN only wakes if your router forwards directed broadcasts to that VLAN, or if this
server has an interface in it.

## Keep it private

An administrator can make UpSnap run commands, from a container on your host network. Keep it on your
local network or VPN, and keep the app up to date.

## Links

- [Source and documentation](https://github.com/seriousm4x/UpSnap)
