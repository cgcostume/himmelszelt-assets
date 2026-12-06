# himmelszelt-assets

A mirror of the third-party source data the [himmelszelt](https://github.com/cgcostume/himmelszelt) libraries prepare
their assets from, and a cache of what they build from it but neither check in nor ship. The asset scripts
(`pnpm assets` at the himmelszelt root, or each package's own script) fetch the built files from here and build only
what is missing, or everything with `--build`; building, they download the sources from here first and fall back to
the original source. Every file is checked against its SHA-256.

## What is here

### Stars, for [sternenheer](https://github.com/cgcostume/himmelszelt/tree/main/packages/sternenheer)

- **The Hipparcos and Tycho-2 catalogues**, as NASA's HEASARC serves them: the stars fainter than the Yale catalog
  sternenheer ships, some 109 thousand to magnitude 12 and 2.4 million more. Built by
  [`hipparcos.mjs`](https://github.com/cgcostume/himmelszelt/blob/main/packages/sternenheer/scripts/hipparcos.mjs) and
  [`tycho.mjs`](https://github.com/cgcostume/himmelszelt/blob/main/packages/sternenheer/scripts/tycho.mjs) into
  `hipparcos.bin.gz` and `tycho.bin.gz`, each also in a compact layout, the default. ESA's terms keep them out of
  the npm package, so they are mirrored here, built, for `npx @himmelszelt/sternenheer data hipparcos tycho`.
- **Tycho-2's supplement 1** (CDS I/259), the stars brighter than VT 1.9 and others Tycho-2 lacks, and **the star
  tiers** built from Tycho-2, its supplement and Hipparcos by
  [`stars.mjs`](https://github.com/cgcostume/himmelszelt/blob/main/packages/sternenheer/scripts/stars.mjs): four
  tiers that add up, `stars-1.bin.gz` complete to V 7, `stars-2.bin.gz` to 9.5, `stars-3.bin.gz` to 11.5 and
  `stars-4.bin.gz` with all the rest, with `stars.json` and `stars-LICENSE.txt`, for
  `npx @himmelszelt/sternenheer data stars`. ESA's terms, CC BY-NC 3.0 IGO.
- **The Yale Bright Star Catalogue** (CDS V/50), its `catalog.gz` and `ReadMe` exactly as the CDS serves them:
  sternenheer's fallback for who may not use ESA's data, read at load, for `npx @himmelszelt/sternenheer data yale`.
- **NASA's Deep Star Maps 2020**: the Milky Way layer at 4K and 8K, the light of the stars too faint for any catalog.
  [`milkyway.mjs`](https://github.com/cgcostume/himmelszelt/blob/main/packages/sternenheer/scripts/milkyway.mjs)
  calibrates it into the maps at 2K, 4K and 8K, the last for narrow views, and
  [`cells.mjs`](https://github.com/cgcostume/himmelszelt/blob/main/packages/sternenheer/scripts/cells.mjs) sums the
  tiers' light per cell of the sky into `milkyway-cells.bin`, by which the map hands its light to the stars drawn. The
  map shows the stars of Gaia DR2, so none of it ships in the npm package: it is here, with `milkyway.json` and
  `milkyway-LICENSE.txt`, for `npx @himmelszelt/sternenheer data milkyway`. Its
  star layer, `hiptyc_2020_4k.exr`, only makes the stars chapter's comparison of a starred backdrop, by the site's
  [`starmap.mjs`](https://github.com/cgcostume/himmelszelt/blob/main/site/scripts/starmap.mjs).

### The Moon, for [nachtgestirn](https://github.com/cgcostume/himmelszelt/tree/main/packages/nachtgestirn)

- **NASA's CGI Moon Kit**: the LROC color mosaic at 4K and 8K and LOLA's heights at 64 texels a degree.
  [`maps.mjs`](https://github.com/cgcostume/himmelszelt/blob/main/packages/nachtgestirn/scripts/maps.mjs) makes the
  color and height maps from them: the whole Moon at 8K, and from 2K up the maps of only the side seen from Earth,
  whose far side is a flat mean, a third smaller, nachtgestirn's default.
- **LOLA's surface roughness** of Rosenburg et al. 2011, the slope and Hurst exponent below what the heights resolve.
  [`roughness.mjs`](https://github.com/cgcostume/himmelszelt/blob/main/packages/nachtgestirn/scripts/roughness.mjs)
  makes the roughness maps, the seen ones at 2K and 4K built here.

## How it is kept

The files live as assets of this repository's [releases](https://github.com/cgcostume/himmelszelt-assets/releases),
one release per source and one per build, never changed once published. A new version of a source, or a rebuilt file,
is a new release. `manifest.json` lists every file with its package, kind (source or built), release tag and URL,
original URL or the command that built it, license, credit, size and SHA-256. It is the union of the himmelszelt
packages' own `assets.json`, which the scripts read.

**Nothing here is under the himmelszelt libraries' MIT license.** Every file keeps the terms of its source, listed in
[LICENSES.md](LICENSES.md) and in the release that holds it. Some of them, the ESA catalogs, allow no commercial use.

## Scripts

- `scripts/mirror.mjs [--stage <dir>] [name...]` downloads each source file of `manifest.json` from its original URL
  into a staging folder, `stage/` by default, and checks it against the manifest's size and SHA-256; a file not yet in
  the manifest it prints the entry for. Built files it copies from a himmelszelt checkout (`--from <dir>`, the
  package's data folder by default) and checks the same way.
- `scripts/release.mjs [--stage <dir>] [tag...]` prints, per release tag of the manifest, the `gh release create`
  command with the staged files and notes from `LICENSES.md`. Nothing is published unless `--publish` is given; a
  published release is never changed.
