# VOLTY chat entrance: asset brief

The first time a visitor clicks VOLTY, this plays before the chat opens:

1. Lightning strikes across the whole page.
2. VOLTY dives from the sky and lands on the roof of a Max-20HC-5000 container in the bottom-right corner.
3. He points down, and the container's middle pair of doors swings open with light pouring out.
4. The chat box grows out of the open doors. VOLTY stays standing on the roof beside it.

After that first time, a click on VOLTY opens the chat straight away.

This brief lists every file needed, the exact size and alignment for each one, and a prompt to paste into Gemini. Assets 1–7 are images and animations (Gemini for images, Veo for video). The lightning and all sounds are made in code, so you don't need files for them (see sections 5 and 6).

---

## 1. Timeline (about 4.5 seconds)

| Time | What the visitor sees | Built from |
| :--- | :--- | :--- |
| 0.0–0.3 s | Page dims slightly; the first bolt strikes with a white flash and a thunder crack | Code |
| 0.3–1.2 s | Two more bolts at other spots on the page; the page shakes a little | Code |
| 0.4 s | The closed container slides up into the bottom-right corner | Asset 2 |
| 0.8–2.4 s | VOLTY dives from above and lands on the roof; sparks burst at his feet | Assets 3 and 6 + code sound |
| 2.4–3.2 s | VOLTY points down at the doors below him | Asset 4 |
| 3.0–4.2 s | The middle pair of doors swings open; blue light and battery racks inside | Asset 5 + code sound |
| 4.0–4.5 s | The chat box grows out of the open doorway | Code |
| 4.5 s onward | VOLTY idles on the roof beside the open chat | Asset 7 |

**I build these parts in code, so you don't need assets for them:**
- Dimming the page, the lightning bolts, the white flashes and the small screen shake
- Every sound effect (generated in the browser, no audio files)
- Moving the chat box out of the doorway
- A **Skip** button, plus Esc to skip
- A mute button
- Playing the sequence only once per visitor
- For visitors who turn off animation in their system settings: no lightning or animation, just the still images, and the chat opens instantly

**On screen:** the scene sits in the bottom-right corner, about 640 × 360 px on a desktop and scaled down to fit on phones.

---

## 2. Rules for every asset

**Character.** Attach `VOLTY_model_sheet_v3.png` and `VOLTY.png` (both in this folder) to every Gemini or Veo prompt. Don't change his suit, colours, chest emblem, Lith-On shoulder patch, hair or cape.

**Container.** Attach `public/images/products/catalogue/max-20hc-5000.webp`. The drawn container must match the real Max-20HC-5000:
- A 20 ft container with a light grey body, a ribbed roof and corner castings
- Six tall door panels along the long side, in three pairs, each with a thin black seal
- Vertical locking bars on every door, and a small yellow warning sticker on each door
- The vertical blue LITH-ON logo on the second door from the left
- The tall vent panel at the right end of the long side

Don't add extra logos, lights, windows, stairs or features. Because the container is drawn rather than photographed, the scene will carry a small "Illustrative" label (design.md §12).

**Style.** The same 3D animated-film look as VOLTY: soft studio lighting, a cool blue key light from the top left and a warm rim light from behind. Don't make the container photo-real.

**Camera.** The same three-quarter view as the catalogue photo: the long side with the six doors, plus the short end on the right. The camera sits slightly above the container, so the roof surface is just visible and VOLTY reads clearly standing on it. **Keep this camera identical in assets 1–7** so the layers stack exactly.

**Canvas.** **1920 × 1080 px (16:9, landscape)** for assets 1–7, with the same framing in every file:

| Point | Position on the canvas |
| :--- | :--- |
| Container base (bottom edge of the long side) | y = 1040 px |
| Container length, left corner to right corner | about 1300 px, centred (x ≈ 310 to 1610) |
| Height of the long side, base to roof edge | about 620 px |
| Where VOLTY stands | On the roof, directly above the middle pair of doors: x ≈ 960, feet at y ≈ 400 px |
| VOLTY standing height | about 340 px |
| Space above the roof | Empty, for the dive (he enters from above the top edge) |

**The doors that open.** The **middle pair** (third and fourth panels from the left), directly below VOLTY. The LITH-ON door and the right-hand pair stay closed.

**Background.** Transparent. For Veo videos, generate on a flat chroma-green background (#00FF00) with no gradient, shadow or floor, then remove the green. Use the same pipeline as the `VOLTY-web-assets` pack.

**Frame rate.** 30 fps for all video.

**Hand-offs.** Where one animation follows another, the **last frame of the first must match the first frame of the next**. The pairs are 3 → 4 → 7 and 2 → 5.

**Lightning safety.** Bolts are white and electric-blue, never red. I'll keep the page to at most 3 flashes per second, which is the accessibility limit for flashing content.

---

## 3. Asset list

| # | File name | What it is | Format | Length |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `entrance-keyframe.png` | **Make this first.** One still: VOLTY standing on the roof of the closed container. It sets the alignment for everything else. | PNG, transparent, 1920×1080 | Still |
| 2 | `container-closed.png` | The container alone, all doors closed | PNG, transparent, 1920×1080 | Still |
| 3 | `volty-dive-land.webm` + `.webp` | VOLTY dives in from the top of the frame and lands on the roof, ending in a standing pose | WebM (VP9 alpha) + animated WebP | 1.6 s |
| 4 | `volty-point-door.webm` + `.webp` | On the roof, VOLTY looks down and points at the doors below, then returns to standing | WebM (VP9 alpha) + animated WebP | 0.8 s |
| 5 | `container-doors-open.webm` + `.webp` | The middle pair of doors swings open outward; blue light and battery racks inside | WebM (VP9 alpha) + animated WebP | 1.2 s |
| 5b | `container-open.png` | The last frame of asset 5 as a still (the end state, and the reduced-motion image) | PNG, transparent, 1920×1080 | Still |
| 6 | `landing-impact.webm` + `.webp` | Sparks and a small electric ring where his feet hit the roof | WebM (VP9 alpha) + animated WebP | 0.6 s |
| 7 | `volty-roof-idle.webm` + `.webp` | VOLTY idling on the roof: cape sways, small blink or grin, seamless loop | WebM (VP9 alpha) + animated WebP | 4 s loop |
| 7b | `volty-roof-still.png` | One frame of asset 7 (for reduced motion) | PNG, transparent, 1920×1080 | Still |
| 8 | `bolt-1.png`, `bolt-2.png`, `bolt-3.png` | **Optional.** Three painted lightning bolts, only if you want them to look more realistic than the code-drawn ones | PNG, transparent, 600×1920 | Stills |

**Before you generate asset 3:** try the existing `animations/volty-sky-landing.webm` first. It may already work if his feet land cleanly with no ground or floor effects baked in. If it does, send it to me and skip asset 3.

---

## 4. Gemini prompts

Attach the reference images listed in section 2 to every prompt.

### Asset 1: key frame (make this first)
> 3D animated-film style illustration, 1920×1080 landscape, transparent background. VOLTY, the boy superhero from the attached model sheet, exactly as designed (blue and orange suit, glowing battery chest emblem, Lith-On shoulder patch, orange cape, black spiky hair), stands confidently on the roof of a Lith-On Max-20HC-5000 battery storage container, exactly matching the attached product photo (20 ft light grey container, ribbed roof, six tall door panels in three pairs with black seals, vertical locking bars, small yellow warning stickers, vertical blue LITH-ON logo on the second door from the left, tall vent panel at the right end). Three-quarter view of the long side and the right short end, camera slightly above the container so the roof is just visible. Container base at y = 1040 px, about 1300 px long and centred. VOLTY about 340 px tall, feet on the roof directly above the middle pair of doors (x ≈ 960). Soft studio light, cool blue key light from the top left, warm rim light. Empty space above VOLTY. No background, no ground, no text other than the product's own logo.

### Asset 2: container alone
> Same image as the attached key frame, with VOLTY removed. Only the Max-20HC-5000 container, all doors closed, in exactly the same position, size, camera angle and lighting. Transparent background.

### Asset 3: dive and land (Veo)
> 1.6-second animation at 30 fps, 1920×1080, flat chroma-green (#00FF00) background with no shadows or floor. Same camera and framing as the attached key frame; the container is NOT shown. VOLTY dives head-first from above the top of the frame, flips upright, and lands on the spot where his feet are in the key frame (x ≈ 960, y ≈ 400 px). He bends his knees on impact, cape billowing, then rises to the exact standing pose of the key frame. The last frame must match the key frame pose exactly. Fast and heroic, not cartoonishly bouncy.

### Asset 4: point at the doors (Veo)
> 0.8-second animation at 30 fps, 1920×1080, chroma-green background. Starts from VOLTY's exact standing pose in the key frame, at the same position. He looks down, points down and forward at the doors below him with his right hand and a small confident grin, then returns to the standing pose. First and last frames match the key frame pose. The container is not shown.

### Asset 5: doors open (Veo)
> 1.2-second animation at 30 fps, 1920×1080, chroma-green background. Starts from the attached closed container (asset 2), same position and camera. Only the middle pair of doors (third and fourth panels from the left) swings open outward on its hinges, like barn doors, locking bars rotating free first. Soft electric-blue light spills out from inside, revealing neat rows of battery racks. Ends with both doors fully open and holding still. The other four doors stay closed. No VOLTY, no extra branding, container exterior otherwise unchanged.

### Asset 6: landing impact (Veo)
> 0.6-second animation at 30 fps, 1920×1080, chroma-green background. A small burst of electric-blue and orange sparks plus a thin expanding electric ring, centred at x = 960, y = 400 (where VOLTY's feet land), lying flat on the roof plane in the key frame's perspective. Fades out completely by the last frame. Nothing else in frame.

### Asset 7: idle on the roof (Veo)
> 4-second seamless loop at 30 fps, 1920×1080, chroma-green background. VOLTY in the key frame's standing pose and position. Subtle idle motion: cape sways gently, chest emblem glows softly, one blink, a small grin. The first and last frames are identical so it loops cleanly. The container is not shown.

### Asset 8: lightning bolts (optional)
> Three separate images, each 600×1920 portrait, transparent background: a single realistic forked lightning bolt from the top edge to the bottom edge, bright white core with an electric-blue glow, thin side branches. Each bolt has a different shape. No clouds, no background, no red or purple.

---

## 5. Sounds (made in code, no files needed)

As in the reference build (`C:LAPTOP_DATAlith-on-bharat-energy`, `VoltyMascot.tsx`), the sounds are generated in the browser with the Web Audio API, so there are no audio files to download or license. I'll make them richer than the reference: noise-based thunder instead of a single buzzing tone.

| Moment | Sound |
| :--- | :--- |
| First bolt | Sharp thunder crack with a low rumble |
| More bolts | Short electric crackle |
| Dive | Fast descending whoosh |
| Landing | Thud on a metal roof with an electric zap |
| Doors | Low clunk of the locking bars, then a soft creak |
| Chat opens | Short rising chime |

Sound plays only because the visitor clicked, and there is always a mute button.

**Optional upgrade:** if you later want recorded sounds, use royalty-free effects licensed for commercial use, for example from Pixabay Sound Effects or Freesound (CC0 only). Send them as MP3 (128 kbps, silence trimmed) and I'll swap them in.

---

## 6. What the reference build does, and what changes here

| Part | Reference build | This site |
| :--- | :--- | :--- |
| Lightning | One SVG bolt drawn in code, plus a blue screen flash | Three SVG bolts drawn in code, at most 3 flashes per second |
| VOLTY | A hand-drawn SVG figure that slides in with CSS | The real VOLTY artwork from this brief (assets 3, 4 and 7) |
| Landing | An SVG ring under his feet | Spark burst (asset 6) on the container roof |
| Container and doors | Not in the reference | Assets 2 and 5 |
| Sound | Web Audio tones | Web Audio, with richer thunder and a door sound |
| Chat | Gemini-backed chat with its own product facts | Built separately; its answers must stick to the approved Lith-On facts |
| Length | About 1.5 s | About 4.5 s, with a Skip button |

---

## 7. Delivery

Put everything in `data-sources/VOLTY/chat-entrance/`, using the file names above.

**Checklist:**
- [ ] Asset 1 approved before the rest are made
- [ ] Assets 1–7 all at 1920×1080, with the container and roof in exactly the same place
- [ ] Hand-offs match (3 → 4 → 7, 2 → 5)
- [ ] Only the middle pair of doors opens in asset 5
- [ ] Every video delivered as both a transparent WebM and an animated WebP (Safari needs the WebP)
- [ ] No green fringe left around VOLTY, the cape or the sparks
- [ ] Container details match the real Max-20HC-5000
