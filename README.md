# himmelszelt-assets

A mirror of the third-party source data the [himmelszelt](https://github.com/cgcostume/himmelszelt) libraries prepare
their shipped assets from: star catalogs, the Milky Way map, the Moon's color, height and roughness maps. The asset
scripts of the libraries (`pnpm assets` at the himmelszelt root, or each package's own script) download from here
first and fall back to the original source, and check every file against its SHA-256.

The files live as assets of this repository's [releases](https://github.com/cgcostume/himmelszelt-assets/releases),
one release per source, never changed once published. A new version of a source is a new release. `manifest.json`
lists every file with its original URL, release URL, size, checksum, license and credit.

**Nothing here is under the himmelszelt libraries' MIT license.** Every file keeps the terms of its source, listed in
[LICENSES.md](LICENSES.md) and in the release that holds it. Some of them, the ESA catalogs, allow no commercial use.
