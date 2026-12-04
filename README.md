<p align=center><img src="icon.png" width=160 alt=""></p>

# pgr4-nx-installer: Project Gotham Racing 4

The web installer for pgr4-nx (Project Gotham Racing 4 on the Nintendo Switch, from the ultimate base), made from
pgr3-nx-installer (Project Gotham Racing 3's, the same studio's previous game), itself from
[renut_nx_ultimate_installer](https://github.com/ChanseyIsTheBest/renut_nx_ultimate_installer).

The player gives the page their Xbox 360 disc of the game (an `.iso` or the extracted folder), Title Update #2 (its
`LIVE` package `TU_16L61VP_...` or the folder: the port runs the update's code, so it is required) and, optionally,
the DLC packs. In the browser, with nothing uploaded, the page writes `switch/pgr4-nx/` with:

- **1,004 shaders**: 980 in `default.xex` (the update's patch applied), and 24 that the game makes at run time (PGR4's
  menus and races, and Geometry Wars: Waves, which builds all of its own), built into the release NRO
  (`release/pgr4-nx.nro`, `BANJO_RENUT_RELEASE_SHADERS`). No game file stores a shader container (every file scanned).
- **The shader variants compiled for the Switch**: 2,184 from the port's Ryujinx pipeline lists (the menus and the
  first street race; 2,932 compiled with the generic ones), about 15 MB on the SD card. The cache carries the NRO's own
  uam tag (`bnx6`, `lib/variants.js`) and `wasm/uam.wasm` is built from the port's uam.
- **The game's files** as they are or LZ4-packed, the update's `default.xexp` beside `default.xex` and its other files
  (`gw.xexp`, `Pgr4TitleUpdate.bin`) in `update/`, which the port mounts as `UPDATE:`; the DLC packages in `dlc/` (read
  in place), and the folder index.
- **The music as Opus** (an option, on by default): the radio's 115 WMA songs (`Game/Audio/Music0`, `Music1`) as Ogg
  Opus at 96 kbit/s, `NAME.wma.opus` in place of the originals (pgr3-nx-installer's `lib/music.js`). The port's own set:
  640 MB to 377 MB.
- **The sound banks as Opus** (with the music's option): each of the 155 `.baf` banks (`Game/Audio`, `gw/`) as
  `NAME.baf.xmop`, its XMA sounds' frames as Opus at 128 / 64 kbit/s (`lib/baf.js`: Bizarre Creations' bank format,
  blur-nx-installer's reader for a bank that is a whole file; `lib/xmop.js`), which the port's XMA emulation plays
  from the Opus. The port's own set (`test/xmop_node.mjs`): 136 banks as `.xmop`, 19 kept (18 with no XMA sound the
  port plays from Opus, 1 not smaller), 175.7 MB to 123.0 MB; `test/xmop_check.mjs` OK on all 136.
- **The movies as H.265** (an option, on by default): each Bink movie as `NAME.bik.hevc.lz4b`, its bitrate stepped
  until the mean PSNR reaches 40.5 dB (pgr3-nx-installer's ladder). The port's own set: 13 movies, 424 MB to 186 MB, one
  (`Welcome_Career.bik`) kept Bink.

What this fork changed from pgr3-nx-installer: `game.json` (PGR4's files, Title Update #2, the songs' folders, the
texts); `py/` synced to the port's own shader tools (its `deko3d_glsl_opt.py`, with `twinsel_shaders.txt` and
`glsl_pass_exclude.txt`, PGR3's exclusion list out); `wasm/renut_hlsl` rebuilt from the port's translator (PGR4's
vertex inputs POSITION5/6 and the TANGENT1 interpolator) and `wasm/uam` from its uam; the DKSH cache tag `bnx6` (the NRO's);
the icon (the NRO's, no cover art).

Tested with `test/full_node.mjs` on the disc and the update (`--reference --no-audio --no-movies`: 980 shaders made,
2,932 variants compiled in 120 s on 15 threads, a 6.1 GB zip; the GLSL the native chain's for 768 shaders, the rest
differing by DXC's version) and `test/check_zip.py` (every file right, every CRC right, the shader files the reference
build's). Not yet: the page itself in a browser, the movies' and the songs' re-encodes in the page (the port's own
re-encodes play in Ryujinx).

**1.0.0** (not released): `release/pgr4-nx.nro` is pgr4-nx built with `BANJO_RENUT_RELEASE_SHADERS` (no PGO: the
user's word comes first), the 3D image at 720 lines handheld and docked.

The previous fork's notes (pgr3-nx-installer), kept for the history:

pgr3-nx-installer: what it changed from the template (50ee2bc): XDK 2.0.2099's version 0x0E shader containers, the `xex_image`
record coding and `tools/xex_records_node.mjs`, the records file's `nro_shaders`, every title update file left out of
the game's file list, the port's shader round exclusions beside its passes, `wasm/uam` and `wasm/renut_hlsl` rebuilt
from the port (its uam passes), and `game.json`; then (2026-12-03) the movies' and the music's re-encodes above, with
`test/music_node.mjs`, `test/pgr3_media_browser.html` and `test/pgr3_media_check.py` (each against the port's own
re-encodes).

Tested with `test/full_node.mjs` on the disc and the update (309 shaders made in 45 s, 3,060 variants compiled in 78 s on
15 threads, a 6.3 GB zip; the GLSL matches the port's but for DXC's version) and `test/check_release.py` on the commit.

**1.0.0** (2026-12-03, by ChanseyIsTheBest): `release/pgr3-nx.nro` is pgr3-nx 1.0.0 (PGO+LTO trained on all five
cities, the 3D image at 720 lines, docked with 4x MSAA and SMAA). The page's icon is the game's cover art.

Making a release, testing locally and how the page works: see
[renut_nx_ultimate_installer](https://github.com/ChanseyIsTheBest/renut_nx_ultimate_installer)'s README.

## License

GPL-3.0 ([LICENSE](LICENSE)); the libraries and tools it carries are listed in [NOTICES.md](NOTICES.md). Project Gotham
Racing is a trademark of Microsoft. Not affiliated with or endorsed by Bizarre Creations, Microsoft or Nintendo. You
must provide your own legally obtained copy of the game.
