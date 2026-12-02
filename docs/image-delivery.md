# Image delivery — 4 November 2026

24 authentic photographs and founder portraits were fetched from their exact original URLs. Every source URL was found in fresh official `https://byro.team/` HTML, preserved at `docs/evidence/byro-team-2026-11-04.html`. Project/gallery associations and founder identity remain the previously verified source-context mapping in `docs/asset-manifest.json`; no association was inferred from a filename. No synthetic/reference pictures or unverified project assets were added to production. Published source verification does not establish unrestricted licensing.

## Delivered quality and adaptive widths

- **84 WebP files, 13,958,088 bytes (13.96 MB / 13.31 MiB)** across the 24 refreshed photos. This is the complete responsive photo set, not a single-page request budget.
- Every refreshed file uses WebP quality **90**, method 6. Original frames and aspect ratios are preserved. Lanczos is used only when resizing down. No upscaling, generative modification, crops, retouching, colour grading or sharpening was applied. Original ICC profiles are retained where present; EXIF orientation is applied before sizing.
- The existing base filename is the best full frame at the native width or a maximum 2560px width. Landscape derivatives use 640/960/1440 where the original permits; auction-01 also uses 1920 with a 2560 base. Tall photos use 640/960/native, avoiding an extra large intermediate copy. Native 1048 details omit the near-identical 960 option.
- `src/media-manifest.json` is keyed by asset ID. Each refreshed entry supplies `src`, actual `width`/`height`, `originalWidth`/`originalHeight`, `srcSet`, `sizes` (default 100vw, override for actual layout), and individually hashed `variants`. HTML/render integration is separate from asset generation; browser request/currentSrc verification is required after integration.
- The portrait HERO crop (540×960, 55,862 bytes) and verified video poster (720×1280, 110,228 bytes) remain unchanged. Their existing single-source dimensions are included in the render manifest. The video is unchanged. Unverified gallery assets remain excluded and unchanged.

## Hard source limits

Most official landscape originals are **1680px wide**. Source detail cannot honestly be turned into a true 1920/2560px photograph. Source JPEG compression is inherited and cannot be restored by increasing output quality. Portrait project sources are 1680px wide and 2519–2524px tall; these now retain that genuine width rather than the old 958/960px width. Sminex detail sources are 1048×747. Founder sources are 1400×2286 and 1464×2284. Auction-01 is 2645×1741 and is the only refreshed source that supports a genuine 2560 derivative.

The 24 original downloads total **20,984,493 bytes** and are kept outside the repository in the task work area; they are not shipped to the website. The unmodified original URLs, original bytes/dimensions/SHA-256, derivative dimensions/bytes/SHA-256 and fresh source evidence are recorded in the asset manifest.

## Measured files

| Asset | Original | Best base | Base bytes | Available widths | All variant bytes |
|---|---:|---:|---:|---|---:|
| cathedral-01 | 1680×1120 | 1680×1120 | 133,598 | 640, 960, 1440, 1680 | 315,862 |
| cathedral-02 | 1680×1120 | 1680×1120 | 70,730 | 640, 960, 1440, 1680 | 178,510 |
| pushkin-03 | 1680×1117 | 1680×1117 | 85,612 | 640, 960, 1440, 1680 | 196,548 |
| cathedral-03 | 1680×2519 | 1680×2519 | 428,608 | 640, 960, 1680 | 646,812 |
| zarina-02 | 1680×1120 | 1680×1120 | 263,510 | 640, 960, 1440, 1680 | 615,364 |
| zarina-01 | 1680×2520 | 1680×2520 | 725,910 | 640, 960, 1680 | 1,098,620 |
| zarina-03 | 1680×2520 | 1680×2520 | 450,522 | 640, 960, 1680 | 721,162 |
| pushkin-01 | 1680×1117 | 1680×1117 | 243,678 | 640, 960, 1440, 1680 | 596,572 |
| pushkin-02 | 1680×1117 | 1680×1117 | 220,766 | 640, 960, 1440, 1680 | 542,326 |
| hamlet-01 | 1680×1119 | 1680×1119 | 243,106 | 640, 960, 1440, 1680 | 572,498 |
| hamlet-02 | 1680×1031 | 1680×1031 | 285,962 | 640, 960, 1440, 1680 | 686,296 |
| hamlet-03 | 1680×2524 | 1680×2524 | 746,614 | 640, 960, 1680 | 1,220,380 |
| auction-02 | 1680×2519 | 1680×2519 | 261,228 | 640, 960, 1680 | 417,074 |
| sminex-03 | 1048×747 | 1048×747 | 94,882 | 640, 1048 | 137,016 |
| sminex-02 | 1048×747 | 1048×747 | 131,762 | 640, 1048 | 177,026 |
| sminex-01 | 1680×961 | 1680×961 | 127,880 | 640, 960, 1440, 1680 | 300,984 |
| auction-03 | 1680×2519 | 1680×2519 | 383,076 | 640, 960, 1680 | 654,244 |
| auction-01 | 2645×1741 | 2560×1685 | 820,338 | 640, 960, 1440, 1920, 2560 | 1,705,254 |
| circus-02 | 1680×1120 | 1680×1120 | 241,972 | 640, 960, 1440, 1680 | 592,098 |
| winter-02 | 1680×2519 | 1680×2519 | 381,848 | 640, 960, 1680 | 659,742 |
| circus-01 | 1680×958 | 1680×958 | 114,876 | 640, 960, 1440, 1680 | 310,928 |
| winter-01 | 1680×958 | 1680×958 | 265,452 | 640, 960, 1440, 1680 | 654,730 |
| founder-oxana | 1400×2286 | 1400×2286 | 96,244 | 640, 960, 1400 | 192,788 |
| founder-ravshana | 1464×2284 | 1464×2284 | 487,340 | 640, 960, 1464 | 765,254 |

## Verification and limits

All 94 generated candidates were decoded with Pillow 12.2.0 before selection; every width/height was checked against the source and no candidate exceeded its source. The selected files were copied into `public/assets/media/`. The final installation check **passed for all 84 selected derivatives and 26 renderer entries**: hashes, byte counts, decoded dimensions, original bounds and srcSet widths match the installed files. All base image records, including unchanged assets, also match actual decoded dimensions, bytes and hashes. The native Pushkin exterior, founder portrait and 2560px auction detail outputs were visually inspected: scene, framing and visible fine detail match the verified originals. This pass does not claim all browser crops are visually approved, that all pages request the correct width, or that page LCP/CLS/INP has been measured. Those require the owner's rendered integration/QA.
