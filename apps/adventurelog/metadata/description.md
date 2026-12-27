# AdventureLog

A self-hosted travel tracker and trip planner. Log the places you have visited, plan itineraries and see them on a world map.

## First sign-in

Sign in with the admin username and password you entered at install. If the password was too weak,
AdventureLog replaces it and prints the new one once in its log:

```bash
sudo docker logs "$(sudo docker ps -qf name=adventurelog_trfruntipi-adventurelog-1)" 2>&1 | grep -A3 "Admin username"
```

The first start takes a few minutes while it downloads country data.

## Access address

AdventureLog only accepts sign-ins from the address it was set up with. With the app exposed, use its
domain name. Changing how you reach it needs a restart of the app.

## Links

- [Website](https://adventurelog.app)
- [Source](https://github.com/seanmorley15/AdventureLog)
