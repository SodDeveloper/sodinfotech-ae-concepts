# Assets used in this demo

Every file in `public/` is listed here with source, license, and credit. Product photography is SOD’s own. Stock is royalty-free. 3D and HDRIs are CC0 from Poly Haven. Fonts are SIL/Open Font License or Fontshare.

No proprietary award-site code was copied. Techniques (scroll-scrubbed video, Lenis, R3F `Environment`, GSAP ScrollTrigger) are from MIT/Apache libraries named below.

---

## Brand (SOD Infotech)

| File | Source | License | Credit |
|---|---|---|---|
| `public/brand/sod-wordmark.png` | [sodinfotech.com/wp-content/uploads/2024/10/sod-logo-3.png](https://sodinfotech.com/wp-content/uploads/2024/10/sod-logo-3.png) | SOD Infotech artwork | SOD Infotech. Downloaded, black background knocked to alpha, resized. **Not redrawn.** |
| `public/brand/sod-mark.png` | [sodinfotech.com/wp-content/uploads/2025/05/LOGO-FOR-SITE.png](https://sodinfotech.com/wp-content/uploads/2025/05/LOGO-FOR-SITE.png) | SOD Infotech artwork | Same treatment as the wordmark. Brand blue ~`#00ADEF`, steel grey ~`#6B6E71`. |

---

## Video licences (checked 9 Dec 2026)

[Mixkit](https://mixkit.co/license/) publishes **two** stock-video licences. The clip page is the source of truth (`data-license` on the download control):

- **Mixkit License / `videoFree`** — free commercial use, no attribution required. Keep.
- **Mixkit Restricted License / `videoRestricted`** — not allowed for this demo or a commercial sodinfotech.ae site. Do not use.

[Pexels License](https://www.pexels.com/license/) is free commercial use, no attribution required.

Every Mixkit clip that was in `public/media` was checked against its Mixkit page. Restricted clips were replaced with Pexels or deleted. A curated library was not present under `/cursor/stores/bot`.

## Video (compressed H.264 + optional WebM, posters)

| File stem | Original | License | Credit / notes |
|---|---|---|---|
| `public/media/dubai-downtown` | [Pexels 35027116 — Stunning Aerial Night View of Dubai Skyscrapers](https://www.pexels.com/video/stunning-aerial-night-view-of-dubai-skyscrapers-35027116/) | [Pexels License](https://www.pexels.com/license/) | Magda Ehlers. Night aerial, Downtown Dubai. Replaced Mixkit 30991 (Restricted). ~5s, 720p. |
| `public/media/server-room` | [Pexels 7140928 — Close Up of a CPU](https://www.pexels.com/video/close-up-of-a-cpu-7140928/) | Pexels License | MrColo. Dark data-centre rack LEDs. Replaced Mixkit 7866 (Restricted). ~5s, 720p. |
| `public/media/office` | [Mixkit 914 — People working in an open office space](https://mixkit.co/free-stock-video/people-working-in-an-open-office-space-914/) | [Mixkit License](https://mixkit.co/license/) (`videoFree`) | People at desks. Confirmed Mixkit License, not Restricted. |
| `public/media/desert-camels` | [Mixkit 4285 — Camels walking in the desert](https://mixkit.co/free-stock-video/camels-walking-in-the-desert-4285/) | Mixkit License (`videoFree`) | GCC landscape, not a skyline plate. Confirmed Mixkit License, not Restricted. |
| `public/media/dubai-skyline` | [Pexels 5108272 — The skyline of the city of Dubai](https://www.pexels.com/video/the-skyline-of-the-city-of-dubai-5108272/) | Pexels License | Credit: AlRab M.R. Daytime Burj Khalifa. |
| `public/media/dunes` | [Pexels 8865366 — Sand dunes in Dubai](https://www.pexels.com/video/sand-dunes-in-dubai-8865366/) | Pexels License | Credit: MART PRODUCTION. Trimmed and scaled to 1280px. |

**Removed (Restricted, unused):** Mixkit 28600 — Aerial view of Dubai city traffic. Files deleted; do not re-add.

Each stem has `.mp4`, `.jpg` poster, and (where noted in code) `.webm`. All encodes are under 4 MB. Videos lazy-play via IntersectionObserver and pause off-screen. `prefers-reduced-motion: reduce` shows the poster only.

---

## Stills from SOD Infotech (first-party)

Taken from sodinfotech.com industry tiles, the Expert Medico article cover, and the clients page.

| File | Source URL | Notes |
|---|---|---|
| `public/stills/healthcare.jpg` | `/wp-content/uploads/2025/03/Healthcare.jpg` | Industry tile |
| `public/stills/education.jpg` | `/wp-content/uploads/2025/03/Education.jpg` | Industry tile used for SOD EduPlus |
| `public/stills/manufacturing.jpg` | `/wp-content/uploads/2025/03/Manufacturing.jpg` | |
| `public/stills/retail.jpg` | `/wp-content/uploads/2025/03/Retail-E-Commerce.jpg` | |
| `public/stills/banking.jpg` | `/wp-content/uploads/2025/03/Banking-Finance.jpg` | |
| `public/stills/logistics.jpg` | `/wp-content/uploads/2025/03/Logistics-Supply-Chain.jpg` | |
| `public/stills/sod-banner.jpg` | `/wp-content/uploads/2025/03/Main-Banner-01-scaled.jpg` | Homepage banner |
| `public/stills/expert-medico.jpg` | Expert Medico article cover (Nov 2026) | **Only public Expert Medico visual.** No dashboard screenshots are published. |
| `public/stills/grewal-partners.png` | `/wp-content/uploads/2026/10/grewal-partners-logo.png` | Kept on disk; **not displayed** (no client names or logos on the concepts). |
| `public/stills/sod-raqam-logo.png` | [erp.sodraqam.com/images/logo.png](https://erp.sodraqam.com/images/logo.png) | SOD Raqam product mark (black knocked to alpha) |
| `public/stills/sod-raqam-logo-white.png` | [erp.sodraqam.com/images/logo-white.png](https://erp.sodraqam.com/images/logo-white.png) | Dark-mode mark from the same login |
| `public/stills/sod-raqam-login.jpg` | Public login at erp.sodraqam.com/login | Live product face (demo banner as shown) |

**SOD Raqam (own product):** public login and logos from [erp.sodraqam.com](https://erp.sodraqam.com). The login page does not list finance/inventory/HR modules, so those are not claimed. **Raqam W.L.L.** on sodinfotech.com/clients is a different organisation and is not shown in the client strip.

**Not found on public pages (so not used as product shots):** SOD EduPlus UI, Expert Medico dashboards. EduPlus copy is from SOD directors (Anas); Raqam visuals are the live login at erp.sodraqam.com.

---

## 3D, HDRI, textures (Poly Haven, CC0)

Credit requested by Poly Haven when using their API/CDN: assets from [polyhaven.com](https://polyhaven.com).

| File | Asset | License |
|---|---|---|
| `public/hdr/empty_warehouse_01_1k.hdr` | [Empty Warehouse 01](https://polyhaven.com/a/empty_warehouse_01) | CC0 |
| `public/hdr/qwantani_noon_1k.hdr` | [Qwantani Noon](https://polyhaven.com/a/qwantani_noon) | CC0 (available for concept 2 lighting; warehouse used in the Digital Core canvas) |
| `public/textures/metal_plate_*_1k.jpg` | [Metal Plate](https://polyhaven.com/a/metal_plate) | CC0 · diff / nor_gl / rough |
| `public/textures/sand_01_*_1k.jpg` | [Sand 01](https://polyhaven.com/a/sand_01) | CC0 |
| `public/models/circuit_board/` | [Circuit Board](https://polyhaven.com/a/circuit_board) | CC0 · 1k glTF + bin + textures |
| `public/models/worn_metal_rack/` | [Worn Metal Rack](https://polyhaven.com/a/worn_metal_rack) | CC0 · 1k glTF |

---

## Typefaces

| Face | Source | License | Used on |
|---|---|---|---|
| Clash Display | [Fontshare](https://www.fontshare.com/fonts/clash-display) | Fontshare free license | Landing, Digital Core headlines |
| Satoshi | [Fontshare](https://www.fontshare.com/fonts/satoshi) | Fontshare free license | Body on landing / Digital Core |
| Switzer | [Fontshare](https://www.fontshare.com/fonts/switzer) | Fontshare free license | Fallback grotesque |
| Syne | Google Fonts | SIL OFL | `--font-syne` fallback for Clash |
| Newsreader | Google Fonts | SIL OFL | Desert Futurism |
| IBM Plex Sans Arabic | Google Fonts | SIL OFL | Arabic line on concept 2; RTL later |
| IBM Plex Mono | Google Fonts | SIL OFL | Labels, indexes |
| Instrument Serif | Google Fonts | SIL OFL | Kinetic Minimal headlines |
| Instrument Sans | Google Fonts | SIL OFL | Kinetic Minimal UI |

Files: `public/fonts/*.woff2` (Fontshare) and `next/font` (Google).

---

## Libraries (permissive)

| Package | Repo | License | What we took |
|---|---|---|---|
| `three` + `@react-three/fiber` + `@react-three/drei` | [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber), [pmndrs/drei](https://github.com/pmndrs/drei) | MIT | Canvas, `useGLTF`, `useTexture`, `Environment`, `ContactShadows` |
| `gsap` | [greensock/GSAP](https://github.com/greensock/GSAP) | Standard GSAP license (this demo uses the free web license) | ScrollTrigger pin/scrub on concept 2 |
| `lenis` | [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis) | MIT | Smooth scroll on concept 3 |

---

## Further assets and repos (when this becomes a full site)

### Footage

- Pexels: more Abu Dhabi Corniche, Dubai Marina dusk, Meydan racecourse, clinic interiors (search “Dubai office”, “Abu Dhabi skyline”). Check each clip is Pexels License (they all are) and human-shot.
- Coverr Dubai collection — confirm each clip is **human-shot**, not Coverr AI Studio.
- Pixabay video 133672 (vertical UAE dunes) for mobile stories.
- Pexels data-centre / rack LED clips for Digital Core chapter films. **Do not** pull Mixkit Dubai skyline or Mixkit datacentre clips without checking the page — many are Mixkit Restricted.

### 3D / lookdev

- Poly Haven: `power_box_01`, `metal_office_desk`, `utility_box_01` as extra ERP “modules”.
- Poly Haven HDRI `syferfontein_18d_clear` or a Dubai rooftop if one is added to the library.
- [pmndrs/react-three-next](https://github.com/pmndrs/react-three-next) — Next.js + R3F routing, loading, and preloading patterns.
- [pmndrs/ecctrl](https://github.com/pmndrs/ecctrl) only if you ever want a walkable warehouse (probably too much).
- Spline: model the SOD circuit-mark as a real mesh, export glTF; keep the 2D PNG for nav.

### Motion / WebGL technique (MIT / Codrops where noted)

- [codrops](https://github.com/codrops) — WebGL image transitions, kinetic type. Check each demo’s license (often personal/commercial with credit).
- Theatre.js — timeline-driven 3D assembly instead of scroll-mapped lerp.
- OGL or curtains.js — lighter than Three if Digital Core stays one hero object.
- Motion One — micro-interactions on Kinetic Minimal without GSAP’s weight.
- [studio-freight/lenis examples](https://github.com/darkroomengineering/lenis) + horizontal `ScrollTrigger` for a true pinned product film.

### Product UI

- Ask Anas/Ragesh for **real** SOD EduPlus / Expert Medico / SOD Raqam dashboard screenshots (staging, faces cropped, dummy data). Until then do not fake dashboards.

### Type, RTL

- IBM Plex Sans Arabic is already wired. Next: `dir="rtl"` layout, Clash Display for EN only, Arabic headlines in Plex or a display Naskh (e.g. Noto Naskh Arabic).
- Fontshare Cabinet Grotesk / General Sans as Kinetic Minimal alternates if Instrument feels too editorial.
