# Licenses of the mirrored data

Each file in this repository's releases keeps the terms of its source. This repository adds no terms of its own, and
redistributes only what those terms allow, unchanged, with the credit they ask for.

## The Hipparcos and Tycho Catalogues, and Tycho-2

Files: `heasarc_hipparcos.tdat.gz`, `heasarc_tycho2.tdat.gz`, as NASA HEASARC distributes them; `suppl_1.dat.gz`, Tycho-2's
supplement 1, and its catalogue's `ReadMe` (as `ReadMe-I-259`), as the CDS distributes them (I/259, from its mirror at
the Harvard-Smithsonian CfA), unaltered. The ReadMe itself ends "License: CC-BY-NC-3.0 IGO".

The Hipparcos and Tycho Catalogues (ESA 1997, ESA SP-1200) and the Tycho-2 Catalogue (Høg et al. 2000, A&A 355, L27).
ESA distributes them under [CC BY-NC 3.0 IGO](https://creativecommons.org/licenses/by-nc/3.0/igo/), as its
[catalogue page](https://www.cosmos.esa.int/web/hipparcos/catalogues) states: no commercial use.

Credit: ESA. For Tycho-2 also Høg, E. et al. 2000, A&A 355, L27.

## The Yale Bright Star Catalogue, 5th revised edition

Files: `catalog.gz` and `ReadMe` of CDS V/50 (from its mirror at the Harvard-Smithsonian CfA), unaltered, in releases
named `cds-yale-bsc5-<date>`.

Hoffleit, D., Warren Jr., W. H. (1991), The Bright Star Catalogue, 5th revised ed. (preliminary version), Yale
University Observatory; Astronomical Data Center, NSSDC/ADC. The files are mirrored here exactly as the CDS
serves them, with credit, and nothing derived from them is published here: that is what the ADC's terms ask in their
strictest reading. Who holds the copyright is unclear: the ADC's own policy called its data public domain unless the
ReadMe says otherwise, and this ReadMe says nothing; NASA's HEASARC writes that Yale University Observatory or the
authors may still hold it, and serves it for scientific research; Debian, from an email of the ADC, distributes the
files only unaltered, with credit to the ADC and the authors.

Credit: Hoffleit & Warren (1991), The Bright Star Catalogue, 5th revised ed., Yale University Observatory; the
Astronomical Data Center; CDS V/50.

## Deep Star Maps 2020

Files: `milkyway_2020_4k.exr`, `milkyway_2020_8k.exr`, `hiptyc_2020_4k.exr`.

NASA's Scientific Visualization Studio, [SVS 4851](https://svs.gsfc.nasa.gov/4851). Public domain, under NASA's media
usage guidelines.

Credit: NASA/Goddard Space Flight Center Scientific Visualization Studio.

## CGI Moon Kit

Files: `lroc_color_16bit_srgb_4k.tif`, `lroc_color_16bit_srgb_8k.tif`, `ldem_64_uint.tif`.

NASA's Scientific Visualization Studio, [SVS 4720](https://svs.gsfc.nasa.gov/4720), from the Lunar Reconnaissance
Orbiter's LROC WAC color mosaic and LOLA elevation map. Public domain, under NASA's media usage guidelines.

Credit: NASA's Scientific Visualization Studio.

## LOLA surface roughness

Files: `MAS_57M_16.IMG`, `HE_8.IMG`.

The LRO LOLA RDR fractal maps of Rosenburg et al. 2011, from the NASA PDS Geosciences Node. Public domain.

Credit: Rosenburg, M. A. et al. 2011, JGR 116, E02001; NASA PDS Geosciences Node.

## Built: the star files from ESA's catalogues

Files: `hipparcos.bin.gz`, `hipparcos-compact.bin.gz`, `tycho.bin.gz`, `tycho-compact.bin.gz`, in releases named
`sternenheer-esa-catalogs-<date>`.

Made by @himmelszelt/sternenheer's `pnpm data:hipparcos` and `pnpm data:tycho` from the Hipparcos and Tycho-2 Catalogues above:
the stars the package draws, reduced and packed. An adaptation of ESA's catalogues, under the same
[CC BY-NC 3.0 IGO](https://creativecommons.org/licenses/by-nc/3.0/igo/): no commercial use.

Credit: ESA. For Tycho-2 also Høg, E. et al. 2000, A&A 355, L27.

## Built: the star tiers

Files: `stars-1.bin.gz`, `stars-2.bin.gz`, `stars-3.bin.gz`, `stars-4.bin.gz`, `stars.json`, `stars-LICENSE.txt`, in
releases named `sternenheer-stars-<date>`.

Made by @himmelszelt/sternenheer's `pnpm data:stars` (`scripts/stars.mjs`, MIT) from the unaltered Tycho-2 Catalogue,
its supplement 1 and the Hipparcos Catalogue above: all their stars in four tiers that add up, complete to V 7, 9.5
and 11.5, and the rest. An adaptation of ESA's catalogues, under the same
[CC BY-NC 3.0 IGO](https://creativecommons.org/licenses/by-nc/3.0/igo/): no commercial use without ESA's leave
(data.licences@esa.int). `stars-LICENSE.txt` in the release, and `notices/sternenheer-stars-LICENSE.txt` here, list the
changes: a selection of columns; Johnson V and B-V from Tycho's BT and VT by V = VT - 0.090 (BT - VT) and
B-V = 0.850 (BT - VT) (ESA SP-1200, vol. 1, sect. 1.3), or Hipparcos' where its number is unique to the entry or Tycho
lacks a band; places moved to epoch J2000.0; rounding to 0.8 arcseconds, a sixteenth of a magnitude, a hundredth in
B-V; sorted into cells of the sky. The himmelszelt project made the changes; ESA endorses none of it.

Credit: ESA. Also Høg, E. et al. 2000, A&A 355, L27.

## Built: the Milky Way and the starred map

Files: `milkyway-2k.webp`, `milkyway-4k.webp`, `milkyway.json`, `milkyway-cells.bin`, `milkyway-LICENSE.txt` (releases
`sternenheer-milkyway-<date>`), `milkyway-8k.webp` (releases `sternenheer-milkyway-8k-<date>`), `starmap-cygnus.webp`
(releases `sternwarte-starmap-<date>`).

Made by @himmelszelt/sternenheer's `pnpm data:milkyway` and `pnpm data:cells` and the himmelszelt site's
`pnpm data:starmap` from the Deep Star Maps 2020 above. NASA's page states no license and links its media usage
guidelines, free to use with the credit asked. The maps are pictures of stars, though: the Milky Way layer holds the
light of Gaia DR2's stars, the starred map those of Hipparcos, Tycho-2 and Gaia DR2, which ESA licenses under
[CC BY-NC 3.0 IGO](https://creativecommons.org/licenses/by-nc/3.0/igo/). `milkyway-cells.bin` also holds sums of the
star tiers' light, an adaptation of ESA's catalogues under that license: no commercial use without ESA's leave.
`milkyway-LICENSE.txt` in the release, and `notices/sternenheer-milkyway-LICENSE.txt` here, list the changes.

Credit: NASA/Goddard Space Flight Center Scientific Visualization Studio. Gaia DR2: ESA/Gaia/DPAC. For the cells and
the starred map also ESA; Høg, E. et al. 2000, A&A 355, L27.

## Built: the Moon

Files: `moon-color-8k.webp`, `moon-height-8k.webp`, `moon-{color,height}-seen-{2k,4k,8k}.webp`,
`moon-roughness-seen-{2k,4k}.webp`, in releases named `nachtgestirn-maps-<date>`.

Made by @himmelszelt/nachtgestirn's `pnpm data:maps` and `pnpm data:roughness` from the CGI Moon Kit and the LOLA
roughness maps above. Public domain, as their sources.

Credit: NASA's Scientific Visualization Studio for the Moon's color and heights; Rosenburg, M. A. et al. 2011, JGR 116,
E02001; NASA PDS Geosciences Node for its roughness.

## Not mirrored yet

The CGI Moon Kit's 16K color map (`lroc_color_16bit_srgb_16k.tif`, 954 MB), which no script reads now. The
d3-celestial constellation lines (BSD 3-Clause), which the himmelszelt repository holds as CSV and no script downloads.
The photographs the site's stars figure fits, each under its own Creative Commons license or in the public domain, as
the site's `LICENSE.md` lists them; sections follow as their files are uploaded.
