# VOLTY web assets: lith-on.com

All files have transparent backgrounds. Each still pose comes in three versions: a full-size PNG (the master copy, about 700–900 px tall), an 800 px-tall WebP and a 400 px-tall WebP. On the site, use the 400 px WebP; for retina screens, add the 800 px one through `srcset`.

## Which file goes where

| Pose | Files | Where it goes |
|---|---|---|
| Sitting, legs hanging | `poses/volty-sitting-*` | Perched on product photos (/products, product pages) |
| Pointing left | `poses/volty-point-left-*` | Place to the **right** of the contact form or calculator result, so he points at it |
| Pointing right | `poses/volty-point-right-*` | Place to the **left** of the target |
| Thumbs up | `poses/volty-thumbs-up-*` | Thank-you message after the contact or distributor form |
| Thinking | `poses/volty-thinking-*` | FAQs, and while the calculator is working |
| Shrugging | `poses/volty-shrug-*` | 404 page |
| Waving (animated) | `animations/volty-wave.webm` + `volty-wave-anim.webp` | Greeting: 2 s loop, 2½ waves then a short pause |
| Waving (still) | `poses/volty-wave-*` | Fallback for reduced-motion users |
| Sky landing | `animations/volty-sky-landing.webm` + `.webp` | Chatbot entrance, plays once (2.6 s) |
| Idle loop | `animations/volty-idle.webm` + `.webp` | Plays after the landing; seamless 5 s loop |
| Power pose (animated) | `animations/volty-power-pose.webm` + `.webp` (made from `../VOLTY-MP4.mp4`, white background removed) | Fist raised, 5 s, plays once as a reaction (design.md §18); not a loop |
| Hero stance (animated) | `public/videos/volty/volty-hero-stance.webm` + `.webp` (made from `../VOLTY-hero-stance.mp4`) | Hands on hips, cape moving, 5 s; not a seamless loop. Not yet placed on the site or in design.md §18 |
| Stance loop (animated) | `public/videos/volty/volty-stance-loop.webm` + `public/images/volty/volty-stance-loop-480.webp` / `volty-stance-loop.webp` (the hero stance eased forward and back like a pendulum, in-between frames blended, on the idle clip's 840×900 canvas; the clip's first 0.8 s is dropped, 12 Dec 2026) | His standing loop at the bottom-right and in the panel (design.md §18, 8 Dec 2026); seamless 10 s loop |
| Standing | `poses/volty-standing*` | General use |

The `.webm` files are transparent VP9 and work in Chrome, Edge and Firefox. Safari can't show transparent WebM, so it needs the matching animated `.webp` instead.

## Perching the sitting pose on a product photo

```html
<div class="product-card" style="position:relative">
  <img src="product.jpg" alt="Lith-On 5 kWh battery">
  <img class="volty-perch" src="/volty/volty-sitting-400h.webp"
       srcset="/volty/volty-sitting-400h.webp 1x, /volty/volty-sitting-800h.webp 2x"
       alt="" aria-hidden="true">
</div>
<style>
  /* his seat line is about 62% down the image, so lift him by that much */
  .volty-perch { position:absolute; top:0; right:8%; height:160px; transform:translateY(-62%); pointer-events:none; }
</style>
```

## Animated wave with Safari fallback

```html
<picture>
  <source srcset="/volty/volty-wave-anim.webp" type="image/webp">
  <img src="/volty/volty-wave-400h.webp" alt="VOLTY waving hello" height="200">
</picture>
```

The animated WebP works in every modern browser, so this one snippet covers all of them. Use the WebM only if you want it to play under JavaScript control.

## Chatbot entrance: landing, then idle

```html
<video id="volty-land" muted playsinline autoplay width="280">
  <source src="/volty/volty-sky-landing.webm" type="video/webm">
</video>
<video id="volty-idle" muted playsinline loop width="280" style="display:none">
  <source src="/volty/volty-idle.webm" type="video/webm">
</video>
<script>
  const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
  const land = document.getElementById('volty-land'), idle = document.getElementById('volty-idle');
  if (isSafari) {
    land.outerHTML = '<img src="/volty/volty-sky-landing.webp" width="280" alt="VOLTY">';
  } else {
    land.addEventListener('ended', () => {
      idle.currentTime = 2.6;   // the landing ends 2.6 s into the idle cycle, so the hand-off is seamless
      idle.style.display = 'block'; land.style.display = 'none'; idle.play();
    });
  }
</script>
```

For users with `prefers-reduced-motion`, show the still files instead of the animations.
