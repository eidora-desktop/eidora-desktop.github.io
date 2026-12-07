# EIDORA website

EIDORA is open-source desktop research software for the exploratory visual analysis
of collection data and their vector representations. Researchers can import or compute vector
embeddings, interactively explore their projections, and prepare figures in a
local research environment.

This repository contains the EIDORA website, including its landing page,
download listings, and release history.

- [Website](https://www.eidora.org/)
- [Downloads and system requirements](https://www.eidora.org/#downloads)
- [Release history](https://www.eidora.org/releases/)
- [EIDORA application source code](https://github.com/eidora-desktop/EIDORA)

## Distribution status

EIDORA 0.3.1 is available for macOS Apple Silicon, Intel Mac and Linux x64.
Windows remains at 0.3.0 through Microsoft Store until the 0.3.1 Store update
is confirmed available. The update feed recommends each platform's available version.

Previous application releases are unpublished GitHub drafts. Their assets and
version tags are preserved; only maintainers can access the draft installers.
The separate starter datasets are not application releases. Removing website
Store links does not unpublish the Microsoft Store listing.

Follow [Publishing a new release](RELEASES.md#publishing-a-new-release-on-the-website)
for future versions. Do not restore pre-launch versions to the catalog.

## About this repository

The website uses HTML and CSS, with a Python standard-library build that generates
download and release pages from [the update catalog](updates.json).
[Release information](RELEASES.md) describes the available download formats and
catalog fields. The [brand reference](assets/brand/eidora_colors.md) lists the
website's colors and artwork.
