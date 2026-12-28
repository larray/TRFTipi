# Zoraxy

A reverse proxy and forwarding tool that you configure in a web interface.

## First sign-in

The first visitor to the management page creates the administrator account. Do that straight after
installing, and keep the page on your local network or VPN.

## Ports

RunTipi already uses ports 80 and 443, so the proxy uses these on your server:

| Server port | Use |
|---|---|
| 8790 (app port) | Management page |
| 8780 | Web proxy, plain HTTP |
| 8782 | Web proxy, HTTPS |
| 9500-9509 | TCP and UDP forwarding |

Keep the inbound port inside Zoraxy at its default, 443. For a TCP or UDP rule, choose a listening port
from 9500 to 9509. Other ports are not published.

## Load balancing

- **Web (HTTP and HTTPS) proxy rules** can have several upstream servers.
- **TCP and UDP forwarding takes one destination only.** Zoraxy cannot load balance it.

## Links

- [Source and documentation](https://github.com/tobychui/zoraxy)
