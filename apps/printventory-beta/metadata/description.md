# Printventory Beta

Beta releases of Printventory, installed beside the stable app. It has its own library and settings, so
nothing you do in this app's database reaches the stable app. Expect bugs, and don't keep the only copy of
anything here.

## First start

Open the app on port **8396** and accept the terms. The library starts empty.

If your stable app has extra folders mounted in RunTipi's user config, add the same mounts here, under the
service name `printventory-beta`. Mount model folders read-only (`:ro`) while testing. The beta can move,
rename and delete model files, and both apps would be looking at the same ones.

## Test with a copy of your library

This replaces the beta's library with a copy of the stable one. Both apps must be running when you start.
It stops them for the copy, then starts them again. The stable library is only read.

```bash
data_dir() { sudo docker inspect -f '{{range .Mounts}}{{if eq .Destination "/root/.config/printventory"}}{{.Source}}{{end}}{{end}}' "$1"; }
stable=$(sudo docker ps -qf 'name=^printventory_')
beta=$(sudo docker ps -qf 'name=^printventory-beta_')
if [ -n "$stable" ] && [ -n "$beta" ]; then
  from=$(data_dir "$stable"); to=$(data_dir "$beta")
  sudo docker stop "$stable" "$beta"
  sudo rm -rf "${to:?}/data" && sudo cp -a "${from:?}/data" "$to/data"
  sudo docker start "$stable" "$beta"
else
  echo "Start both apps first"
fi
```

The beta upgrades the copied database when it starts. Never copy it back to the stable app.

## Report a problem

Save the log and attach it to an issue at <https://github.com/TechJeeper/Printventory/issues>. Read it
first, because it can include file names from your library.

```bash
sudo docker logs "$(sudo docker ps -aqf 'name=^printventory-beta_')" > printventory-beta.log 2>&1
```

## Privacy and access

- Printventory has **no sign-in**, so there is no password to reset. Anyone who can open it can change the
  library. Keep it on your local network or VPN, or put a sign-in proxy in front of it.
- **Usage reporting is on by default.** Turn off **Enable Usage Reporting** under **Help > About**. A copied
  library brings its own setting. The app also asks printventory.com whether there is a newer version.
