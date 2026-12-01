# Weft — Website Architecture, Custom Bottom/Footer & 10 Impressive Features

This blueprint defines the full web experience we will build in `D:\Weft\website\` once your Google Flow AI assets are ready in `D:\Weft\images\` and `D:\Weft\videos\`.

---

## Page Flow & Visual Language

- **Palette**: Deep studio obsidian (`#0A0A0C`), elevated basalt panels (`#111114`), hairline thread borders (`rgba(255,255,255,0.08)`), warm bone typography (`#F2EFE9`), and a **live reactive accent** driven by the active yarn (Oxblood `#7A1F2B`, Indigo `#1E325C`, Forest `#1D4232`, Graphite `#5C6066`, Bone `#D8D1C4`).
- **Typography**: Refined editorial serif display (`Cormorant Garamond` / `Instrument Serif`) paired with crisp technical monospace (`JetBrains Mono` / `IBM Plex Mono`) for loom specs, GSM weights, and serial numbers.

### Above the Fold (Faithful Weft Hero Stage)
- Minimal floating header (brand mark, active yarn indicator, sound toggle, compare trigger, garment bag button).
- **Center-Left 3:4 Feathered Film Stage** (max-height `640px`, radial/edge mask melting seamlessly into `#0A0A0C`), playing the self-weaving running orbit video at `1.4x` and locking invisibly onto the final frame.
- **Right Product Column**: Garment title (*No. 01 — Self-Woven Tartan Hoodie*), price (`$380`), 5 tactile yarn swatches with an interactive **woven progress thread** underneath, size selector (`S / M / L / XL` + Smart Fit Visualizer trigger), primary **Add to Bag** CTA, and subtle quick-controls (`Re-Weave`, `0.4x Slow-Mo`, `Macro Loupe`).

---

## Custom Bottom Half & Bespoke Footer (Designed From Scratch)

1. **Section 2 — Anatomy of the Weave (Interactive Editorial Split)**
   - Uses `images/atelier/01-macro-tartan-weave.jpg` and `videos/atelier/01-macro-weave-drift.mp4`.
   - Interactive hotspot callouts on the macro fabric: **620 GSM Heavyweight Wool**, **Plain-Weave Tonal Tartan**, **Double-Linked Drop Shoulder**, and **Zero-Waste Seamless Knit**.
   - Live technical spec ledger (Yarn Count, Twist Angle, Loom Gauge, Origin Mill).

2. **Section 3 — Five Yarns Archive & Provenance Strip**
   - Uses `images/atelier/02-raw-yarn-spools.jpg`, `videos/atelier/02-yarn-tension-loop.mp4`, and all 5 hoodie stills.
   - Editorial 5-column tactile cards showing each colorway's dye recipe, loom lot number, remaining pieces in the current run, and a one-click **"Weave This Yarn ↑"** action that scrolls smoothly back to the hero stage and triggers that colorway's weave film.

3. **Section 4 — Craftsmanship & Care Dossier**
   - Uses `images/atelier/03-hem-stitch-detail.jpg`.
   - Interactive accordion / tabs covering **Material Provenance**, **Garment Care & Brushing**, **Numbered Batch Guarantee**, and **Shipping & Returns**.

4. **Section 5 — Bespoke Atelier Footer**
   - **Live Woven Warp-Thread Divider**: Subtle HTML5 Canvas horizontal thread weave that ripples gently with cursor movement and tints to the currently selected yarn.
   - **Next Loom Run Waitlist**: Minimal inline email input with instant confirmation & generated reservation ticket number.
   - **4-Column Editorial Grid**: Atelier info & studio coordinates, Navigation & Policies, Interactive Controls (Reduced Motion toggle, Soundscape toggle, Loom Telemetry HUD toggle), and a clean **Keyboard Shortcuts Legend** (`←/→` Switch Yarn, `Space` Re-Weave, `L` Macro Loupe, `C` Compare).
   - **Oversized Kinetic `WEFT` Wordmark**: Full-width subtle architectural typography anchoring the bottom of the page.

---

## 10 Impressive Interactive Features

1. **5-Card Weaving Curtain Preloader** — Preloads the first colorway film behind a dark curtain showing 5 miniature hoodie cards weaving in strip-by-strip and lighting up with real byte-buffer progress.
2. **Interactive Weave Scrubber, Re-Weave & 0.4x Slow-Mo Inspect** — Drag the woven progress thread below the swatches to scrub frame-by-frame through the cloth growth, tap **Re-Weave** to watch from the frayed patch again, or hold **Slow-Mo** to inspect the running orbit at `0.4x`.
3. **Optical Macro Fiber Loupe (`2.2x` Magnifier Lens)** — Toggleable circular magnifier lens with a subtle thread-count reticle that lets visitors inspect the wool fibers and tartan weave on the settled hoodie still.
4. **Procedural Web Audio Loom & Wool Soundscape** — Zero-dependency synthesized Web Audio engine (muted by default or toggleable in header) generating subtle rhythmic shuttle ticks during weaving, soft cloth-rustle transitions on swatch change, and a tactile chime on add-to-bag.
5. **Invisible Video-to-Still Handoff & Studio Edge Feathering** — CSS/radial mask feathering merges the 3:4 video frame into the dark background with zero hard borders and seamless final-frame hold.
6. **Interactive Split-Screen Colorway Comparator (`C` Key / Button)** — Drag a vertical woven divider across two chosen yarns side-by-side (e.g., Oxblood vs. Bone) to compare tonal tartan depth and silhouette contrast directly.
7. **Smart Fit & Drape Visualizer Modal** — Interactive sizing tool where visitors enter height/build and toggle drape preference (*Tailored*, *Signature Oversized*, *Sculptural*) to get an exact size recommendation (`S–XL`) with visual measurement overlays.
8. **Live Yarn Palette Ambient Theme Engine** — Selecting any of the 5 yarns dynamically shifts the page's ambient studio rim glow, progress thread pigment, selection highlights, and footer warp-thread canvas tint.
9. **Slide-Over Atelier Garment Bag with Loom Batch Serials** — Persistent shopping bag drawer with colorway thumbnails, size/quantity controls, subtotal calculation, complimentary cedar brush note, and a unique generated Loom Batch Serial (e.g., `WFT-01-OXB-042`) per item.
10. **Full Keyboard/Touch Navigation + Accessibility & Loom Telemetry HUD** — Arrow keys and touch-swipe switch yarns with a cinematic dip-to-black; `prefers-reduced-motion` (plus manual footer toggle) switches cleanly to stills-only mode; optional **Loom Telemetry HUD** displays live weave %, playback rate, active yarn hex, and GSM specs.
