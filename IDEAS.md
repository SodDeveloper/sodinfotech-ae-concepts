# SOD Infotech UAE — three homepage concepts

These are fully built directions for **sodinfotech.ae**, not wireframes. Copy and numbers come from [sodinfotech.com](https://sodinfotech.com), [erp.sodraqam.com](https://erp.sodraqam.com), and SOD directors. **Raqam W.L.L. is omitted** so it is not confused with **SOD Raqam**. The three SOD products are **SOD Raqam**, **Expert Medico**, and **SOD EduPlus**. Anas chose **Desert Futurism**; `/concept-2b` and `/concept-2c` are further takes in that family. Ragesh: do not feature Meydan Free Zone; do not call any firm a sister company; proof is sectors served plus “Client references available on request.”

---

## Shared rules (all three)

- Real SOD wordmark (not redrawn). Brand blue `#00ADEF`.
- UAE/GCC voice: FTA, DLD, bilingual ledgers. SOD operates across the UAE, Qatar, India and the wider GCC, together with its partners.
- No “Empower / Unlock / Seamless / Cutting-edge”. No purple blobs, no three glass cards, no rocket icons.
- `prefers-reduced-motion`: posters instead of video, no Lenis, no GSAP, static 3D fallback.
- Scale path for a full site: Services, Products, Industries, Case studies, About, Contact, `ar` RTL.

---

## 01 — Digital Core (`/concept-1`)

### Stack

Next.js App Router, Tailwind 4, React Three Fiber, drei, Three.js. Poly Haven warehouse HDRI, metal-plate PBR, **circuit board** and **worn metal rack** glTFs. Clash Display + Satoshi + IBM Plex Mono.

### What makes it unique

A warehouse-lit **assembly**, not a glowing orb. ERP is shown as physical blocks that lerp from scatter to a lattice as you scroll; a real circuit board sits in the core. Services are a numbered index over server-room film, not a card grid. The page feels like a plant tour, not a SaaS template.

### Reference repos / techniques

- [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber) + [drei](https://github.com/pmndrs/drei) (`Environment`, `useGLTF`, `ContactShadows`)
- [pmndrs/react-three-next](https://github.com/pmndrs/react-three-next) — how to route and preload scenes in Next (we used `next/dynamic` + `ssr: false`)
- Avoided MeshTransmissionMaterial + bloom (the generic R3F look)

### Scale to a full site

Keep the lattice as a persistent mascot. Product pages (SOD Raqam, Expert Medico, SOD EduPlus) each get a closer 3D “module”. Case studies swap the lattice for that client’s industry still. Arabic RTL: keep the 3D on the visual side, flip the index column.

### SEO / performance

- Dynamic import the canvas; DPR cap `[1, 1.5]`.
- HDRI is 1k (~1.6 MB); glTFs are 1k.
- Metadata already on the route. Add JSON-LD LocalBusiness (Meydan + Doha + Kochi) when the domain is live.
- LCP is type on the left, not the canvas; video in later sections is `preload="metadata"`.

### Build plan in Cursor

1. Replace Math.random assembly with Theatre.js so Anas can art-direct timing.
2. Bake a still of the assembled lattice for OG images and reduced-motion.
3. Add click-to-isolate modules (Finance, Inventory, HR) that open the matching service page.
4. Only then consider Spline if they want an editable scene without touching R3F.

---

## 02 — Desert Futurism (`/concept-2`)

### Stack

GSAP ScrollTrigger, real Dubai/dune/camel loops (Pexels skyline + dunes; Mixkit camels under Mixkit License / `videoFree` — not Restricted), canvas data-lines overlay, Newsreader + IBM Plex Sans Arabic. Warm copper `#c47b3a` on `#140e09`. Poly Haven sand textures available for a later shader pass.

### What makes it unique

A **film**, not a landing page. Dunes hold, then the Burj wipes in on scrub. Arabic sits in the hero without being decoration-only. Sectors are a horizontal filmstrip of SOD’s own photos. Client names and logos stay off the page.

### Reference repos / techniques

- GSAP ScrollTrigger showcase (scrubbed opacity, pinned hero)
- Codrops scroll-based typography (credit if you lift a specific demo)
- Lenis is **not** on this concept on purpose — GSAP owns the scroll story
- Data-line overlay is a small canvas, not a full GLSL dune (the dune is real footage)

### Scale to a full site

Each industry page opens on a different Gulf clip (Marina, Corniche, industrial Ajman, West Bay). Case studies pin a two-shot: landscape + the SOD still. RTL version should feel native: Newsreader for EN captions, Plex Arabic for headlines.

### SEO / performance

- Two stacked videos in the pin; only one is visually dominant. Keep encodes ~1 MB.
- `scrub: true` is GPU-cheap (opacity). Do not scrub `currentTime` on the video.
- Open Graph: downtown poster, not a screenshot of copper type on black.

### Build plan in Cursor

1. Replace the canvas lines with a fragment shader sampled over the video (OGL or R3F `shaderMaterial`) using `sand_01` normals.
2. Add a third scrub layer: another **Pexels** Dubai traffic/skyline clip at the “FTA / DLD” beat. Mixkit 28600 is Restricted — do not use it.
3. Record Anas/Ragesh VO? Only if they want it; otherwise keep silence.
4. Theatre.js if the film needs frame-accurate captions.

---

## 03 — Kinetic Minimal (`/concept-3`)

### Stack

Lenis, CSS kinetic type, sticky horizontal product rail, magnetic mailto. Instrument Serif + Instrument Sans. Paper `#f4f1ea`. SOD Raqam login, Expert Medico cover, SOD EduPlus education still. No 3D.

### What makes it unique

It looks like a **studio monograph**, not Apple-lite grey. Three words — Raqam. Medico. EduPlus. — carry the whole hero. Products pin and slide; they are not a slider widget. Magnetic email is the type itself, not a pill.

### Reference repos / techniques

- [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis)
- Codrops kinetic typography / clip-path reveals (implement, don’t paste)
- Horizontal pin pattern (GSAP or scroll-linked `translate3d`; we used the latter so Lenis stays the only scroller)

### Scale to a full site

Product pages keep the paper. Case studies are long-form like SOD’s Expert Medico article. About is a typeset colophon (Kochi / Meydan / Doha, Ragesh byline as on the article). RTL: Instrument Serif does not cover Arabic — switch headlines to a Naskh, keep the rail.

### SEO / performance

- Lightest of the three. Watch font count (Instrument + Plex already in the root layout; consider route-level fonts later).
- Product rail is CSS transform; no extra library.
- LCP: the serif H1. Preload Clash is unused here — split fonts per layout in the next pass.

### Build plan in Cursor

1. Split `next/font` so this route does not download Clash Display.
2. When real dashboards exist, drop them into the rail with a caption “staging, dummy patients”.
3. Micro-interactions: underline draw on service rows, image clip on hover.
4. Optional Motion One for the marquee if CSS animation fights Lenis.

---

## Full-site IA (any concept)

| Route | Content source |
|---|---|
| `/` | Chosen concept homepage |
| `/services` | `lib/content.ts` services + 3PRO overlap |
| `/products/raqam` | erp.sodraqam.com (v1.0.0 cloud ERP; Raqam Go in design) |
| `/products/expert-medico` | the Nov 2026 article |
| `/products/eduplus` | SOD EduPlus (Odoo school ERP; kindergarten edition in progress) |
| `/services/odoo` | sodinfotech.com/odoo-erp-dubai — partner practice, not a SOD-branded product |
| `/industries/*` | Dubai Odoo industry list |
| `/work` | sectors served + “Client references available on request.” |
| `/about` | about + mission/vision + 3PRO |
| `/contact` | three offices + `info@sodinfotech.com` |
| `/ar` | IBM Plex Sans Arabic, `dir=rtl` |

Do not add outsourcing partners that are not on those sites.

---

## Suggested Cursor sequence after this demo

1. Pick a concept with Anas and Ragesh (or mix: Digital Core hero + Kinetic product rail).
2. Collect real product screenshots and 2–3 UAE case studies they are willing to name.
3. Add `/ar` skeleton.
4. Replace Mixkit office (and remaining stock) with footage shot in Meydan or Doha if they can. Server-room film is already Pexels.
5. Publish sodinfotech.ae on the chosen direction; keep the other two as `/studio/concepts` internally.
