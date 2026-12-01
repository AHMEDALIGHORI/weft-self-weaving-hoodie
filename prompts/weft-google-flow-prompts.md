# Weft — Google Flow AI Image & Video Prompts

Reference Concept: [Weft — Avi Vashishta](https://www.avivashishta.com/blog/prompt-purl-self-knitting-tee-scroll-site-claude-higgsfield)

> **Google Flow AI Workflow Tip:**
> - **Aspect Ratio for Hero Hoodies & Patches:** `3:4` portrait (or `9:16` in Veo if `3:4` isn't available — the website will center-crop cleanly to `3:4` with feathered edges).
> - **Consistency Rule:** Always generate **`01-oxblood.jpg`** first, then pass it as the **Reference / Ingredient Image** in Google Flow for all 4 recolours and for the frayed patch edits so every colorway aligns in the exact same studio space.
> - **Video Mode:** Use **Frames to Video** in Google Flow (Veo): set **First Frame = Patch** and **Last Frame = Hoodie**.

---

## PART 1 — Master Hoodie Stills (`images/hoodies/`)

### 01. Oxblood — Master Still (`images/hoodies/01-oxblood.jpg`)
> Generate this image **first** (3:4 portrait, highest quality).

- **Google Flow Image Prompt:**
  > An oversized hoodie floating in mid-air with no person inside, hood up and hollow, sleeves relaxed and slightly bent as if worn by an invisible body, front three-quarter view, centred with generous empty dark space around it. Hand-woven from thick oxblood red and deep burgundy wool yarn in a coarse plain-weave with a subtle tonal tartan check, every individual yarn strand visible, slightly fuzzy natural wool fibres, clean finished ribbed hem and cuffs. Seamless deep charcoal studio sweep fading to near black (#0a0a0c), one large soft diffused key light from above left, subtle soft rim light tracing the wool silhouette. Photorealistic luxury fashion studio render, Cinema 4D cloth realism, 85mm lens. No text, no logo, no person, no mannequin.

---

### 02. Indigo — Recolour (`images/hoodies/02-indigo.jpg`)
> **Attach `01-oxblood.jpg` as Reference / Ingredient Image.**

- **Google Flow Edit / Image Prompt:**
  > Recolour this exact floating hoodie image: keep the hoodie's exact shape, pose, hollow hood, folds, framing, size, position, tartan weave texture, studio lighting, and near-black charcoal backdrop pixel-identical. Change only the wool yarn colour to deep midnight indigo blue with dark navy tonal tartan check threads. Slightly fuzzy natural wool fibres, no text, no person.

---

### 03. Forest — Recolour (`images/hoodies/03-forest.jpg`)
> **Attach `01-oxblood.jpg` as Reference / Ingredient Image.**

- **Google Flow Edit / Image Prompt:**
  > Recolour this exact floating hoodie image: keep the hoodie's exact shape, pose, hollow hood, folds, framing, size, position, tartan weave texture, studio lighting, and near-black charcoal backdrop pixel-identical. Change only the wool yarn colour to deep forest pine green with dark moss tonal tartan check threads. Slightly fuzzy natural wool fibres, no text, no person.

---

### 04. Graphite — Recolour (`images/hoodies/04-graphite.jpg`)
> **Attach `01-oxblood.jpg` as Reference / Ingredient Image.**

- **Google Flow Edit / Image Prompt:**
  > Recolour this exact floating hoodie image: keep the hoodie's exact shape, pose, hollow hood, folds, framing, size, position, tartan weave texture, studio lighting, and near-black charcoal backdrop pixel-identical. Change only the wool yarn colour to warm dark graphite charcoal grey with slate and ash tonal tartan check threads. Slightly fuzzy natural wool fibres, no text, no person.

---

### 05. Bone — Recolour (`images/hoodies/05-bone.jpg`)
> **Attach `01-oxblood.jpg` as Reference / Ingredient Image.**

- **Google Flow Edit / Image Prompt:**
  > Recolour this exact floating hoodie image: keep the hoodie's exact shape, pose, hollow hood, folds, framing, size, position, tartan weave texture, studio lighting, and near-black charcoal backdrop pixel-identical. Change only the wool yarn colour to warm bone off-white and raw ecru wool with subtle oat and warm stone tonal tartan check threads. Slightly fuzzy natural wool fibres, no text, no person.

---

## PART 2 — Frayed Patch Start Frames (`images/patches/`)

> For each colorway below, **attach that colorway's finished hoodie still** (`01-oxblood.jpg` .. `05-bone.jpg`) as the Reference Image so the lighting, backdrop, and exact yarn colour match 1:1.

### `01-oxblood-patch.jpg` (Ref: `01-oxblood.jpg`)
- **Google Flow Edit Prompt:**
  > Remove the hoodie entirely from this exact studio frame. In its place, floating in mid-air at the exact centre of the chest area, leave only a small irregular roughly round scrap patch of the exact same oxblood red and deep burgundy woven tartan wool fabric, about one fifth of the frame wide, gently curved like cloth suspended in air, with all edges frayed into short loose wavy wool yarn ends. Keep the identical deep charcoal-to-black studio backdrop, soft overhead-left lighting, camera angle, and framing. No text, no person, no glowing effects.

### `02-indigo-patch.jpg` (Ref: `02-indigo.jpg`)
- **Google Flow Edit Prompt:**
  > Remove the hoodie entirely from this exact studio frame. In its place, floating in mid-air at the exact centre of the chest area, leave only a small irregular roughly round scrap patch of the exact same deep midnight indigo blue woven tartan wool fabric, about one fifth of the frame wide, gently curved like cloth suspended in air, with all edges frayed into short loose wavy wool yarn ends. Keep the identical deep charcoal-to-black studio backdrop, soft overhead-left lighting, camera angle, and framing. No text, no person, no glowing effects.

### `03-forest-patch.jpg` (Ref: `03-forest.jpg`)
- **Google Flow Edit Prompt:**
  > Remove the hoodie entirely from this exact studio frame. In its place, floating in mid-air at the exact centre of the chest area, leave only a small irregular roughly round scrap patch of the exact same deep forest pine green woven tartan wool fabric, about one fifth of the frame wide, gently curved like cloth suspended in air, with all edges frayed into short loose wavy wool yarn ends. Keep the identical deep charcoal-to-black studio backdrop, soft overhead-left lighting, camera angle, and framing. No text, no person, no glowing effects.

### `04-graphite-patch.jpg` (Ref: `04-graphite.jpg`)
- **Google Flow Edit Prompt:**
  > Remove the hoodie entirely from this exact studio frame. In its place, floating in mid-air at the exact centre of the chest area, leave only a small irregular roughly round scrap patch of the exact same warm dark graphite charcoal grey woven tartan wool fabric, about one fifth of the frame wide, gently curved like cloth suspended in air, with all edges frayed into short loose wavy wool yarn ends. Keep the identical deep charcoal-to-black studio backdrop, soft overhead-left lighting, camera angle, and framing. No text, no person, no glowing effects.

### `05-bone-patch.jpg` (Ref: `05-bone.jpg`)
- **Google Flow Edit Prompt:**
  > Remove the hoodie entirely from this exact studio frame. In its place, floating in mid-air at the exact centre of the chest area, leave only a small irregular roughly round scrap patch of the exact same warm bone off-white and raw ecru woven tartan wool fabric, about one fifth of the frame wide, gently curved like cloth suspended in air, with all edges frayed into short loose wavy wool yarn ends. Keep the identical deep charcoal-to-black studio backdrop, soft overhead-left lighting, camera angle, and framing. No text, no person, no glowing effects.

---

## PART 3 — Self-Weaving Running Orbit Videos (`videos/hoodies/`)

> **Google Flow Mode:** **Frames to Video (Veo)**
> For each colorway, upload:
> - **Start Frame:** `images/patches/XX-color-patch.jpg`
> - **End Frame:** `images/hoodies/XX-color.jpg`
> - **Audio:** Muted / No audio needed (the website includes its own toggleable procedural Web Audio loom & wool soundscape).

### 01. Oxblood (`videos/hoodies/01-oxblood.mp4`)
- **Start Frame:** `01-oxblood-patch.jpg` | **End Frame:** `01-oxblood.jpg`
- **Google Flow Video Prompt:**
  > The small floating patch of oxblood red and deep burgundy tartan woven wool cloth rapidly grows outward into the complete oversized hoodie while jogging in place in a dark studio. From the very first moment it moves energetically as if worn by an invisible runner: sleeves pumping forward and back as they grow out of the shoulders, torso bouncing rhythmically, hollow hood bobbing as it weaves upward, hem swinging as it extends down. The fabric spreads outward seamlessly like a growing crystalline weave, always dense and fully woven behind the advancing edge, with a tactile short frayed fringe of loose wool yarn along the growing border. Keep the rich oxblood burgundy colour and clear tartan checks vibrant in every frame, never washed out. A smooth cinema camera orbits closely around the running garment, sweeping past its side and back with shallow depth of field before gliding back to the front three-quarter view. In the final second, the frayed edges finish cleanly into ribbed hems and cuffs and the hoodie settles smoothly into the exact final still frame. Deep near-black studio backdrop, soft overhead-left key light. No person, no head, no hands, no glowing laser threads, no CGI sparks.

### 02. Indigo (`videos/hoodies/02-indigo.mp4`)
- **Start Frame:** `02-indigo-patch.jpg` | **End Frame:** `02-indigo.jpg`
- **Google Flow Video Prompt:**
  > The small floating patch of deep midnight indigo blue tartan woven wool cloth rapidly grows outward into the complete oversized hoodie while jogging in place in a dark studio. From the very first moment it moves energetically as if worn by an invisible runner: sleeves pumping forward and back as they grow out of the shoulders, torso bouncing rhythmically, hollow hood bobbing as it weaves upward, hem swinging as it extends down. The fabric spreads outward seamlessly like a growing crystalline weave, always dense and fully woven behind the advancing edge, with a tactile short frayed fringe of loose wool yarn along the growing border. Keep the rich midnight indigo blue colour and clear tonal tartan checks vibrant in every frame, never washed out. A smooth cinema camera orbits closely around the running garment, sweeping past its side and back with shallow depth of field before gliding back to the front three-quarter view. In the final second, the frayed edges finish cleanly into ribbed hems and cuffs and the hoodie settles smoothly into the exact final still frame. Deep near-black studio backdrop, soft overhead-left key light. No person, no head, no hands, no glowing laser threads, no CGI sparks.

### 03. Forest (`videos/hoodies/03-forest.mp4`)
- **Start Frame:** `03-forest-patch.jpg` | **End Frame:** `03-forest.jpg`
- **Google Flow Video Prompt:**
  > The small floating patch of deep forest pine green tartan woven wool cloth rapidly grows outward into the complete oversized hoodie while jogging in place in a dark studio. From the very first moment it moves energetically as if worn by an invisible runner: sleeves pumping forward and back as they grow out of the shoulders, torso bouncing rhythmically, hollow hood bobbing as it weaves upward, hem swinging as it extends down. The fabric spreads outward seamlessly like a growing crystalline weave, always dense and fully woven behind the advancing edge, with a tactile short frayed fringe of loose wool yarn along the growing border. Keep the rich deep forest green colour and clear tonal tartan checks vibrant in every frame, never washed out. A smooth cinema camera orbits closely around the running garment, sweeping past its side and back with shallow depth of field before gliding back to the front three-quarter view. In the final second, the frayed edges finish cleanly into ribbed hems and cuffs and the hoodie settles smoothly into the exact final still frame. Deep near-black studio backdrop, soft overhead-left key light. No person, no head, no hands, no glowing laser threads, no CGI sparks.

### 04. Graphite (`videos/hoodies/04-graphite.mp4`)
- **Start Frame:** `04-graphite-patch.jpg` | **End Frame:** `04-graphite.jpg`
- **Google Flow Video Prompt:**
  > The small floating patch of warm dark graphite charcoal grey tartan woven wool cloth rapidly grows outward into the complete oversized hoodie while jogging in place in a dark studio. From the very first moment it moves energetically as if worn by an invisible runner: sleeves pumping forward and back as they grow out of the shoulders, torso bouncing rhythmically, hollow hood bobbing as it weaves upward, hem swinging as it extends down. The fabric spreads outward seamlessly like a growing crystalline weave, always dense and fully woven behind the advancing edge, with a tactile short frayed fringe of loose wool yarn along the growing border. Keep the warm dark graphite grey colour and crisp slate tartan checks clear in every frame, never flat. A smooth cinema camera orbits closely around the running garment, sweeping past its side and back with shallow depth of field before gliding back to the front three-quarter view. In the final second, the frayed edges finish cleanly into ribbed hems and cuffs and the hoodie settles smoothly into the exact final still frame. Deep near-black studio backdrop, soft overhead-left key light. No person, no head, no hands, no glowing laser threads, no CGI sparks.

### 05. Bone (`videos/hoodies/05-bone.mp4`)
- **Start Frame:** `05-bone-patch.jpg` | **End Frame:** `05-bone.jpg`
- **Google Flow Video Prompt:**
  > The small floating patch of warm bone off-white and raw ecru tartan woven wool cloth rapidly grows outward into the complete oversized hoodie while jogging in place in a dark studio. From the very first moment it moves energetically as if worn by an invisible runner: sleeves pumping forward and back as they grow out of the shoulders, torso bouncing rhythmically, hollow hood bobbing as it weaves upward, hem swinging as it extends down. The fabric spreads outward seamlessly like a growing crystalline weave, always dense and fully woven behind the advancing edge, with a tactile short frayed fringe of loose wool yarn along the growing border. Keep the warm bone off-white colour and subtle oat tartan checks crisp and sculptural in every frame, never blown out. A smooth cinema camera orbits closely around the running garment, sweeping past its side and back with shallow depth of field before gliding back to the front three-quarter view. In the final second, the frayed edges finish cleanly into ribbed hems and cuffs and the hoodie settles smoothly into the exact final still frame. Deep near-black studio backdrop, soft overhead-left key light. No person, no head, no hands, no glowing laser threads, no CGI sparks.

---

## PART 4 — Custom Bottom Editorial & Atelier Section Assets (`images/atelier/` & `videos/atelier/`)

> These assets power our **custom-designed bottom editorial sections & bespoke atelier showcase** below the main hero stage. Generate these in `16:9` (or `4:3`) dark studio lighting so they blend seamlessly into the `#0a0a0c` canvas.

### 01. Macro Tartan Weave (`images/atelier/01-macro-tartan-weave.jpg` & `videos/atelier/01-macro-weave-drift.mp4`)
- **Image Prompt (16:9):**
  > Extreme macro studio photograph of heavyweight hand-woven oxblood red and deep charcoal wool tartan fabric draped in a gentle sculptural wave. Every individual twisted wool fiber, micro-fuzz, and intersecting warp-and-weft thread is razor-sharp in the focal plane, falling off into creamy shallow depth of field. Dramatic low-key raking side light on a deep near-black background, luxury textile atelier editorial photography. No text.
- **Video Prompt (Image-to-Video, 5s ambient loop):**
  > Ultra-slow, hypnotic macro camera glide skimming millimeters above the heavyweight woven wool tartan fabric. Raking studio light subtly catches the fuzzy wool fibers and deep intersecting warp-and-weft grooves as the fabric breathes with a barely perceptible wave. Shallow depth of field, dark moody luxury aesthetic, seamless slow motion.

### 02. Raw Yarn Spools (`images/atelier/02-raw-yarn-spools.jpg` & `videos/atelier/02-yarn-tension-loop.mp4`)
- **Image Prompt (16:9):**
  > Architectural dark-studio still life of five heavyweight raw wool yarn cones lined up diagonally on a matte dark basalt stone table: oxblood burgundy, midnight indigo, deep forest green, warm graphite, and raw bone ecru. Crisp directional overhead softbox lighting, subtle shadows fading into a pitch-black studio void, tactile minimalist luxury fashion atelier photography. No text, no labels.
- **Video Prompt (Image-to-Video, 5s ambient loop):**
  > Slow cinematic dolly pan across the five heavyweight wool yarn cones on dark matte stone (oxblood, indigo, forest, graphite, bone). A single taut wool thread gently glides upward from the oxblood spool under steady loom tension, catching soft rim light against the near-black studio void. Quiet, refined luxury motion.

### 03. Hem & Stitch Detail (`images/atelier/03-hem-stitch-detail.jpg`)
- **Image Prompt (16:9):**
  > Close-up editorial detail photograph of a heavyweight oversized wool hoodie's double-linked shoulder seam and ribbed cuff resting on a dark slate studio plinth. Deep charcoal graphite tartan weave with exposed artisanal hand-linked yarn edge, soft overhead-left studio light, dark moody minimalist aesthetic, sharp textile detail. No text.
