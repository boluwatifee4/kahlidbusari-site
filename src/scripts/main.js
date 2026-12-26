(() => {
  const hero = document.getElementById("hero");
  const pixelT = document.getElementById("pixel-t");
  const squiggle = document.querySelector(".squiggle-path");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Build blocky amber pixel-art "t" as independent scatterable cells (5x7 grid)
  const tPattern = [
    [0, 1, 0, 0, 0],
    [0, 1, 0, 0, 0],
    [1, 1, 1, 1, 0],
    [0, 1, 0, 0, 0],
    [0, 1, 0, 0, 0],
    [0, 1, 1, 0, 0],
    [0, 0, 1, 1, 1],
  ];

  const tCells = [];
  tPattern.forEach((row, r) => {
    row.forEach((active, c) => {
      const cell = document.createElement("i");
      if (active) {
        cell.className = "cell";
        cell.dataset.dx = String((c - 1.5) * 26 + (r % 2 === 0 ? -8 : 10));
        cell.dataset.dy = String((r - 3) * 20 - 10);
        cell.dataset.rot = String(((c + r) % 2 === 0 ? -1 : 1) * (35 + r * 12));
        tCells.push(cell);
      } else {
        cell.style.visibility = "hidden";
      }
      pixelT.appendChild(cell);
    });
  });

  // Prepare lime squiggle N for stroke-draw reveal
  const squiggleLen = squiggle.getTotalLength();
  gsap.set(squiggle, {
    strokeDasharray: squiggleLen,
    strokeDashoffset: 0,
  });

  // Deterministic scatter values so outline letters land consistently
  const olLetters = gsap.utils.toArray(".lockup--outline .ol");
  const scatterIn = [
    { x: -55, y: -34, rotate: -26 },
    { x: -24, y: -48, rotate: 18 },
    { x: 10, y: 26, rotate: -14 },
    { x: -12, y: -42, rotate: 22 },
    { x: 28, y: 34, rotate: -19 },
    { x: 52, y: -30, rotate: 24 },
  ];
  const scatterOut = [
    { x: -48, y: -42, rotate: -180 },
    { x: -34, y: -34, rotate: 95 },
    { x: -28, y: -28, rotate: -70 },
    { x: -22, y: -36, rotate: 110 },
    { x: -20, y: -26, rotate: -85 },
    { x: -16, y: -30, rotate: 65 },
  ];

  const colorLetters = gsap.utils.toArray(".lockup--color .ltr");
  const lowerDesigner = document.querySelector(".word--designer");
  const lowerChars = gsap.utils.toArray(".word--designer .d");
  const capsWrap = document.querySelector(".caps-wrap");
  const capsDesigner = document.querySelector(".word--designer-caps");
  const capsChars = gsap.utils.toArray(".word--designer-caps .dc");
  const selbox = document.getElementById("selbox");
  const selCursor = document.querySelector(".selbox-cursor");
  const fish = document.querySelector(".ltr--i");
  const oBox = document.querySelector(".ltr--o-box");
  const oFace = document.querySelector(".ltr--o-face");
  const playheadDot = document.querySelector(".playhead-dot");
  const khalidEyes = document.querySelector(".khalid-eyes");
  const ambientSparks = gsap.utils.toArray(".ambient-spark");
  const oWire = document.querySelector(".o-wire");
  const glyphs = gsap.utils.toArray(".glyph--pen, .anchor-dot");

  // Compute exact center-to-center horizontal offset from 2nd O (Khalid orb) to 1st O (purple cube)
  const getJumpDeltaX = () =>
    oBox.offsetLeft + oBox.offsetWidth / 2 - (oFace.offsetLeft + oFace.offsetWidth / 2);

  const topTCells = tCells.slice(0, 6);

  // Choreographed motion-design vignette loop (paused during transitions, resumed once settled)
  const idleColor = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.7 });
  idleColor
    // Beat 1 (0.15-1.0s): Tetris "t" top blocks pop up and snap-drop into place
    .to(topTCells, { y: -46, opacity: 0.85, duration: 0.16, stagger: 0.03, ease: "power2.out" }, 0.15)
    .to(topTCells, { y: 0, opacity: 1, duration: 0.24, stagger: 0.06, ease: "power3.in" }, 0.37)
    .to(".ltr--t", { scaleY: 0.92, scaleX: 1.07, transformOrigin: "50% 100%", duration: 0.08, ease: "power2.out" }, 0.83)
    .to(".ltr--t", { scaleY: 1, scaleX: 1, duration: 0.26, ease: "back.out(2.5)" }, 0.91)

    // Beat 2 (1.05-2.9s): 2nd O (Khalid orb) jumps in an arc over i & t, fits into 1st O, then springs back
    .set(oFace, { zIndex: 8 }, 1.05)
    .to(oFace, { scaleY: 0.84, scaleX: 1.16, transformOrigin: "50% 88%", duration: 0.12, ease: "power2.out" }, 1.05)
    .to(oFace, { scaleY: 1.08, scaleX: 0.92, duration: 0.12, ease: "power2.out" }, 1.17)
    // Arc leap -> into purple cube opening
    .to(oFace, { x: getJumpDeltaX, duration: 0.52, ease: "power1.inOut" }, 1.17)
    .to(oFace, { y: -96, duration: 0.26, ease: "power2.out" }, 1.17)
    .to(oFace, { y: 0, duration: 0.26, ease: "power2.in" }, 1.43)
    .to(oFace, { rotate: -360, scale: 0.78, duration: 0.52, ease: "power1.inOut" }, 1.17)
    // Impact recoil on 1st O (purple cube)
    .to(oBox, { scale: 1.12, scaleY: 0.88, duration: 0.09, ease: "power2.out" }, 1.67)
    .to(oBox, { scale: 1, scaleY: 1, duration: 0.42, ease: "elastic.out(1, 0.45)" }, 1.76)
    // Brief hold nestled inside the cube, then spring leap back home
    .to(oFace, { x: 0, duration: 0.52, ease: "power1.inOut" }, 2.03)
    .to(oFace, { y: -84, duration: 0.26, ease: "power2.out" }, 2.03)
    .to(oFace, { y: 0, duration: 0.26, ease: "power2.in" }, 2.29)
    .to(oFace, { rotate: 0, scale: 1, duration: 0.52, ease: "power1.inOut" }, 2.03)
    .to(oFace, { scaleY: 0.88, scaleX: 1.12, duration: 0.09, ease: "power2.out" }, 2.55)
    .to(oFace, { scaleY: 1, scaleX: 1, duration: 0.3, ease: "back.out(2.2)" }, 2.64)
    .set(oFace, { clearProps: "zIndex" }, 2.9)

    // Beat 3 (3.15-4.65s): Kinetic letter transforms across "designer"
    .to(lowerChars[0], { rotate: -14, transformOrigin: "50% 80%", duration: 0.16, ease: "power2.out" }, 3.15)
    .to(lowerChars[0], { rotate: 0, duration: 0.32, ease: "back.out(2.2)" }, 3.31)
    .to(lowerChars[2], { rotateY: 360, transformPerspective: 500, duration: 0.55, ease: "power2.inOut" }, 3.37)
    .set(lowerChars[2], { rotateY: 0 }, 3.93)
    .to(lowerChars[3], { y: -18, scaleY: 1.15, transformOrigin: "50% 100%", duration: 0.18, ease: "power2.out" }, 3.59)
    .to(lowerChars[3], { y: 0, scaleY: 1, duration: 0.34, ease: "back.out(2.4)" }, 3.77)
    .to(lowerChars[4], { rotate: 360, transformOrigin: "50% 55%", duration: 0.55, ease: "back.out(1.4)" }, 3.79)
    .set(lowerChars[4], { rotate: 0 }, 4.35)
    .to(lowerChars[7], { scaleY: 0.84, scaleX: 1.14, transformOrigin: "50% 90%", duration: 0.12, ease: "power2.out" }, 4.11)
    .to(lowerChars[7], { scaleY: 1, scaleX: 1, duration: 0.3, ease: "back.out(2.2)" }, 4.23)

    // Beat 4 (4.85-6.05s): Crown M tip-hat + playhead i scrub + Khalid blink
    .to(".ltr--m", { y: -10, rotate: -10, duration: 0.18, ease: "power2.out" }, 4.85)
    .to(".ltr--m", { y: 0, rotate: 0, duration: 0.38, ease: "back.out(2)" }, 5.03)
    .to(".ltr--i", { y: -8, duration: 0.18, ease: "power2.out" }, 5.1)
    .to(".ltr--i", { y: 0, duration: 0.34, ease: "back.out(2)" }, 5.28)
    .to(playheadDot, { scale: 1.24, svgOrigin: "0 0", duration: 0.16, ease: "power2.out" }, 5.1)
    .to(playheadDot, { scale: 1, svgOrigin: "0 0", duration: 0.28, ease: "back.out(2)" }, 5.26)
    .to(khalidEyes, { scaleY: 0.08, svgOrigin: "72.5 64", duration: 0.07, ease: "power1.inOut", repeat: 1, yoyo: true }, 5.55);

  const idleOutline = gsap.timeline({ paused: true });
  idleOutline.to(olLetters, {
    y: -2.8,
    duration: 2.3,
    ease: "sine.inOut",
    stagger: { each: 0.16, repeat: -1, yoyo: true },
  }, 0);

  function stopIdle() {
    idleColor.pause(0);
    idleOutline.pause(0);
    gsap.set(colorLetters, { x: 0, y: 0, scale: 1, scaleX: 1, scaleY: 1, rotate: 0, rotateY: 0, clearProps: "zIndex" });
    gsap.set(fish, { y: "-2%" });
    gsap.set(tCells, { x: 0, y: 0, scale: 1, scaleX: 1, scaleY: 1, rotate: 0, opacity: 1 });
    gsap.set(lowerChars, { y: 0, scaleX: 1, scaleY: 1, rotate: 0, rotateY: 0 });
    gsap.set(playheadDot, { scale: 1, svgOrigin: "0 0" });
    gsap.set(khalidEyes, { scaleY: 1, svgOrigin: "72.5 64" });
  }

  // Gentle continuous ambient particle drift around hero perimeter
  if (!reducedMotion.matches) {
    ambientSparks.forEach((spark, i) => {
      gsap.to(spark, {
        y: i % 2 === 0 ? -9 : 8,
        rotate: i % 2 === 0 ? "+=26" : "-=22",
        opacity: i % 2 === 0 ? 0.52 : 0.2,
        duration: 4.2 + i * 0.55,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        delay: i * 0.4,
      });
    });
  }

  const allAnimated = [
    ".lockup--color",
    ...colorLetters,
    ...tCells,
    squiggle,
    lowerDesigner,
    ...lowerChars,
    ...olLetters,
    capsWrap,
    capsDesigner,
    ...capsChars,
    selbox,
    selCursor,
    oWire,
    ...glyphs,
  ];

  function snapToColor() {
    stopIdle();
    gsap.killTweensOf(allAnimated);
    gsap.set(".lockup--color", { scale: 1 });
    gsap.set(colorLetters, { x: 0, y: 0, scale: 1, scaleX: 1, scaleY: 1, rotate: 0, rotateY: 0, opacity: 1, clearProps: "zIndex" });
    gsap.set(fish, { y: "-2%" });
    gsap.set(tCells, { x: 0, y: 0, scale: 1, scaleX: 1, scaleY: 1, rotate: 0, opacity: 1 });
    gsap.set(squiggle, { strokeDashoffset: 0 });
    gsap.set(lowerDesigner, { yPercent: 0, opacity: 1 });
    gsap.set(lowerChars, { opacity: 1, y: 0, scaleX: 1, scaleY: 1, rotate: 0, rotateY: 0, clipPath: "none" });
    gsap.set(oWire, { opacity: 0, scale: 1 });
    gsap.set(olLetters, { x: 0, y: 0, scale: 1, rotate: 0, opacity: 0 });
    gsap.set(capsWrap, { scale: 1, transformOrigin: "left top" });
    gsap.set(capsDesigner, { yPercent: 100, opacity: 0 });
    gsap.set(capsChars, { x: 0, y: 0, rotate: 0, opacity: 1 });
    gsap.set(selbox, { scaleX: 1, scaleY: 1, scale: 1, opacity: 0 });
    gsap.set(selCursor, { x: 0, y: 0, scale: 1, opacity: 0 });
    gsap.set(glyphs, { opacity: 0, scale: 0.6 });
  }

  function snapToOutline() {
    stopIdle();
    gsap.killTweensOf(allAnimated);
    gsap.set(colorLetters, { scale: 0, opacity: 0 });
    gsap.set(lowerDesigner, { yPercent: -115, opacity: 0 });
    gsap.set(oWire, { opacity: 0 });
    gsap.set(olLetters, { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 });
    gsap.set(capsWrap, { scale: 1, transformOrigin: "left top" });
    gsap.set(capsDesigner, { yPercent: 0, opacity: 1 });
    gsap.set(capsChars, { x: 0, y: 0, rotate: 0, opacity: 1 });
    gsap.set(selbox, { opacity: 0 });
    gsap.set(selCursor, { scale: 1, opacity: 0 });
    gsap.set(glyphs, { opacity: 0 });
  }

  // Phase 1 — DECONSTRUCT (colorful -> outline), ~1.65 s (scaled from ~1.25 s)
  let isIntroSequence = false;
  let introCall = null;
  let introReturnCall = null;

  const toOutline = gsap.timeline({
    paused: true,
    defaults: { immediateRender: false },
    onComplete: () => {
      if (current === "outline" && !reducedMotion.matches) {
        idleOutline.restart();
        if (isIntroSequence) {
          isIntroSequence = false;
          introReturnCall = gsap.delayedCall(1.0, () => {
            enterColor();
          });
        }
      }
    },
  });
  toOutline.timeScale(0.76);
  toOutline
    // Reset outline & color prep at t=0 (safe for mid-transition interruptions)
    .set(".lockup--color", { scale: 1 }, 0)
    .set(lowerDesigner, { yPercent: 0, opacity: 1 }, 0)
    .set(lowerChars, { clipPath: "none", opacity: 1, y: 0 }, 0)
    .set(squiggle, { strokeDashoffset: 0 }, 0)
    .set(oWire, { opacity: 0, scale: 1 }, 0)
    .set(capsChars, { x: 0, y: 0, rotate: 0, opacity: 1 }, 0)
    .set(capsWrap, { scale: 0.52, transformOrigin: "left top" }, 0)
    .set(capsDesigner, { yPercent: 105, opacity: 0 }, 0)
    .set(selbox, { scaleX: 1, scaleY: 1, scale: 1, opacity: 0 }, 0)
    .set(selCursor, { x: 34, y: 28, scale: 1.92, opacity: 0 }, 0)
    .set(olLetters, { opacity: 0 }, 0)

    // 0.00-0.10: anticipation spread/jitter
    .to(
      colorLetters,
      {
        x: (i) => (i - 2.5) * 9,
        y: (i) => (i % 2 === 0 ? -5 : 5),
        duration: 0.1,
        ease: "power2.out",
      },
      0
    )

    // 0.10-0.32: colorful shapes shrink out, T shatters, fish swims up-right
    .to(
      ".ltr--m, .ltr--o-box, .ltr--o-face, .ltr--n",
      {
        scale: 0,
        rotate: (i) => [-28, 22, -32, 30][i],
        opacity: 0,
        duration: 0.22,
        stagger: 0.025,
        ease: "power2.in",
      },
      0.1
    )
    .to(
      tCells,
      {
        x: (i, el) => Number(el.dataset.dx),
        y: (i, el) => Number(el.dataset.dy),
        rotate: (i, el) => Number(el.dataset.rot),
        scale: 0,
        opacity: 0,
        duration: 0.26,
        stagger: { amount: 0.08, from: "random" },
        ease: "power2.in",
      },
      0.1
    )
    .to(
      fish,
      {
        x: 56,
        y: -92,
        rotate: 24,
        scale: 0.55,
        opacity: 0,
        duration: 0.34,
        ease: "power2.in",
      },
      0.1
    )
    // Wireframe ring flash where pink ball stood
    .fromTo(
      oWire,
      { opacity: 0, scale: 0.85 },
      { opacity: 0.9, scale: 1.08, duration: 0.14, ease: "power2.out" },
      0.16
    )
    .to(oWire, { opacity: 0, scale: 0.5, duration: 0.16, ease: "power2.in" }, 0.32)

    // Decorative vector-editor glyphs flash in and fade
    .fromTo(
      glyphs,
      { opacity: 0, scale: 0.5, y: 8 },
      { opacity: 0.9, scale: 1, y: 0, duration: 0.22, stagger: 0.04, ease: "back.out(2)" },
      0.26
    )
    .to(glyphs, { opacity: 0, scale: 0.6, duration: 0.22, ease: "power2.in" }, 0.96)

    // 0.24-0.46: vertical masked slide swap designer -> small DESIGNER + violet selection box
    .to(
      lowerDesigner,
      { yPercent: -115, opacity: 0, duration: 0.22, ease: "power3.in" },
      0.24
    )
    .to(
      capsDesigner,
      { yPercent: 0, opacity: 1, duration: 0.16, ease: "power3.out" },
      0.28
    )
    .to(
      selbox,
      { opacity: 1, duration: 0.16, ease: "power2.out" },
      0.28
    )
    // Cursor glides onto bottom-right handle of the small box
    .to(
      selCursor,
      { x: 0, y: 0, opacity: 1, duration: 0.18, ease: "power2.out" },
      0.28
    )

    // 0.45-1.22: outline MOTION letters pop in scattered and settle with overshoot
    .fromTo(
      olLetters,
      {
        x: (i) => scatterIn[i].x,
        y: (i) => scatterIn[i].y,
        rotate: (i) => scatterIn[i].rotate,
        scale: 0.72,
        opacity: 0,
      },
      {
        x: 0,
        y: 0,
        rotate: 0,
        scale: 1,
        opacity: 1,
        duration: 0.58,
        stagger: 0.06,
        ease: "back.out(1.7)",
      },
      0.45
    )

    // 0.46-0.92: cursor drags bottom-right handle from 52% -> 100% full size
    // Counter-scale cursor (1.92 -> 1) so the arrow stays constant visual size while locked to handle
    .to(
      capsWrap,
      { scale: 1, duration: 0.46, ease: "power3.inOut" },
      0.46
    )
    .to(
      selCursor,
      { scale: 1, duration: 0.46, ease: "power3.inOut" },
      0.46
    )

    // 0.96-1.18: cursor releases handle & selection box fades out
    .to(
      selCursor,
      { x: 18, y: 14, opacity: 0, duration: 0.2, ease: "power2.in" },
      0.96
    )
    .to(
      selbox,
      { opacity: 0, duration: 0.22, ease: "power2.in" },
      0.96
    );

  // Phase 2 — RECONSTRUCT (outline -> colorful), ~2.7 s (scaled from ~2.15 s)
  const toColor = gsap.timeline({
    paused: true,
    defaults: { immediateRender: false },
    onComplete: () => {
      if (current === "color" && !reducedMotion.matches) {
        idleColor.invalidate().restart();
      }
    },
  });
  toColor.timeScale(0.8);
  toColor
    .set(oWire, { opacity: 0, scale: 1 }, 0)
    .set(lowerDesigner, { yPercent: 0, opacity: 1 }, 0)
    .set(lowerChars, { clipPath: "inset(-10% 100% -40% 0)", opacity: 1, y: 0 }, 0)
    .set(squiggle, { strokeDashoffset: squiggleLen }, 0)
    .set(capsWrap, { scale: 1, transformOrigin: "left top" }, 0)
    .set(selbox, { opacity: 0 }, 0)
    .set(selCursor, { opacity: 0 }, 0)
    .set(glyphs, { opacity: 0 }, 0)

    // 0.00-0.58: outline letters flip/rotate (M flips ~180°) and drift up-left
    .to(
      olLetters,
      {
        rotate: (i) => scatterOut[i].rotate,
        x: (i) => scatterOut[i].x,
        y: (i) => scatterOut[i].y,
        scale: 0.35,
        opacity: 0,
        duration: 0.46,
        stagger: 0.045,
        ease: "power2.in",
      },
      0
    )

    // 0.60-1.15: colored pieces pop back in with overshoot
    .fromTo(
      ".ltr--m",
      { x: 0, y: 0, scale: 0, rotate: -26, opacity: 0 },
      { scale: 1, rotate: 0, opacity: 1, duration: 0.48, ease: "back.out(1.8)" },
      0.62
    )
    .fromTo(
      ".ltr--o-box",
      { x: 0, y: 0, scale: 0, rotate: 24, opacity: 0 },
      { scale: 1, rotate: 0, opacity: 1, duration: 0.46, ease: "back.out(1.8)" },
      0.7
    )
    .fromTo(
      ".ltr--o-face",
      { x: 0, y: 0, scale: 0, rotate: -20, opacity: 0 },
      { scale: 1, rotate: 0, opacity: 1, duration: 0.48, ease: "back.out(1.9)" },
      0.76
    )
    .set(".ltr--t", { x: 0, y: 0, scale: 1, scaleX: 1, scaleY: 1, rotate: 0, opacity: 1 }, 0.72)
    .fromTo(
      tCells,
      {
        x: 0,
        y: -110,
        rotate: 0,
        scale: 1,
        opacity: 0,
      },
      {
        x: 0,
        y: 0,
        rotate: 0,
        scale: 1,
        opacity: 1,
        duration: 0.34,
        stagger: { amount: 0.22, from: "end" },
        ease: "power3.in",
      },
      0.7
    )
    .to(".ltr--t", { scaleY: 0.92, scaleX: 1.07, transformOrigin: "50% 100%", duration: 0.08, ease: "power2.out" }, 1.24)
    .to(".ltr--t", { scaleY: 1, scaleX: 1, duration: 0.26, ease: "back.out(2.4)" }, 1.32)
    .fromTo(
      fish,
      { x: 24, y: -38, scale: 0, rotate: 18, opacity: 0 },
      { x: 0, y: "-2%", scale: 1, rotate: 0, opacity: 1, duration: 0.48, ease: "back.out(1.6)" },
      0.82
    )
    // Lime N draws in as a stroke
    .set(".ltr--n", { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }, 0.86)
    .to(
      squiggle,
      { strokeDashoffset: 0, duration: 0.52, ease: "power2.out" },
      0.88
    )

    // 1.05-1.55: DESIGNER letters scramble/exit left -> right, lowercase designer wipes in
    .to(
      capsChars,
      {
        x: -14,
        y: (i) => (i % 2 === 0 ? -18 : 16),
        rotate: (i) => (i % 2 === 0 ? -18 : 22),
        opacity: 0,
        duration: 0.28,
        stagger: { each: 0.032, from: "start" },
        ease: "power2.in",
      },
      1.02
    )
    .to(capsDesigner, { opacity: 0, duration: 0.08 }, 1.48)
    .to(
      lowerChars,
      {
        clipPath: "inset(-10% 0% -40% 0)",
        duration: 0.3,
        stagger: 0.045,
        ease: "power2.out",
      },
      1.12
    )
    .set(lowerChars, { clipPath: "none" }, 1.75)

    // 1.55-2.15: subtle elastic settle
    .fromTo(
      ".lockup--color",
      { scale: 1.025 },
      { scale: 1, duration: 0.6, ease: "elastic.out(1, 0.6)" },
      1.55
    );

  // Play the cursor-resize deconstruct (toOutline) automatically on load, hold 1s, then reconstruct to color + vignette
  let current = "color";
  snapToColor();
  if (!reducedMotion.matches) {
    isIntroSequence = true;
    current = "outline";
    hero.setAttribute("aria-pressed", "true");
    introCall = gsap.delayedCall(0.2, () => {
      toOutline.invalidate().restart();
    });
  }

  function clearIntroTimers() {
    isIntroSequence = false;
    if (introCall) {
      introCall.kill();
      introCall = null;
    }
    if (introReturnCall) {
      introReturnCall.kill();
      introReturnCall = null;
    }
  }

  // Clean state machine handling mid-transition interruptions
  function enterOutline() {
    if (current === "outline") return;
    current = "outline";
    hero.setAttribute("aria-pressed", "true");
    clearIntroTimers();
    stopIdle();
    if (reducedMotion.matches) {
      snapToOutline();
      return;
    }
    toColor.pause();
    toOutline.invalidate().restart();
  }

  function enterColor() {
    if (current === "color") return;
    current = "color";
    hero.setAttribute("aria-pressed", "false");
    clearIntroTimers();
    stopIdle();
    if (reducedMotion.matches) {
      snapToColor();
      return;
    }
    toOutline.pause();
    toColor.invalidate().restart();
  }

  // Hover triggers (desktop mouse)
  hero.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse" || e.pointerType === "pen") {
      enterOutline();
    }
  });
  hero.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "mouse" || e.pointerType === "pen") {
      enterColor();
    }
  });

  // Click/tap & keyboard toggle
  hero.addEventListener("click", () => {
    if (current === "color") enterOutline();
    else enterColor();
  });

  // Top-left KB logo -> artistic morph into "motion" on hover/focus
  const logoMark = document.getElementById("logo-mark");
  const kbK = document.querySelector(".kb-k");
  const kbB = document.querySelector(".kb-b");
  const kbSpark = document.querySelector(".kb-spark");
  const logoLetters = gsap.utils.toArray(".logo-motion .lm");
  const logoUnderline = document.querySelector(".logo-underline");

  if (logoMark && logoUnderline) {
    const lineLen = logoUnderline.getTotalLength();
    gsap.set(logoUnderline, {
      strokeDasharray: lineLen,
      strokeDashoffset: lineLen,
    });
    gsap.set(kbSpark, { scale: 0, opacity: 0, x: 0, rotate: 0, svgOrigin: "0 0" });
    gsap.set(logoLetters, { opacity: 0 });

    const logoTl = gsap.timeline({ paused: true });
    logoTl
      .to(
        kbK,
        {
          x: -6,
          rotate: -18,
          scale: 0.35,
          opacity: 0,
          svgOrigin: "17 19",
          duration: 0.22,
          ease: "power2.in",
        },
        0
      )
      .to(
        kbB,
        {
          x: 10,
          rotate: 90,
          scale: 0.35,
          opacity: 0,
          svgOrigin: "45 19",
          duration: 0.22,
          ease: "power2.in",
        },
        0
      )
      // Keyframe diamond pops from KB center and zips rightward across the word
      .fromTo(
        kbSpark,
        { scale: 0, opacity: 0, x: 0, rotate: 0, svgOrigin: "0 0" },
        { scale: 1.25, opacity: 1, rotate: 180, duration: 0.14, ease: "back.out(2)" },
        0.06
      )
      .to(
        kbSpark,
        { x: 78, rotate: 360, duration: 0.42, ease: "power2.inOut" },
        0.08
      )
      .to(
        kbSpark,
        { scale: 0, opacity: 0, duration: 0.14, ease: "power2.in" },
        0.44
      )
      // "motion" letters unfold with kinetic stagger from KB origin
      .fromTo(
        logoLetters,
        {
          x: -14,
          y: (i) => (i % 2 === 0 ? -8 : 8),
          rotate: (i) => (i % 2 === 0 ? -16 : 16),
          scale: 0.4,
          opacity: 0,
        },
        {
          x: 0,
          y: 0,
          rotate: 0,
          scale: 1,
          opacity: 1,
          duration: 0.36,
          stagger: 0.04,
          ease: "back.out(1.8)",
        },
        0.16
      )
      // Gradient motion-path underline draws in beneath "motion"
      .to(
        logoUnderline,
        { strokeDashoffset: 0, duration: 0.34, ease: "power2.out" },
        0.26
      );

    logoMark.addEventListener("pointerenter", () => {
      if (reducedMotion.matches) {
        logoTl.progress(1);
      } else {
        logoTl.play();
      }
    });
    logoMark.addEventListener("pointerleave", () => {
      if (reducedMotion.matches) {
        logoTl.progress(0);
      } else {
        logoTl.reverse();
      }
    });
    logoMark.addEventListener("focus", () => {
      if (reducedMotion.matches) logoTl.progress(1);
      else logoTl.play();
    });
    logoMark.addEventListener("blur", () => {
      if (reducedMotion.matches) logoTl.progress(0);
      else logoTl.reverse();
    });
  }

  // Bottom 3-row Stretched Type Repeater (layout-push horizontal stretch + alternating scroll + click-friendly hover)
  const stripeRepeater = document.getElementById("stripe-repeater");
  if (stripeRepeater) {
    // Double-wrap every non-space character so actual layout width pushes neighbors aside while inner glyph stretches
    const labelNodes = stripeRepeater.querySelectorAll(
      ".stripe-track__group > span:not(.sr-sep), .stripe-track__group > a.sr-link"
    );
    labelNodes.forEach((node) => {
      const text = node.textContent;
      node.textContent = "";
      for (const ch of text) {
        if (ch === " ") {
          const sp = document.createElement("span");
          sp.className = "sr-sp";
          sp.textContent = "\u00A0";
          node.appendChild(sp);
        } else {
          const outer = document.createElement("span");
          outer.className = "sr-ch";
          const inner = document.createElement("span");
          inner.className = "sr-ch__inner";
          inner.textContent = ch;
          outer.appendChild(inner);
          node.appendChild(outer);
        }
      }
    });

    if (!reducedMotion.matches) {
      const row1 = stripeRepeater.querySelector(".stripe-row--1 .stripe-track");
      const row2 = stripeRepeater.querySelector(".stripe-row--2 .stripe-track");
      const row3 = stripeRepeater.querySelector(".stripe-row--3 .stripe-track");

      const t1 = gsap.fromTo(
        row1,
        { xPercent: 0 },
        { xPercent: -50, duration: 30, ease: "none", repeat: -1 }
      );
      const t2 = gsap.fromTo(
        row2,
        { xPercent: -50 },
        { xPercent: 0, duration: 24, ease: "none", repeat: -1 }
      );
      const t3 = gsap.fromTo(
        row3,
        { xPercent: 0 },
        { xPercent: -50, duration: 27, ease: "none", repeat: -1 }
      );

      const stripeTweens = [t1, t2, t3];

      // Smoothly slow scrolling on hover so links are easy to read and click
      stripeRepeater.addEventListener("pointerenter", () => {
        stripeTweens.forEach((tw) =>
          gsap.to(tw, { timeScale: 0.22, duration: 0.35, ease: "power2.out" })
        );
      });

      stripeRepeater.addEventListener("pointerleave", () => {
        stripeTweens.forEach((tw) =>
          gsap.to(tw, { timeScale: 1, duration: 0.45, ease: "power2.out" })
        );
      });

      // Measure natural letter widths after webfonts load, then run synchronized stretched-type timelines
      const startStretchRepeater = () => {
        const stretchFactor = 3.4;
        const rows = [row1, row2, row3];

        rows.forEach((row, rowIdx) => {
          const groups = row.querySelectorAll(".stripe-track__group");
          if (groups.length < 2) return;
          const charsA = Array.from(groups[0].querySelectorAll(".sr-ch"));
          const charsB = Array.from(groups[1].querySelectorAll(".sr-ch"));

          // Measure base widths once and lock explicit width on each wrapper
          const baseWidths = charsA.map((el) => el.getBoundingClientRect().width);
          charsA.forEach((el, i) => {
            el.style.width = `${baseWidths[i]}px`;
            if (charsB[i]) charsB[i].style.width = `${baseWidths[i]}px`;
          });

          // Group letters into repeating 4-beat phases (every 8th char per phase)
          // so every visible word has ONE letter stretch wide (pushing normal neighbors aside)
          // while the next letter in the word takes its turn next
          const cycle = 8;
          const phaseOffsets = [0, 2, 4, 6];
          const stretchTl = gsap.timeline({
            repeat: -1,
            delay: rowIdx * 0.55,
          });

          phaseOffsets.forEach((offset, seqIdx) => {
            const outers = [];
            const inners = [];
            const targetW1 = [];
            const targetW0 = [];

            for (let i = offset; i < charsA.length; i += cycle) {
              if (charsB[i] && baseWidths[i] > 2) {
                outers.push(charsA[i], charsB[i]);
                inners.push(charsA[i].firstElementChild, charsB[i].firstElementChild);
                const w0 = baseWidths[i];
                const w1 = w0 * stretchFactor;
                targetW0.push(w0, w0);
                targetW1.push(w1, w1);
              }
            }
            if (!outers.length) return;

            const pos = seqIdx === 0 ? 0 : "-=0.45";

            stretchTl
              .to(
                outers,
                {
                  width: (k) => targetW1[k],
                  duration: 0.85,
                  ease: "power2.inOut",
                },
                pos
              )
              .to(
                inners,
                {
                  scaleX: stretchFactor,
                  duration: 0.85,
                  ease: "power2.inOut",
                },
                "<"
              )
              .to(
                outers,
                {
                  width: (k) => targetW0[k],
                  duration: 0.85,
                  ease: "power2.inOut",
                },
                "+=0.18"
              )
              .to(
                inners,
                {
                  scaleX: 1,
                  duration: 0.85,
                  ease: "power2.inOut",
                },
                "<"
              );
          });
        });
      };

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(startStretchRepeater);
      } else {
        startStretchRepeater();
      }
    }
  }

  // --- SELECTED WORK SECTION (Vimeo projects + filters + lazy thumbnails + lightbox) ---
  const PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};
  const WORK_PROJECTS = PORTFOLIO_DATA.projects || [];

  const workGrid = document.getElementById("work-grid");
  const workCount = document.getElementById("work-count");
  const filterButtons = Array.from(document.querySelectorAll(".filter-tab"));
  const workCursor = document.getElementById("work-cursor");
  const videoModal = document.getElementById("video-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalSub = document.getElementById("modal-sub");
  const modalExt = document.getElementById("modal-ext");
  const modalStage = document.getElementById("modal-stage");
  const modalPrev = document.getElementById("modal-prev");
  const modalNext = document.getElementById("modal-next");

  const thumbCache = new Map();
  let activeFilter = "all";
  let visibleList = WORK_PROJECTS.slice();
  let activeIndex = -1;

  // Bug-proof kinetic viewfinder reticle play cursor tracking (desktop fine pointer only)
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  let cursorXTo = null;
  let cursorYTo = null;
  let cursorVisible = false;

  function showWorkCursor(e) {
    if (!workCursor || !finePointer.matches) return;
    if (!cursorVisible && e) {
      gsap.set(workCursor, { x: e.clientX, y: e.clientY });
    }
    cursorVisible = true;
    gsap.killTweensOf(workCursor, "opacity,scale");
    gsap.to(workCursor, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)" });
  }

  function hideWorkCursor() {
    if (!workCursor || !finePointer.matches) return;
    cursorVisible = false;
    gsap.killTweensOf(workCursor, "opacity,scale");
    gsap.to(workCursor, { opacity: 0, scale: 0.6, duration: 0.14, ease: "power2.in" });
  }

  if (workCursor && finePointer.matches) {
    gsap.set(workCursor, { xPercent: -50, yPercent: -50, scale: 0.6, opacity: 0 });
    cursorXTo = gsap.quickTo(workCursor, "x", { duration: 0.14, ease: "power3.out" });
    cursorYTo = gsap.quickTo(workCursor, "y", { duration: 0.14, ease: "power3.out" });

    window.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      cursorXTo(e.clientX);
      cursorYTo(e.clientY);
      // Hard guard: never let cursor wander outside a .work-card
      if (cursorVisible && (!e.target || !e.target.closest(".work-card"))) {
        hideWorkCursor();
      }
    });
    window.addEventListener("scroll", hideWorkCursor, { passive: true });
    document.addEventListener("pointerleave", hideWorkCursor);
    window.addEventListener("blur", hideWorkCursor);
    window.addEventListener("pointerdown", () => {
      if (cursorVisible) gsap.to(workCursor, { scale: 0.85, duration: 0.1, ease: "power2.out" });
    });
    window.addEventListener("pointerup", () => {
      if (cursorVisible) gsap.to(workCursor, { scale: 1, duration: 0.16, ease: "back.out(2)" });
    });
  }

  function fetchVimeoThumb(project, thumbEl, imgEl) {
    const applyThumb = (url) => {
      if (!url) return;
      imgEl.onload = () => {
        imgEl.classList.add("is-loaded");
        thumbEl.classList.add("has-thumb");
      };
      imgEl.src = url;
    };

    if (thumbCache.has(project.id)) {
      applyThumb(thumbCache.get(project.id));
      return;
    }

    const vimeoUrl = encodeURIComponent(`https://vimeo.com/${project.id}`);
    fetch(`https://vimeo.com/api/oembed.json?url=${vimeoUrl}&width=960`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.thumbnail_url) {
          thumbCache.set(project.id, data.thumbnail_url);
          applyThumb(data.thumbnail_url);
        }
      })
      .catch(() => {
        // Graceful fallback gradient + title stays visible
      });
  }

  // Precompute crisp 35x9 pixel-art mosaic spelling "BKDESIGN" once for 60fps canvas rendering
  const PIXEL_FONT = PORTFOLIO_DATA.pixelFont || {};
  const MOSAIC_COLS = 35;
  const MOSAIC_ROWS = 9;
  const MOSAIC_CELL_SIZE = 10;
  const MOSAIC_GAP = 1;
  const MOSAIC_CELLS = [];

  (function initMosaicCells() {
    const word = "BKDESIGN";
    const startCol = 2;
    const startRow = 2;
    const letterMap = new Map();

    for (let li = 0; li < word.length; li++) {
      const glyph = PIXEL_FONT[word[li]];
      if (!glyph) continue;
      const cOffset = startCol + li * 4;
      for (let gr = 0; gr < 5; gr++) {
        for (let gc = 0; gc < 3; gc++) {
          if (glyph[gr][gc] === "1") {
            const key = `${startRow + gr},${cOffset + gc}`;
            if (li < 2) {
              letterMap.set(key, "bk");
            } else {
              letterMap.set(key, gr % 2 === 1 ? "design-alt" : "design");
            }
          }
        }
      }
    }

    const halfC = (MOSAIC_COLS - 1) / 2;
    const halfR = (MOSAIC_ROWS - 1) / 2;
    const maxDist = Math.hypot(halfC, halfR);

    for (let r = 0; r < MOSAIC_ROWS; r++) {
      for (let c = 0; c < MOSAIC_COLS; c++) {
        const hit = letterMap.get(`${r},${c}`);
        const distNorm = Math.hypot(c - halfC, r - halfR) / maxDist;
        // Deterministic pseudo-random peel order (0..1)
        const rand = Math.abs(Math.sin((r * 37.7 + c * 91.3) * 1.13)) % 1;

        let color;
        let maxAlpha;
        let inDelay;
        if (hit === "bk") {
          color = "#FFB800";
          maxAlpha = 1;
          inDelay = 0.04 + distNorm * 0.14;
        } else if (hit === "design") {
          color = "#FFFDF9";
          maxAlpha = 1;
          inDelay = 0.04 + distNorm * 0.14;
        } else if (hit === "design-alt") {
          color = "#B47BFF";
          maxAlpha = 1;
          inDelay = 0.04 + distNorm * 0.14;
        } else {
          color = (r + c * 3) % 3 === 0 ? "#201A33" : "#0D0D11";
          maxAlpha = 0.8;
          inDelay = (1 - distNorm) * 0.14;
        }

        MOSAIC_CELLS.push({
          x: c * MOSAIC_CELL_SIZE,
          y: r * MOSAIC_CELL_SIZE,
          color,
          maxAlpha,
          inDelay,
          outDelay: 0.48 + rand * 0.28,
        });
      }
    }
  })();

  function drawMosaicFrame(ctx, w, h, t) {
    ctx.clearRect(0, 0, w, h);
    const drawSize = MOSAIC_CELL_SIZE - MOSAIC_GAP;

    for (let i = 0; i < MOSAIC_CELLS.length; i++) {
      const cell = MOSAIC_CELLS[i];
      let alpha = 0;
      let scale = 1;

      if (t < cell.inDelay) {
        continue;
      } else if (t < cell.inDelay + 0.14) {
        const p = (t - cell.inDelay) / 0.14;
        alpha = cell.maxAlpha * p;
        scale = 0.6 + 0.4 * p;
      } else if (t < cell.outDelay) {
        alpha = cell.maxAlpha;
        scale = 1;
      } else if (t < cell.outDelay + 0.22) {
        const p = (t - cell.outDelay) / 0.22;
        alpha = cell.maxAlpha * (1 - p);
        scale = 1 - 0.55 * p;
      } else {
        continue;
      }

      if (alpha <= 0.01) continue;
      const sz = drawSize * scale;
      const offset = (drawSize - sz) * 0.5;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = cell.color;
      ctx.fillRect(cell.x + offset, cell.y + offset, sz, sz);
    }
    ctx.globalAlpha = 1;
  }

  // Zero-DOM-mutation canvas mosaic burst (< 0.3ms/frame)
  function triggerMosaic(thumbEl) {
    if (reducedMotion.matches || !thumbEl) return;
    const canvas = thumbEl.querySelector(".mosaic-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (thumbEl._mosaicTween) thumbEl._mosaicTween.kill();
    const proxy = { t: 0 };
    thumbEl._mosaicTween = gsap.to(proxy, {
      t: 1,
      duration: 0.9,
      ease: "none",
      onUpdate: () => drawMosaicFrame(ctx, canvas.width, canvas.height, proxy.t),
      onComplete: () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        thumbEl._mosaicTween = null;
      },
    });
  }

  let mobileMosaicObserver = null;
  let mobileScrollSettleTimer = null;
  let mobilePendingThumbs = new Set();
  const mobilePlayedThumbs = new WeakSet();

  function clearMobileMosaic() {
    if (mobileMosaicObserver) {
      mobileMosaicObserver.disconnect();
      mobileMosaicObserver = null;
    }
    if (mobileScrollSettleTimer) {
      window.clearTimeout(mobileScrollSettleTimer);
      mobileScrollSettleTimer = null;
    }
    mobilePendingThumbs.clear();
  }

  // Trigger at most ONE settled visible card after mobile scroll stops (locked 60fps scroll)
  function flushSettledMobileMosaic() {
    if (!mobilePendingThumbs.size) return;
    const vh = window.innerHeight * 0.5;
    let best = null;
    let bestDist = Infinity;

    mobilePendingThumbs.forEach((thumb) => {
      if (mobilePlayedThumbs.has(thumb)) {
        mobilePendingThumbs.delete(thumb);
        return;
      }
      const rect = thumb.getBoundingClientRect();
      const dist = Math.abs(rect.top + rect.height * 0.5 - vh);
      if (dist < bestDist) {
        bestDist = dist;
        best = thumb;
      }
    });

    if (best) {
      mobilePlayedThumbs.add(best);
      mobilePendingThumbs.delete(best);
      triggerMosaic(best);
    }
  }

  if (!finePointer.matches && !reducedMotion.matches) {
    window.addEventListener(
      "scroll",
      () => {
        if (mobileScrollSettleTimer) window.clearTimeout(mobileScrollSettleTimer);
        mobileScrollSettleTimer = window.setTimeout(flushSettledMobileMosaic, 180);
      },
      { passive: true }
    );
  }

  // Rhythmic 12-col asymmetric editorial layout classes
  function getCardLayoutClass(filter, idx) {
    if (filter === "all" && idx === 0) return "work-card--hero";
    const pos = filter === "all" ? idx - 1 : idx;
    const cycle = pos % 6;
    if (cycle === 0) return "work-card--span-7";
    if (cycle === 1) return "work-card--span-5 work-card--offset";
    if (cycle === 2) return "work-card--span-5 work-card--offset";
    if (cycle === 3) return "work-card--span-7";
    return "work-card--span-6";
  }

  function renderWorkGrid(filter = "all") {
    activeFilter = filter;
    hideWorkCursor();
    clearMobileMosaic();
    visibleList =
      filter === "all"
        ? WORK_PROJECTS.slice()
        : WORK_PROJECTS.filter((p) => p.category === filter);

    if (workCount) {
      workCount.textContent = String(visibleList.length).padStart(2, "0");
    }
    if (!workGrid) return;

    workGrid.innerHTML = "";
    const cards = [];

    visibleList.forEach((project, idx) => {
      const num = String(idx + 1).padStart(2, "0");
      const layoutCls = getCardLayoutClass(filter, idx);
      const isHero = layoutCls.includes("work-card--hero");

      const card = document.createElement("button");
      card.type = "button";
      card.className = `work-card ${layoutCls}`;
      card.setAttribute("aria-label", `Play ${project.title} (${project.duration})`);

      card.innerHTML = `
        <div class="work-thumb">
          <div class="work-thumb__fallback" aria-hidden="true">${project.title}</div>
          <img class="work-thumb__img" alt="${project.title} video thumbnail" loading="lazy" decoding="async" />
          <canvas class="mosaic-canvas" width="350" height="90" aria-hidden="true"></canvas>
          <div class="work-thumb__scrim" aria-hidden="true"></div>
          ${isHero ? `<span class="work-thumb__top-badge" aria-hidden="true">FEATURED</span>` : ""}
          <div class="work-thumb__badges">
            <span class="badge-duration">${project.duration}</span>
          </div>
          <div class="scrub-bar" aria-hidden="true">
            <div class="scrub-fill"><span class="scrub-head"></span></div>
          </div>
          <div class="card-selbox" aria-hidden="true">
            <span class="ch ch--tl"></span>
            <span class="ch ch--tr"></span>
            <span class="ch ch--bl"></span>
            <span class="ch ch--br"></span>
          </div>
        </div>
        <div class="work-meta">
          <div class="work-meta__left">
            <span class="work-idx">${num}</span>
            <span class="work-title">${project.title}</span>
          </div>
          <span class="work-tag">${project.category} · ${project.date}</span>
        </div>
      `;

      const thumbEl = card.querySelector(".work-thumb");
      const imgEl = card.querySelector(".work-thumb__img");
      const scrubFill = card.querySelector(".scrub-fill");
      fetchVimeoThumb(project, thumbEl, imgEl);

      // Desktop hover: canvas mosaic reveal + timeline playhead scrub + viewfinder cursor
      let scrubTween = null;
      card.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "mouse") {
          showWorkCursor(e);
          triggerMosaic(thumbEl);
        }
        if (!reducedMotion.matches && scrubFill) {
          if (scrubTween) scrubTween.kill();
          scrubTween = gsap.fromTo(
            scrubFill,
            { width: "0%" },
            { width: "100%", duration: 2.8, ease: "none", repeat: -1 }
          );
        }
      });
      card.addEventListener("pointerleave", () => {
        hideWorkCursor();
        if (scrubTween) {
          scrubTween.kill();
          scrubTween = null;
        }
        if (scrubFill) gsap.to(scrubFill, { width: "0%", duration: 0.2, ease: "power2.out" });
      });

      card.addEventListener("click", () => {
        hideWorkCursor();
        openModal(idx);
      });
      workGrid.appendChild(card);
      cards.push(card);
    });

    // Mobile/touch: play mosaic ONCE per card after scroll settles (no concurrent intervals)
    if (!finePointer.matches && !reducedMotion.matches && "IntersectionObserver" in window) {
      mobileMosaicObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const thumb = entry.target.querySelector(".work-thumb");
            if (!thumb) return;
            if (entry.isIntersecting && !mobilePlayedThumbs.has(thumb)) {
              mobilePendingThumbs.add(thumb);
            } else {
              mobilePendingThumbs.delete(thumb);
            }
          });
          if (mobileScrollSettleTimer) window.clearTimeout(mobileScrollSettleTimer);
          mobileScrollSettleTimer = window.setTimeout(flushSettledMobileMosaic, 180);
        },
        { threshold: 0.4 }
      );
      cards.forEach((card) => mobileMosaicObserver.observe(card));
    }

    if (!reducedMotion.matches && cards.length) {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.48, stagger: 0.045, ease: "power2.out" }
      );
    }
  }

  function loadModalProject(index) {
    if (!visibleList.length || !videoModal) return;
    activeIndex = (index + visibleList.length) % visibleList.length;
    const project = visibleList[activeIndex];
    const modalCounter = document.getElementById("modal-counter");
    const dockExt = document.getElementById("dock-ext");
    const cur = String(activeIndex + 1).padStart(2, "0");
    const tot = String(visibleList.length).padStart(2, "0");
    if (modalCounter) modalCounter.textContent = `${cur} / ${tot}`;
    modalTitle.textContent = project.title;
    modalSub.textContent = `${project.category} · ${project.date} · ${project.duration}`;
    modalExt.href = `https://vimeo.com/${project.id}`;
    if (dockExt) dockExt.href = `https://vimeo.com/${project.id}`;
    modalStage.innerHTML = `<iframe src="https://player.vimeo.com/video/${project.id}?autoplay=1&color=FFB800&title=0&byline=0&portrait=0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${project.title}"></iframe>`;
  }

  function openModal(index) {
    if (!videoModal) return;
    loadModalProject(index);
    videoModal.classList.add("is-open");
    videoModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!videoModal) return;
    videoModal.classList.remove("is-open");
    videoModal.setAttribute("aria-hidden", "true");
    modalStage.innerHTML = "";
    document.body.style.overflow = "";
    activeIndex = -1;
  }

  const filterIndicator = document.getElementById("filter-indicator");

  function moveFilterIndicator(btn, immediate = false) {
    if (!filterIndicator || !btn) return;
    const target = {
      x: btn.offsetLeft,
      y: btn.offsetTop,
      width: btn.offsetWidth,
      height: btn.offsetHeight,
    };
    if (immediate || reducedMotion.matches) {
      gsap.set(filterIndicator, target);
    } else {
      gsap.to(filterIndicator, {
        ...target,
        duration: 0.38,
        ease: "back.out(1.4)",
      });
    }
  }

  // Mobile Channel Dial controls synced with desktop filterButtons
  const DIAL_ITEMS = filterButtons.map((b) => ({
    filter: b.dataset.filter || "all",
    label: b.childNodes[0].textContent.trim(),
    count: (b.querySelector(".tab-count") || {}).textContent || "",
  }));
  const dialCh = document.getElementById("dial-ch");
  const dialLabel = document.getElementById("dial-label");
  const dialCount = document.getElementById("dial-count");
  const dialPrev = document.getElementById("dial-prev");
  const dialNext = document.getElementById("dial-next");
  const dialScreen = document.querySelector(".dial-screen");
  const dialSegs = Array.from(document.querySelectorAll(".dial-seg"));
  let dialIndex = 0;
  let isSyncingDial = false;

  function syncDialStatic() {
    const item = DIAL_ITEMS[dialIndex];
    if (!item) return;
    if (dialCh) dialCh.textContent = `CH 0${dialIndex + 1}`;
    if (dialLabel) dialLabel.textContent = item.label;
    if (dialCount) dialCount.textContent = item.count;
    dialSegs.forEach((seg, i) => seg.classList.toggle("is-active", i === dialIndex));
  }

  function setDial(nextIndex, dir) {
    if (!DIAL_ITEMS.length) return;
    const wrapped = (nextIndex + DIAL_ITEMS.length) % DIAL_ITEMS.length;
    if (wrapped === dialIndex) return;
    dialIndex = wrapped;
    const item = DIAL_ITEMS[dialIndex];

    isSyncingDial = true;
    filterButtons[dialIndex].click();
    isSyncingDial = false;

    if (dialCh) dialCh.textContent = `CH 0${dialIndex + 1}`;
    if (dialCount) {
      dialCount.textContent = item.count;
      if (!reducedMotion.matches) {
        gsap.fromTo(
          dialCount,
          { scale: 1.25 },
          { scale: 1, duration: 0.3, ease: "back.out(2)" }
        );
      }
    }
    dialSegs.forEach((seg, i) => seg.classList.toggle("is-active", i === dialIndex));

    if (dialLabel) {
      if (reducedMotion.matches) {
        dialLabel.textContent = item.label;
      } else {
        gsap.killTweensOf(dialLabel);
        gsap
          .timeline()
          .to(dialLabel, {
            yPercent: dir > 0 ? -100 : 100,
            opacity: 0,
            duration: 0.16,
            ease: "power2.in",
          })
          .add(() => {
            dialLabel.textContent = item.label;
          })
          .fromTo(
            dialLabel,
            { yPercent: dir > 0 ? 100 : -100, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.24, ease: "back.out(1.6)" }
          );
      }
    }
  }

  filterButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      const nextFilter = btn.dataset.filter || "all";
      if (nextFilter === activeFilter) return;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      moveFilterIndicator(btn);
      renderWorkGrid(nextFilter);
      if (!isSyncingDial) {
        dialIndex = idx;
        syncDialStatic();
      }
    });
  });

  if (dialPrev) dialPrev.addEventListener("click", () => setDial(dialIndex - 1, -1));
  if (dialNext) dialNext.addEventListener("click", () => setDial(dialIndex + 1, 1));
  dialSegs.forEach((seg) => {
    seg.addEventListener("click", () => {
      const targetIdx = Number(seg.dataset.index);
      if (Number.isNaN(targetIdx)) return;
      setDial(targetIdx, targetIdx > dialIndex ? 1 : -1);
    });
  });

  if (dialScreen) {
    let swipeStartX = null;
    dialScreen.addEventListener("pointerdown", (e) => {
      swipeStartX = e.clientX;
    });
    dialScreen.addEventListener("pointerup", (e) => {
      if (swipeStartX === null) return;
      const dx = e.clientX - swipeStartX;
      swipeStartX = null;
      if (Math.abs(dx) > 30) {
        const dir = dx < 0 ? 1 : -1;
        setDial(dialIndex + dir, dir);
      }
    });
    dialScreen.addEventListener("pointercancel", () => {
      swipeStartX = null;
    });
  }

  syncDialStatic();

  window.addEventListener("resize", () => {
    const activeBtn = filterButtons.find((b) => b.classList.contains("is-active"));
    if (activeBtn) moveFilterIndicator(activeBtn, true);
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      const activeBtn = filterButtons.find((b) => b.classList.contains("is-active"));
      if (activeBtn) moveFilterIndicator(activeBtn, true);
    });
  } else {
    const activeBtn = filterButtons.find((b) => b.classList.contains("is-active"));
    if (activeBtn) moveFilterIndicator(activeBtn, true);
  }

  if (videoModal) {
    videoModal.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", closeModal);
    });
    modalPrev.addEventListener("click", () => loadModalProject(activeIndex - 1));
    modalNext.addEventListener("click", () => loadModalProject(activeIndex + 1));
    const dockPrev = document.getElementById("dock-prev");
    const dockNext = document.getElementById("dock-next");
    if (dockPrev) dockPrev.addEventListener("click", () => loadModalProject(activeIndex - 1));
    if (dockNext) dockNext.addEventListener("click", () => loadModalProject(activeIndex + 1));

    window.addEventListener("keydown", (e) => {
      if (!videoModal.classList.contains("is-open")) return;
      if (e.key === "Escape") closeModal();
      else if (e.key === "ArrowLeft") loadModalProject(activeIndex - 1);
      else if (e.key === "ArrowRight") loadModalProject(activeIndex + 1);
    });
  }

  renderWorkGrid("all");

  // --- ABOUT SECTION: Bespoke GSAP motion-design interactions ---
  const aboutSection = document.getElementById("about");
  if (aboutSection && !reducedMotion.matches) {
    const aboutAccent = aboutSection.querySelector(".about-accent");
    const ctaKeyword = aboutSection.querySelector(".cta-keyword");
    const portrait = aboutSection.querySelector(".about-portrait");
    const portraitSelbox = aboutSection.querySelector(".portrait-selbox");
    const sbCard1 = aboutSection.querySelector(".story-card--1");
    const sbCard2 = aboutSection.querySelector(".story-card--2");
    const sbCard3 = aboutSection.querySelector(".story-card--3");
    const sbCurve = aboutSection.querySelector(".sb-curve");
    const sbCurveLen = sbCurve ? sbCurve.getTotalLength() : 0;

    if (sbCurve) {
      gsap.set(sbCurve, { strokeDasharray: sbCurveLen, strokeDashoffset: 0 });
    }

    // Velocity whip-stretch for "fast enough."
    function whipFastEnough() {
      if (!aboutAccent) return;
      gsap.killTweensOf(aboutAccent);
      gsap.fromTo(
        aboutAccent,
        { scaleX: 1.28, skewX: -12 },
        { scaleX: 1, skewX: 0, duration: 0.72, ease: "elastic.out(1, 0.55)" }
      );
    }

    if (aboutAccent) {
      aboutAccent.addEventListener("pointerenter", whipFastEnough);
      aboutAccent.addEventListener("click", whipFastEnough);
    }

    // Kinetic pop for "launch" keyword in CTA
    if (ctaKeyword) {
      ctaKeyword.addEventListener("pointerenter", () => {
        gsap.to(ctaKeyword, { y: -5, scale: 1.06, duration: 0.24, ease: "back.out(2.4)" });
      });
      ctaKeyword.addEventListener("pointerleave", () => {
        gsap.to(ctaKeyword, { y: 0, scale: 1, duration: 0.3, ease: "power2.out" });
      });
    }

    // Subtle tactile nudge on bento list items
    aboutSection.querySelectorAll(".bento-list li").forEach((item) => {
      item.addEventListener("pointerenter", () => {
        gsap.to(item, { x: 6, duration: 0.22, ease: "power2.out" });
      });
      item.addEventListener("pointerleave", () => {
        gsap.to(item, { x: 0, duration: 0.26, ease: "power2.out" });
      });
    });

    // 3D magnetic tilt + selection-box parallax on Khalid's portrait (desktop fine pointer)
    if (portrait && finePointer.matches) {
      const rxTo = gsap.quickTo(portrait, "rotateX", { duration: 0.28, ease: "power3.out" });
      const ryTo = gsap.quickTo(portrait, "rotateY", { duration: 0.28, ease: "power3.out" });
      const bxTo = portraitSelbox ? gsap.quickTo(portraitSelbox, "x", { duration: 0.32, ease: "power3.out" }) : null;
      const byTo = portraitSelbox ? gsap.quickTo(portraitSelbox, "y", { duration: 0.32, ease: "power3.out" }) : null;
      gsap.set(portrait, { transformPerspective: 800 });

      portrait.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const rect = portrait.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        ryTo(px * 18);
        rxTo(-py * 18);
        if (bxTo) bxTo(px * 12);
        if (byTo) byTo(py * 12);
      });

      portrait.addEventListener("pointerleave", () => {
        gsap.to(portrait, { rotateX: 0, rotateY: 0, duration: 0.65, ease: "elastic.out(1, 0.5)" });
        if (portraitSelbox) {
          gsap.to(portraitSelbox, { x: 0, y: 0, duration: 0.65, ease: "elastic.out(1, 0.5)" });
        }
      });
    }

    // Bespoke storyboard icon animations (hover on desktop, tap on mobile)
    function playStory1() {
      if (!sbCard1) return;
      const frames = sbCard1.querySelectorAll(".sb-frame");
      gsap.killTweensOf(frames);
      gsap.fromTo(
        frames,
        { y: -5, scale: 1.08, transformOrigin: "center center" },
        { y: 0, scale: 1, duration: 0.36, stagger: 0.08, ease: "back.out(2)" }
      );
    }

    function playStory2() {
      if (!sbCard2 || !sbCurve) return;
      const kfs = sbCard2.querySelectorAll(".sb-kf");
      gsap.killTweensOf([sbCurve, ...kfs]);
      gsap.fromTo(
        sbCurve,
        { strokeDashoffset: sbCurveLen },
        { strokeDashoffset: 0, duration: 0.55, ease: "power2.out" }
      );
      gsap.fromTo(
        kfs,
        { scale: 0.4, transformOrigin: "center center" },
        { scale: 1, duration: 0.38, stagger: 0.1, ease: "back.out(2.2)" }
      );
    }

    function playStory3() {
      if (!sbCard3) return;
      const ratios = sbCard3.querySelectorAll(".sb-ratio");
      gsap.killTweensOf(ratios);
      gsap.fromTo(
        ratios,
        { scaleY: 0.7, transformOrigin: "center bottom" },
        { scaleY: 1, duration: 0.4, stagger: 0.09, ease: "back.out(2.2)" }
      );
    }

    if (sbCard1) {
      sbCard1.addEventListener("pointerenter", playStory1);
      sbCard1.addEventListener("click", playStory1);
    }
    if (sbCard2) {
      sbCard2.addEventListener("pointerenter", playStory2);
      sbCard2.addEventListener("click", playStory2);
    }
    if (sbCard3) {
      sbCard3.addEventListener("pointerenter", playStory3);
      sbCard3.addEventListener("click", playStory3);
    }

    // One-time scroll-triggered editorial reveals
    if ("IntersectionObserver" in window) {
      const revealGroups = [
        {
          el: aboutSection.querySelector(".about-top"),
          onReveal: () => {
            const items = aboutSection.querySelectorAll(
              ".about-heading span, .about-quote, .about-lead, .about-portrait"
            );
            gsap.fromTo(
              items,
              { opacity: 0, y: 28 },
              {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.08,
                ease: "power3.out",
                onComplete: whipFastEnough,
              }
            );
          },
        },
        {
          el: aboutSection.querySelector(".about-bento"),
          onReveal: () => {
            gsap.fromTo(
              aboutSection.querySelectorAll(".bento-card"),
              { opacity: 0, y: 26 },
              { opacity: 1, y: 0, duration: 0.56, stagger: 0.12, ease: "power3.out" }
            );
          },
        },
        {
          el: aboutSection.querySelector(".story-grid"),
          onReveal: () => {
            gsap.fromTo(
              aboutSection.querySelectorAll(".story-card"),
              { opacity: 0, y: 24 },
              {
                opacity: 1,
                y: 0,
                duration: 0.52,
                stagger: 0.1,
                ease: "power3.out",
                onComplete: () => {
                  playStory1();
                  gsap.delayedCall(0.14, playStory2);
                  gsap.delayedCall(0.28, playStory3);
                },
              }
            );
          },
        },
        {
          el: aboutSection.querySelector(".about-cta"),
          onReveal: () => {
            gsap.fromTo(
              aboutSection.querySelector(".about-cta"),
              { opacity: 0, y: 24, scale: 0.98 },
              { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: "back.out(1.4)" }
            );
          },
        },
      ];

      const aboutObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const match = revealGroups.find((g) => g.el === entry.target);
            if (match) {
              match.onReveal();
              aboutObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );

      revealGroups.forEach((g) => {
        if (g.el) aboutObs.observe(g.el);
      });
    }

    // Continuous, organic auto-play Word <-> Emoji kinetic swappers across #about copy
    const emojiSwaps = Array.from(aboutSection.querySelectorAll(".emoji-swap"));
    emojiSwaps.forEach((el, idx) => {
      const word = el.querySelector(".es-word");
      const emoji = el.querySelector(".es-emoji");
      if (!word || !emoji) return;

      const loopTl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.8 + (idx % 3) * 0.45,
        delay: idx * 0.5,
      });

      loopTl
        .to(word, { opacity: 0, scale: 0.65, y: -6, duration: 0.18, ease: "power2.in" }, 0)
        .fromTo(
          emoji,
          { opacity: 0, scale: 0.35, rotate: -14, y: 6 },
          { opacity: 1, scale: 1.15, rotate: 0, y: 0, duration: 0.28, ease: "back.out(2.2)" },
          0.08
        )
        .to(emoji, { scale: 1, duration: 0.18, ease: "power2.out" }, 0.36)
        .to(emoji, { opacity: 0, scale: 0.4, rotate: 12, y: -6, duration: 0.2, ease: "power2.in" }, 1.45)
        .to(word, { opacity: 1, scale: 1, y: 0, duration: 0.28, ease: "back.out(1.8)" }, 1.53);

      el._loopTl = loopTl;
      el.addEventListener("pointerenter", () => loopTl.restart());
      el.addEventListener("click", () => loopTl.restart());
    });
  }

  // --- ARCHITECTURAL FOOTER: Kinetic 3D slot-roll Gmail link + copy + love emoji swap ---
  const footerEmail = document.getElementById("footer-email");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const footerLoveSwap = document.querySelector(".emoji-swap--footer");
  const EMAIL_ADDR = PORTFOLIO_DATA.email || "busarikhalid49@gmail.com";

  if (footerEmail) {
    const raw = footerEmail.textContent.trim();
    const atIndex = raw.indexOf("@");
    footerEmail.textContent = "";
    const topChars = [];
    const botChars = [];

    for (let i = 0; i < raw.length; i++) {
      const ch = raw[i];
      const cell = document.createElement("span");
      cell.className = "fe-ch";
      const top = document.createElement("span");
      top.className = "fe-top";
      top.textContent = ch;
      const bot = document.createElement("span");
      bot.className = "fe-bot" + (i >= atIndex ? " fe-bot--accent" : "");
      bot.setAttribute("aria-hidden", "true");
      bot.textContent = ch;
      cell.appendChild(top);
      cell.appendChild(bot);
      footerEmail.appendChild(cell);
      topChars.push(top);
      botChars.push(bot);
    }

    if (!reducedMotion.matches) {
      gsap.set(botChars, { yPercent: 110, rotateX: -70 });
      let emailHovered = false;

      const rollIn = () => {
        emailHovered = true;
        gsap.killTweensOf([...topChars, ...botChars]);
        gsap.to(topChars, {
          yPercent: -110,
          rotateX: 70,
          duration: 0.4,
          stagger: 0.018,
          ease: "power2.in",
        });
        gsap.to(botChars, {
          yPercent: 0,
          rotateX: 0,
          duration: 0.46,
          stagger: 0.018,
          ease: "back.out(1.6)",
        });
      };

      const rollOut = () => {
        emailHovered = false;
        gsap.killTweensOf([...topChars, ...botChars]);
        gsap.to(botChars, {
          yPercent: 110,
          rotateX: -70,
          duration: 0.36,
          stagger: 0.014,
          ease: "power2.in",
        });
        gsap.to(topChars, {
          yPercent: 0,
          rotateX: 0,
          color: "#FFFDF9",
          duration: 0.42,
          stagger: 0.014,
          ease: "back.out(1.6)",
        });
      };

      footerEmail.addEventListener("pointerenter", rollIn);
      footerEmail.addEventListener("pointerleave", rollOut);
      footerEmail.addEventListener("focus", rollIn);
      footerEmail.addEventListener("blur", rollOut);

      // Continuous subtle ambient ripple wave across the email when idle
      const runEmailWave = () => {
        if (!emailHovered) {
          gsap
            .timeline()
            .to(topChars, {
              y: -9,
              color: (i) => (i >= atIndex ? "#B47BFF" : "#FFB800"),
              duration: 0.22,
              stagger: 0.025,
              ease: "power2.out",
            })
            .to(
              topChars,
              {
                y: 0,
                color: "#FFFDF9",
                duration: 0.3,
                stagger: 0.025,
                ease: "power2.inOut",
              },
              0.16
            );
        }
        gsap.delayedCall(4.2, runEmailWave);
      };
      gsap.delayedCall(2.2, runEmailWave);
    }
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(EMAIL_ADDR).catch(() => {});
      }
      copyEmailBtn.textContent = "copied ✓";
      copyEmailBtn.classList.add("is-copied");
      window.setTimeout(() => {
        copyEmailBtn.textContent = "copy email";
        copyEmailBtn.classList.remove("is-copied");
      }, 1800);
    });
  }

  // Continuous "love" <-> "❤️" emoji swap in footer credit
  if (footerLoveSwap && !reducedMotion.matches) {
    const word = footerLoveSwap.querySelector(".es-word");
    const emoji = footerLoveSwap.querySelector(".es-emoji");
    if (word && emoji) {
      const loveTl = gsap.timeline({ repeat: -1, repeatDelay: 2.0, delay: 0.6 });
      loveTl
        .to(word, { opacity: 0, scale: 0.65, y: -5, duration: 0.18, ease: "power2.in" }, 0)
        .fromTo(
          emoji,
          { opacity: 0, scale: 0.35, rotate: -14, y: 5 },
          { opacity: 1, scale: 1.2, rotate: 0, y: 0, duration: 0.28, ease: "back.out(2.4)" },
          0.08
        )
        .to(emoji, { scale: 1, duration: 0.18, ease: "power2.out" }, 0.36)
        .to(emoji, { opacity: 0, scale: 0.4, rotate: 12, y: -5, duration: 0.2, ease: "power2.in" }, 1.45)
        .to(word, { opacity: 1, scale: 1, y: 0, duration: 0.28, ease: "back.out(1.8)" }, 1.53);
      footerLoveSwap.addEventListener("pointerenter", () => loveTl.restart());
      footerLoveSwap.addEventListener("click", () => loveTl.restart());
    }
  }
})();
