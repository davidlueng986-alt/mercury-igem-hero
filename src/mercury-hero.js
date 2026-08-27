(() => {
  "use strict";

  const root = document.querySelector("#mercury-hero");
  const stage = root?.querySelector(".hero-stage");
  if (!root || !stage) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  buildParticles(root.querySelector(".particles"));

  if (reduceMotion) {
    root.classList.add("is-static");
    return;
  }

  if (!gsap || !ScrollTrigger) {
    document.documentElement.classList.add("no-gsap");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const q = gsap.utils.selector(root);
  const drop = q(".mercury-drop")[0];
  const introVoid = q(".intro-void")[0];
  const silverSheet = q(".silver-sheet")[0];
  const introCopy = q(".hero-copy--intro")[0];
  const scrollCue = q(".scroll-cue")[0];

  const intro = gsap.timeline({ defaults: { overwrite: "auto" } });
  intro
    .set(drop, {
      autoAlpha: 0,
      x: 0,
      xPercent: -50,
      y: "-28vh",
      scale: 0.56,
      rotation: -1.2,
      transformOrigin: "50% 54%",
      willChange: "transform, opacity"
    })
    .set(introVoid, { scale: 1, autoAlpha: 1, willChange: "transform, opacity" })
    .set(silverSheet, { autoAlpha: 0, scale: 1.12, willChange: "transform, opacity" })
    .set(introCopy, { autoAlpha: 0, y: 20 })
    .set(scrollCue, { autoAlpha: 0 })
    .to(drop, { autoAlpha: 1, duration: 0.24, ease: "power1.out" })
    .to(
      drop,
      {
        x: "0.8vw",
        y: "36vh",
        scale: 0.92,
        rotation: 0.6,
        duration: 1.58,
        ease: "power2.inOut"
      },
      "<"
    )
    .to(drop, { x: 0, y: "37vh", scale: 1, rotation: 0, duration: 0.28, ease: "sine.inOut" })
    .addLabel("cameraDive")
    .to(introVoid, { scale: 1.085, autoAlpha: 0.72, duration: 1.32, ease: "power3.inOut" }, "cameraDive")
    .to(drop, { scale: 16.5, y: "37vh", duration: 1.32, ease: "expo.inOut" }, "cameraDive")
    .to(silverSheet, { autoAlpha: 1, scale: 1, duration: 0.72, ease: "power2.out" }, "cameraDive+=0.62")
    .to(drop, { autoAlpha: 0, duration: 0.34, ease: "power1.out" }, "cameraDive+=0.86")
    .to(introCopy, { autoAlpha: 1, y: 0, duration: 0.72, ease: "power2.out" }, "cameraDive+=1.08")
    .to(scrollCue, { autoAlpha: 1, duration: 0.5 }, "cameraDive+=1.24")
    .set([drop, introVoid, silverSheet], { willChange: "auto" })
    .call(buildScrollStory);

  function buildScrollStory() {
    const historyScene = q(".scene--history")[0];
    const historyWorld = q(".history-world")[0];
    const ribbonPaths = q(".ribbon-path");
    const ribbonDock = q(".ribbon-dock")[0];
    const ribbonDockPaths = q(".ribbon-dock__path");
    const underwaterScene = q(".scene--underwater")[0];
    const underwaterWorld = q(".underwater-world")[0];
    const underwaterMid = q(".underwater-layer--mid")[0];
    const underwaterNear = q(".underwater-layer--near")[0];
    const underwaterLight = q(".underwater-light-drift")[0];
    const tableScene = q(".scene--table")[0];
    const tablePlate = q(".table-plate")[0];
    const plateFront = q(".plate-front")[0];
    const smallFish = q(".fish--small")[0];
    const smallReveal = q(".fish--small .fish__silver-reveal")[0];
    const mediumFish = q(".fish--medium")[0];
    const mediumReveal = q(".fish--medium .fish__silver-reveal")[0];
    const mediumOpen = q(".fish--medium .fish__base--open")[0];
    const mediumVisual = q(".fish--medium .fish__visual")[0];
    const mediumPulse = q(".fish--medium .fish__transfer-pulse")[0];
    const heroFish = q(".fish--hero")[0];
    const heroVisual = q(".fish--hero .fish__visual")[0];
    const heroArt = q(".fish--hero .fish__art")[0];
    const heroReveal = q(".fish--hero .fish__silver-reveal")[0];
    const heroPulse = q(".fish--hero .fish__transfer-pulse")[0];
    const cameraShake = q(".camera-shake")[0];
    const contactShadow = q(".fish-contact-shadow")[0];
    const matchcutWash = q(".matchcut-wash")[0];
    const steam = q(".steam-cluster")[0];
    const historyCopy = q(".hero-copy--history")[0];
    const underwaterCopy = q(".hero-copy--underwater")[0];
    const finalCopy = q(".hero-copy--final")[0];
    const burdenMeter = q(".burden-meter")[0];
    const burdenRail = q(".burden-meter__rail")[0];
    const burdenFill = q(".burden-meter__fill")[0];

    [...ribbonPaths, ...ribbonDockPaths].forEach((path) => {
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
    });

    gsap.set(historyScene, { autoAlpha: 0 });
    gsap.set(historyWorld, { x: "2vw", scale: 1.045 });
    gsap.set(ribbonDock, { autoAlpha: 0 });
    gsap.set(underwaterScene, { autoAlpha: 0, clipPath: "inset(100% 0% 0% 0%)" });
    gsap.set(underwaterWorld, { x: 0, scale: 1.018 });
    gsap.set(tableScene, { autoAlpha: 0 });
    gsap.set(plateFront, { autoAlpha: 0 });
    gsap.set(matchcutWash, { autoAlpha: 0, scaleX: 0 });
    gsap.set([smallFish, mediumFish, heroFish], { autoAlpha: 0 });
    gsap.set(smallFish, {
      x: "-38vw",
      y: "3vh",
      xPercent: -50,
      yPercent: -50,
      scale: 0.92,
      rotation: -0.8
    });
    gsap.set(mediumFish, {
      x: "46vw",
      y: "8vh",
      xPercent: -50,
      yPercent: -50,
      scale: 0.94,
      rotation: -0.55
    });
    gsap.set(heroFish, {
      x: "52vw",
      y: "-2vh",
      xPercent: -50,
      yPercent: -50,
      scale: 0.93,
      rotation: -0.42
    });
    gsap.set([smallReveal, mediumReveal, heroReveal], { "--level": "100%" });
    gsap.set([historyCopy, underwaterCopy, finalCopy, burdenMeter, steam], { autoAlpha: 0 });
    gsap.set([historyCopy, underwaterCopy, finalCopy], { clipPath: "inset(0% 0% 100% 0%)" });
    gsap.set(burdenRail, { scaleX: 0 });
    gsap.set(finalCopy, { y: 18 });

    const mediumImpact = gsap
      .timeline({ paused: true })
      .set(mediumOpen, { autoAlpha: 1 })
      .set(mediumPulse, { autoAlpha: 1, xPercent: 28, scaleX: 0.08 })
      .to(mediumVisual, { xPercent: 4.5, scale: 1.018, duration: 0.1, ease: "power3.in" })
      .to(cameraShake, { x: -2.5, y: 0.6, duration: 0.09, ease: "power2.out" }, "<+0.05")
      .to(mediumPulse, { xPercent: -78, scaleX: 1, duration: 0.2, ease: "power3.in" }, "<")
      .to(mediumPulse, { autoAlpha: 0, duration: 0.18, ease: "power2.out" })
      .to(mediumVisual, { xPercent: 0, scale: 1, duration: 0.24, ease: "expo.out" })
      .set(mediumOpen, { autoAlpha: 0 }, ">-0.1")
      .to(cameraShake, { x: 0, y: 0, duration: 0.34, ease: "expo.out" }, "<");

    const heroImpact = gsap
      .timeline({ paused: true })
      .set(heroPulse, { autoAlpha: 1, xPercent: 28, scaleX: 0.08 })
      .to(heroVisual, { xPercent: 2.4, scale: 1.024, duration: 0.12, ease: "power3.in" })
      .to(cameraShake, { x: -4, y: 1, duration: 0.11, ease: "power2.out" }, "<+0.06")
      .to(heroPulse, { xPercent: -82, scaleX: 1, duration: 0.22, ease: "power3.in" }, "<")
      .to(heroPulse, { autoAlpha: 0, duration: 0.2, ease: "power2.out" })
      .to(heroVisual, { xPercent: 0, scale: 1, duration: 0.32, ease: "expo.out" })
      .to(cameraShake, { x: 0, y: 0, duration: 0.4, ease: "expo.out" }, "<");

    const gates = createImpactGates([
      {
        threshold: 0.635,
        forward: () => mediumImpact.restart(),
        backward: () => {
          mediumImpact.pause(0);
          gsap.set([mediumOpen, mediumPulse], { autoAlpha: 0 });
          gsap.set(mediumVisual, { xPercent: 0, scale: 1 });
          gsap.set(cameraShake, { x: 0, y: 0 });
        }
      },
      {
        threshold: 0.748,
        forward: () => heroImpact.restart(),
        backward: () => {
          heroImpact.pause(0);
          gsap.set(heroPulse, { autoAlpha: 0 });
          gsap.set(heroVisual, { xPercent: 0, scale: 1 });
          gsap.set(cameraShake, { x: 0, y: 0 });
        }
      }
    ]);

    const story = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: root,
        start: "top top",
        end: () => `+=${Math.max(window.innerHeight * 7.2, 4600)}`,
        pin: stage,
        scrub: 0.82,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          gates.update(self.progress);
          updateNarrativeUI(self.progress);
          heroArt.style.animationPlayState = self.progress >= 0.84 ? "paused" : "running";
        }
      }
    });

    story
      // Full silver field pulls away and resolves into the line through history.
      .to(introCopy, { autoAlpha: 0, y: -18, duration: 4 }, 0)
      .to(scrollCue, { autoAlpha: 0, duration: 3 }, 0)
      .to(historyScene, { autoAlpha: 1, duration: 3 }, 1)
      .to(introVoid, { autoAlpha: 0, duration: 4 }, 1)
      .to(
        silverSheet,
        {
          xPercent: -112,
          yPercent: -8,
          scaleX: 0.28,
          scaleY: 0.035,
          rotation: -5,
          autoAlpha: 0,
          duration: 11
        },
        1
      )
      .to(
        historyCopy,
        { autoAlpha: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)", duration: 4, ease: "power2.out" },
        5
      )
      .to(ribbonPaths, { strokeDashoffset: 0, duration: 30 }, 7)
      .to(
        historyWorld,
        {
          x: () => -(historyWorld.offsetWidth - window.innerWidth * 0.94),
          scale: 1,
          duration: 31
        },
        9
      )

      // The same silver current bends into the Act 3 measurement rail.
      // Water then rises over history instead of using an unrelated crossfade.
      .to(
        historyCopy,
        { autoAlpha: 0, y: -12, clipPath: "inset(0% 0% 100% 0%)", duration: 2.5 },
        35.5
      )
      .set(ribbonDock, { autoAlpha: 1 }, 37.5)
      .to(ribbonDockPaths, { strokeDashoffset: 0, duration: 9, ease: "power1.inOut" }, 37.5)
      .to(
        underwaterScene,
        { autoAlpha: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 7, ease: "power2.inOut" },
        41
      )
      .to(historyScene, { autoAlpha: 0, yPercent: -2.5, duration: 5.5 }, 43)
      .to(burdenMeter, { autoAlpha: 1, duration: 2.5 }, 44.5)
      .to(burdenRail, { scaleX: 1, duration: 4, ease: "power2.out" }, 45)
      .to(ribbonDock, { autoAlpha: 0, duration: 3 }, 48)
      .to(
        underwaterWorld,
        {
          x: () => -0.08 * Math.max(0, underwaterWorld.offsetWidth - window.innerWidth),
          y: "-0.9vh",
          scale: 1,
          duration: 43
        },
        41
      )
      .to(
        underwaterMid,
        {
          x: () => -0.14 * Math.max(0, underwaterWorld.offsetWidth - window.innerWidth),
          duration: 43
        },
        41
      )
      .to(
        underwaterNear,
        {
          x: () => -0.34 * Math.max(0, underwaterWorld.offsetWidth - window.innerWidth),
          duration: 43
        },
        41
      )
      .to(underwaterLight, { xPercent: 38, opacity: 0.1, duration: 43 }, 41)
      .to(
        underwaterCopy,
        { autoAlpha: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)", duration: 3.5, ease: "power2.out" },
        49.5
      )

      // Bioaccumulation in the small fish.
      .to(smallFish, { autoAlpha: 1, duration: 2 }, 49)
      .to(
        smallFish,
        { x: "-7vw", y: "2vh", scale: 1, rotation: 0.08, duration: 10, ease: "power1.out" },
        49
      )
      .to(smallReveal, { "--level": "68%", duration: 12, ease: "power1.inOut" }, 49.5)
      .to(burdenFill, { scaleX: 0.32, duration: 12 }, 49.5)

      // First biomagnification strike.
      .to(mediumFish, { autoAlpha: 1, duration: 2 }, 58)
      .to(mediumFish, { x: "7vw", y: "7vh", scale: 1, rotation: 0, duration: 10 }, 58)
      .to(smallFish, { x: "20vw", autoAlpha: 0, duration: 4 }, 62)
      .to(mediumReveal, { "--level": "52%", duration: 1.4, ease: "power2.out" }, 62.5)
      .to(mediumReveal, { "--level": "28%", duration: 8.5, ease: "power1.inOut" }, 64)
      .to(burdenFill, { scaleX: 0.72, duration: 9.5 }, 63)

      // Apex predator. The final subject enters, fills, then becomes screen-locked.
      .to(heroFish, { autoAlpha: 1, duration: 2 }, 69)
      .to(heroFish, { x: 0, y: "-1vh", scale: 1, rotation: 0, duration: 10 }, 69)
      .to(mediumFish, { x: "31vw", autoAlpha: 0, duration: 4 }, 73)
      .to(heroReveal, { "--level": "28%", duration: 1.5, ease: "power2.out" }, 73.5)
      .to(heroReveal, { "--level": "0%", duration: 6.5, ease: "power1.inOut" }, 75)
      .to(burdenFill, { scaleX: 1, duration: 7 }, 74)
      .to(
        underwaterCopy,
        { autoAlpha: 0, y: -12, clipPath: "inset(0% 0% 100% 0%)", duration: 3.5 },
        79
      )
      // Match cut: the hero fish does not move. Only environment and contact cues change.
      .set(matchcutWash, { autoAlpha: 1, scaleX: 0 }, 83.8)
      .to(matchcutWash, { scaleX: 1, duration: 2.2, ease: "power3.inOut" }, 84)
      .fromTo(tableScene, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.3 }, 85.2)
      .to(underwaterScene, { autoAlpha: 0, duration: 2.6 }, 85.5)
      .fromTo(
        [tablePlate, plateFront],
        { scale: 1.026 },
        { scale: 1.008, duration: 7, ease: "power1.out" },
        85.3
      )
      .to(matchcutWash, { autoAlpha: 0, duration: 2.6, ease: "power2.out" }, 86.2)
      .fromTo(plateFront, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6 }, 86.4)
      .to(contactShadow, { autoAlpha: 0.68, scaleX: 1, duration: 4 }, 87.5)
      .to(steam, { autoAlpha: 1, duration: 4 }, 90)
      .to(burdenMeter, { autoAlpha: 0, duration: 3 }, 91)
      .to(
        finalCopy,
        { autoAlpha: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)", duration: 4.5, ease: "power2.out" },
        94
      );

    Promise.all(
      Array.from(root.querySelectorAll("img")).map((image) =>
        image.decode ? image.decode().catch(() => undefined) : Promise.resolve()
      )
    ).then(() => ScrollTrigger.refresh());
  }

  function buildParticles(container) {
    if (!container) return;
    const count = Number(container.dataset.particleCount || 18);
    let seed = 80;

    const random = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };

    const fragment = document.createDocumentFragment();
    for (let index = 0; index < count; index += 1) {
      const particle = document.createElement("i");
      particle.className = "particle";
      particle.style.setProperty("--x", `${Math.round(random() * 100)}%`);
      particle.style.setProperty("--y", `${Math.round(20 + random() * 74)}%`);
      particle.style.setProperty("--size", `${(0.8 + random() * 2.2).toFixed(1)}px`);
      particle.style.setProperty("--opacity", (0.12 + random() * 0.38).toFixed(2));
      particle.style.setProperty("--duration", `${(7 + random() * 9).toFixed(1)}s`);
      particle.style.setProperty("--delay", `${(-random() * 12).toFixed(1)}s`);
      particle.style.setProperty("--drift", `${Math.round(-14 + random() * 28)}px`);
      fragment.appendChild(particle);
    }
    container.appendChild(fragment);
  }

  function createImpactGates(definitions) {
    let previous = 0;
    return {
      update(progress) {
        definitions.forEach(({ threshold, forward, backward }) => {
          if (previous < threshold && progress >= threshold) forward();
          if (previous > threshold && progress <= threshold) backward();
        });
        previous = progress;
      }
    };
  }

  function updateNarrativeUI(progress) {
    const value = root.querySelector(".burden-value");
    const number = root.querySelector(".chapter-index__number");
    const name = root.querySelector(".chapter-index__name");
    const phaseLabel = root.querySelector(".phase-label");
    const phaseCopy = root.querySelector(".phase-copy");
    const burdenSpecies = root.querySelector(".burden-species");

    let burden = 0;
    let chapter = ["01", "Descent"];
    let species = "Small fish";

    if (progress >= 0.1 && progress < 0.42) chapter = ["02", "History"];
    if (progress >= 0.42 && progress < 0.85) chapter = ["03", "Food web"];
    if (progress >= 0.85) chapter = ["04", "The table"];

    if (progress >= 0.5 && progress < 0.625) {
      burden = mapRange(progress, 0.5, 0.625, 0, 32);
    } else if (progress >= 0.625 && progress < 0.745) {
      burden = mapRange(progress, 0.625, 0.745, 32, 72);
      species = "Predator fish";
    } else if (progress >= 0.745) {
      burden = mapRange(progress, 0.745, 0.83, 72, 100);
      species = "Apex fish";
    }

    if (progress >= 0.62 && phaseLabel) {
      phaseLabel.textContent = "Biomagnification";
      phaseCopy.textContent = "Concentration rises as predators consume contaminated prey.";
    } else if (phaseLabel) {
      phaseLabel.textContent = "Bioaccumulation";
      phaseCopy.textContent = "A contaminant gathers within one organism over time.";
    }

    root.dataset.phase = chapter[1].toLowerCase().replaceAll(" ", "-");
    root.style.setProperty("--story-progress", progress.toFixed(4));
    if (value) value.textContent = String(Math.round(Math.min(100, burden)));
    if (burdenSpecies) burdenSpecies.textContent = species;
    if (number) number.textContent = chapter[0];
    if (name) name.textContent = chapter[1];
  }

  function mapRange(value, inMin, inMax, outMin, outMax) {
    const ratio = Math.max(0, Math.min(1, (value - inMin) / (inMax - inMin)));
    return outMin + ratio * (outMax - outMin);
  }
})();
