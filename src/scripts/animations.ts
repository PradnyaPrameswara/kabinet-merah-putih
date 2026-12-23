import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HERO_STAGGER = 0.08;
const REVEAL_STAGGER = 0.07;

let media: gsap.MatchMedia | undefined;

function animateHero(): void {
  const hero = document.querySelector<HTMLElement>("[data-hero]");

  if (!hero) return;

  const image = hero.querySelector<HTMLElement>("[data-hero-image]");
  const items = hero.querySelectorAll<HTMLElement>("[data-hero-item]");

  gsap.fromTo(
    items,
    { opacity: 0, y: 16 },
    { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: HERO_STAGGER },
  );

  if (!image) return;

  gsap.fromTo(image, { scale: 1.05 }, { scale: 1, duration: 1.8, ease: "power2.out" });
  gsap.to(image.parentElement, {
    yPercent: 10,
    ease: "none",
    scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
  });
}

function revealOnScroll(): void {
  const targets = gsap.utils
    .toArray<HTMLElement>("[data-reveal]")
    .filter((element) => element.getBoundingClientRect().top > window.innerHeight);

  if (targets.length === 0) return;

  gsap.set(targets, { opacity: 0, y: 16 });
  ScrollTrigger.batch(targets, {
    start: "top 88%",
    once: true,
    onEnter: (batch: Element[]) => {
      // Jumping to an anchor enters every skipped element at once; only animate what is on screen.
      const isPassed = (element: Element): boolean => element.getBoundingClientRect().bottom < 0;
      const passed = batch.filter(isPassed);

      if (passed.length > 0) gsap.set(passed, { opacity: 1, clearProps: "transform" });

      const entering = batch.filter((element) => !isPassed(element));

      if (entering.length === 0) return;
      gsap.to(entering, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power3.out",
        stagger: REVEAL_STAGGER,
        clearProps: "transform",
      });
    },
  });
}

function parallaxImages(): void {
  for (const image of gsap.utils.toArray<HTMLElement>("[data-parallax]")) {
    gsap.fromTo(
      image,
      { yPercent: -5, scale: 1.12 },
      {
        yPercent: 5,
        scale: 1.12,
        ease: "none",
        scrollTrigger: {
          trigger: image.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  }
}

/* First-screen content of the inner pages. CSS hides it until this runs, with a timed failsafe. */
function enterPage(): void {
  const items = gsap.utils.toArray<HTMLElement>("[data-enter]");

  if (items.length === 0) return;

  gsap.fromTo(
    items,
    { opacity: 0, y: 12 },
    { opacity: 1, y: 0, duration: 0.45, ease: "power3.out", stagger: 0.06, clearProps: "transform" },
  );
}

/* Rules draw from the left, like a line set on a page. */
function drawRules(): void {
  for (const rule of gsap.utils.toArray<HTMLElement>("[data-rule]")) {
    gsap.from(rule, {
      scaleX: 0,
      transformOrigin: "left center",
      duration: 0.5,
      ease: "power3.out",
      scrollTrigger: { trigger: rule, start: "top 90%", once: true },
    });
  }
}

/* Photographs settle into their frame. They stay visible throughout. */
function settleImages(): void {
  for (const frame of gsap.utils.toArray<HTMLElement>("[data-settle]")) {
    gsap.from(frame, {
      scale: 1.04,
      duration: 0.5,
      ease: "power2.out",
      clearProps: "transform",
      scrollTrigger: { trigger: frame, start: "top 85%", once: true },
    });
  }
}

/* Dense groups enter as one gesture: the whole cascade spans 0.2s however many items it has. */
function cascadeGroups(): void {
  for (const group of gsap.utils.toArray<HTMLElement>("[data-cascade]")) {
    if (group.getBoundingClientRect().top < window.innerHeight) continue;

    gsap.from(group.children, {
      opacity: 0,
      y: 8,
      duration: 0.35,
      ease: "power3.out",
      stagger: { amount: 0.2 },
      clearProps: "opacity,transform",
      scrollTrigger: { trigger: group, start: "top 88%", once: true },
    });
  }
}

export function initAnimations(): void {
  destroyAnimations();
  media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    animateHero();
    revealOnScroll();
    parallaxImages();
    enterPage();
    drawRules();
    settleImages();
    cascadeGroups();
  });
}

export function destroyAnimations(): void {
  media?.revert();
  media = undefined;
}
