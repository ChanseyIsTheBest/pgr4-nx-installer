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
  (`release/pgr4-nx.nro.gz`, `BANJO_RENUT_RELEASE_SHADERS`). No game file stores a shader container (every file scanned).
- **The shader variants compiled for the Switch**, at a level the player picks: **97 %** (6,949 variants, the default) or
  **98 %** (15,387), about 38 or 84 MB on the SD card (1.0.1). They come from the console's own pipeline list (ten days of
  play and test races), each also as every internal resolution from 360 to 1080 lines draws it, the base's predictor and the port's
  `tools/deko3d_variant_cross.py` (each shader's recorded draws with the states it was seen with elsewhere). The levels
  are named by a test on that list: from its first three quarters, the same recipe holds 97.2 % and 98.1 % of every
  variant the whole list asks for (54 and 69 % of the ones that came later; the predictor alone 4 to 7 %). A variant that is
  missing compiles in the background while a general one draws. The cache carries the NRO's own uam tag (`bnx7`
  since 1.0.1, `lib/variants.js`) and `wasm/uam.wasm` is built from the port's uam.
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
- **LSFG frame generation's shaders** (an option; from the template, the port's own hand-off): made on the page from the player's own
  `Lossless.dll` (Lossless Scaling), into `config/lsfg/Cache/Deko3D/`. The DLL goes nowhere.
- **The movies as H.265** (an option, on by default): each Bink movie as `NAME.bik.hevc.lz4b`, its bitrate stepped
  until the mean PSNR reaches 40.5 dB (pgr3-nx-installer's ladder). The port's own set: 13 movies, 424 MB to 186 MB, one
  (`Welcome_Career.bik`) kept Bink.

What this fork changed from pgr3-nx-installer: `game.json` (PGR4's files, Title Update #2, the songs' folders, the
texts); `py/` synced to the port's own shader tools (its `deko3d_glsl_opt.py`, with `twinsel_shaders.txt` and
`glsl_pass_exclude.txt`, PGR3's exclusion list out); `wasm/renut_hlsl` rebuilt from the port's translator (PGR4's
vertex inputs POSITION5/6 and the TANGENT1 interpolator) and `wasm/uam` from its uam; the DKSH cache tag `bnx7` (the NRO's; `bnx6` until 1.0.1);
the icon (the NRO's); an NRO over 90 MB stored as gzip.

**1.0.1** (2026-12-18): `release/pgr4-nx.nro.gz` is pgr4-nx 1.0.1 (the newest base with MAKO Scaler as an upscaling choice,
the race music's volume setting working, PGO+LTO trained again; 117 MB, crash logs only). `wasm/uam` (uam patches 1-19) and
`wasm/renut_hlsl` rebuilt from it, `py/` synced, the cache tag `bnx7`, the variants predicted and crossed again from the
console's pipeline list. Tested in Node (`test/full_node.mjs --reference` with the disc, the update and the DLC: 980 shaders,
7,698 variants, the GLSL the port's but for DXC's numbering of temporaries) and `test/check_zip.py` (OK).

Tested for 1.0.0 (2026-12-14):

- **In a browser** (`serve.py --test-files --test-packages --test-out`, `test/browser.html?update=folder`, Chromium 156, 16
  threads): the disc's folder and the update, every option on, 97 %: 636 s, a 5.72 GB zip. The movies 347 MB to 145 (10 of 13;
  the other 3 stay Bink: nothing to gain with this graphics card's encoder), the sound banks 136 MB to 77 (137 of 155), the songs 611 MB to 367,
  the rest packed 4,783 MB to 4,650. `test/check_zip.py`: all 1,034 files of `game_root/` right, the update's 3 too.
- **In Node** (`test/full_node.mjs --reference --no-audio`, both levels): the shader files the manifest names.
  The disc's `.iso` with the `LIVE` package of the update (`--no-compile`): the same GLSL, the same 1,034 files.
- **The zip's files in Ryujinx** (the emulator), as they are, with the program's own defaults: the menus, a new profile and the
  first street race with its radio; no log written.
- **The LSFG step**: the 52 files equal to the port's own set, byte for byte.

The NRO is over GitHub's 100 MB a file (1.0.0: 126 MB, 1.0.1: 117 MB): `release/pgr4-nx.nro.gz` (45 MB), which the page decompresses and checks
against the NRO's own SHA-256 (`tools/make_release.py --nro-gzip-mb`).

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
