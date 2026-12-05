# EIDORA sharing image

`eidora-preview.png` is the 1200 × 630 PNG used by the homepage's Open Graph
and X large-image card metadata. It reuses the existing wordmark, instrument
illustration, locally hosted Outfit font, and website palette.

Edit `eidora-preview.html` to revise the composition. Regenerate the PNG from
the repository root with Chrome (macOS example):

```sh
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless --disable-gpu --hide-scrollbars \
  --user-data-dir="$(mktemp -d)" \
  --window-size=1200,630 --force-device-scale-factor=1 \
  --virtual-time-budget=3000 \
  --screenshot="$PWD/assets/social/eidora-preview.png" \
  "file://$PWD/assets/social/eidora-preview.html"
```

Inspect the resulting image before publishing. The normal site build copies
the PNG into `_site/assets/social/`; no image rendering is required in CI.
The HTML composition is marked `noindex`.

After deployment, social services may retain cached previews. Use LinkedIn's
Post Inspector to refresh its preview. If replacing the image in a future
release, a new image filename can help services refresh cached artwork.
