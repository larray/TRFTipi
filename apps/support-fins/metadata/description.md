# Support Fins

Adds thin snap-off supports to 3D print models, so a part prints with your slicer's own supports
turned off. Load an STL, 3MF, STEP or OBJ, rotate it, and export it as 3MF or STL with the supports
built in.

## First use

There is nothing to set up. Open the app, then import a model or choose **Try a sample model**.
Export as **3MF** for Bambu Studio, OrcaSlicer or PrusaSlicer, and turn supports off in the slicer.

## Use HTTPS for "3MF (Keep project)"

Expose the app with a domain if you want to add fins to an existing Bambu Studio or OrcaSlicer
project. Over a plain `http://<server IP>:8731` address, browsers block a feature that export needs,
and it stops with `crypto.randomUUID is not a function`. The normal 3MF and STL exports work either
way.

## Sign-in and passwords

The app has no accounts, so there is no password to reset. Anyone who can open the page can use it,
but there is nothing of yours on the server to see: models are processed in each visitor's browser
and are not uploaded. To require a sign-in, put it behind a proxy login such as Authentik.

## Backup and recovery

The server stores nothing, so there is nothing to back up. Your settings are kept in your browser, and
exported files go to your downloads. If the page stops loading, restart the app in RunTipi, or check
its log:

```bash
sudo docker logs --tail 50 "$(sudo docker ps -aqf name=support-fins_trfruntipi-support-fins-1)"
```

## What it contacts

- GitHub, from your browser, when you open the **Plugins** menu, to show plugin versions.

Links to GitHub, Orca Cloud and Ko-fi open only when you click them. The
**Something didn't get supported?** link opens a public GitHub issue with your settings filled in, but
not your model.

## Links

- [Source](https://github.com/gittrahan/support-fins)
- [Public version](https://printfins.com)
