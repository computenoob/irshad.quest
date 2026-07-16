import anime from "animejs/lib/anime.es.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement;
const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const themeToggle = document.querySelector("[data-theme-toggle]");
const themeKey = "irshad-quest-theme";

const updateHeaderMetrics = () => {
  if (!header) return;
  root.style.setProperty("--header-height", `${Math.ceil(header.getBoundingClientRect().bottom)}px`);
};

updateHeaderMetrics();
window.addEventListener("resize", updateHeaderMetrics, { passive: true });
if (header && "ResizeObserver" in window) new ResizeObserver(updateHeaderMetrics).observe(header);

const updateThemeControl = (theme) => {
  if (!themeToggle) return;
  const isDark = theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  themeToggle.setAttribute("title", `Switch to ${isDark ? "light" : "dark"} mode`);
};

const setTheme = (theme, persist = false) => {
  root.dataset.theme = theme;
  updateThemeControl(theme);
  if (!persist) return;
  try { localStorage.setItem(themeKey, theme); } catch {}
};

setTheme(root.dataset.theme === "light" ? "light" : "dark");
themeToggle?.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark", true));

if (reduceMotion) {
  root.classList.remove("motion-prep");
  root.classList.add("reduced-motion");
} else {
  root.classList.add("motion-ready");
}

const setHeaderState = () => header?.toggleAttribute("data-scrolled", window.scrollY > 24);
setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

navToggle?.addEventListener("click", () => {
  const isOpen = nav?.toggleAttribute("data-open");
  navToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.removeAttribute("data-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll("[data-count]").forEach((item) => {
  const target = Number(item.getAttribute("data-count") || "0");
  if (reduceMotion) { item.textContent = String(target); return; }
  anime({ targets: item, innerHTML: [0, target], round: 1, duration: 1100, delay: 320, easing: "easeOutExpo" });
});

if (!reduceMotion) {
  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ duration: 0.92, smoothWheel: true, wheelMultiplier: 0.86 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  gsap.set("[data-hero-kicker], [data-hero-title], [data-hero-copy], [data-hero-actions], [data-hero-reassurance], [data-hero-visual]", { y: 24, opacity: 0 });
  root.classList.remove("motion-prep");
  gsap.timeline({ defaults: { ease: "power3.out" } })
    .to("[data-hero-kicker]", { y: 0, opacity: 1, duration: 0.65 })
    .to("[data-hero-title]", { y: 0, opacity: 1, duration: 0.92 }, "-=0.28")
    .to("[data-hero-copy]", { y: 0, opacity: 1, duration: 0.72 }, "-=0.44")
    .to("[data-hero-actions]", { y: 0, opacity: 1, duration: 0.62 }, "-=0.34")
    .to("[data-hero-reassurance]", { y: 0, opacity: 1, duration: 0.54 }, "-=0.35")
    .to("[data-hero-visual]", { y: 0, opacity: 1, duration: 0.74 }, "-=0.48");

  const hero = document.querySelector("#top");
  const servicesStory = document.querySelector("[data-services-story]");
  const work = document.querySelector("#work");
  const serviceCards = servicesStory ? gsap.utils.toArray("[data-service-card]", servicesStory) : [];
  const desktopChapters = gsap.matchMedia();

  if (hero && servicesStory && work && serviceCards.length) {
    desktopChapters.add("(min-width: 981px) and (min-height: 560px)", () => {
      root.classList.add("services-story-ready", "chapter-controller-ready");
      gsap.set(serviceCards, { autoAlpha: 0, y: 26, scale: 0.985 });
      gsap.set(serviceCards[0], { autoAlpha: 1, y: 0, scale: 1 });

      const cardTimeline = gsap.timeline({ paused: true, defaults: { ease: "power2.inOut" } })
        .to(serviceCards[0], { autoAlpha: 0, y: -24, scale: 0.985, duration: 0.2 }, 0.4)
        .to(serviceCards[1], { autoAlpha: 1, y: 0, scale: 1, duration: 0.2 }, 0.48)
        .to(serviceCards[1], { autoAlpha: 0, y: -24, scale: 0.985, duration: 0.2 }, 1.4)
        .to(serviceCards[2], { autoAlpha: 1, y: 0, scale: 1, duration: 0.2 }, 1.48);

      const chapterProgress = [0, 0, 0.5, 1];
      let activeChapter = 0;
      let transitionLocked = false;
      let wheelTotal = 0;
      let wheelReset;
      let chapterScroll = false;

      const headerOffset = () => Number.parseFloat(getComputedStyle(root).getPropertyValue("--header-height")) || 0;
      const setServiceStage = (chapter, immediate = false) => {
        const progress = chapterProgress[chapter] ?? 0;
        cardTimeline.tweenTo(progress * cardTimeline.duration(), {
          duration: immediate ? 0 : 0.44,
          ease: "power2.inOut",
          overwrite: true,
        });
      };
      const targetFor = (chapter) => chapter === 0 ? hero : chapter === 4 ? work : servicesStory;
      const markChapter = (chapter, immediate = false) => {
        activeChapter = Math.max(0, Math.min(4, chapter));
        root.dataset.activeChapter = String(activeChapter);
        if (activeChapter > 0 && activeChapter < 4) setServiceStage(activeChapter, immediate);
      };
      const navigateChapter = (nextChapter) => {
        if (transitionLocked || nextChapter < 0 || nextChapter > 4) return;
        transitionLocked = true;
        chapterScroll = true;
        markChapter(nextChapter);
        lenis.scrollTo(targetFor(nextChapter), {
          offset: nextChapter === 0 ? 0 : -headerOffset(),
          duration: 0.72,
          lock: true,
          onComplete: () => {
            window.setTimeout(() => { transitionLocked = false; chapterScroll = false; }, 110);
          },
        });
      };
      const syncChapter = () => {
        if (chapterScroll) return;
        const headerHeight = headerOffset();
        const heroRect = hero.getBoundingClientRect();
        const servicesRect = servicesStory.getBoundingClientRect();
        const workRect = work.getBoundingClientRect();
        if (heroRect.bottom > headerHeight + 24 && heroRect.top <= headerHeight + 24) markChapter(0, true);
        else if (servicesRect.top <= headerHeight + 24 && servicesRect.bottom > headerHeight + 24) markChapter(Math.max(1, Math.min(3, activeChapter)), true);
        else if (workRect.top <= headerHeight + window.innerHeight * 0.62) markChapter(4, true);
      };
      const isInControlledSequence = () => {
        const headerHeight = headerOffset();
        const heroRect = hero.getBoundingClientRect();
        const servicesRect = servicesStory.getBoundingClientRect();
        const workRect = work.getBoundingClientRect();
        return (heroRect.bottom > headerHeight && heroRect.top < window.innerHeight * 0.65)
          || (servicesRect.top < headerHeight + 42 && servicesRect.bottom > headerHeight)
          || (activeChapter === 4 && workRect.top > -headerHeight - 48 && workRect.top < headerHeight + 72);
      };
      const handleWheel = (event) => {
        if (transitionLocked || event.ctrlKey || event.metaKey || event.deltaY === 0 || !isInControlledSequence()) return;
        if (event.target instanceof Element && event.target.closest("input, textarea, select, button, a, [contenteditable='true']")) return;
        wheelTotal += event.deltaY;
        window.clearTimeout(wheelReset);
        wheelReset = window.setTimeout(() => { wheelTotal = 0; }, 170);
        const threshold = Math.abs(event.deltaMode === 1 ? 1 : 28);
        if (Math.abs(wheelTotal) < threshold) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        const direction = wheelTotal > 0 ? 1 : -1;
        wheelTotal = 0;
        navigateChapter(activeChapter + direction);
      };
      const handleAnchor = (event) => {
        const link = event.currentTarget;
        const hash = new URL(link.href, window.location.href).hash;
        const chapter = hash === "#top" ? 0 : hash === "#capabilities" ? 1 : hash === "#work" ? 4 : null;
        if (chapter === null) return;
        event.preventDefault();
        navigateChapter(chapter);
      };

      document.querySelectorAll('a[href="#top"], a[href="/#top"], a[href="#capabilities"], a[href="/#capabilities"], a[href="#work"], a[href="/#work"]').forEach((link) => link.addEventListener("click", handleAnchor));
      window.addEventListener("wheel", handleWheel, { passive: false, capture: true });
      window.addEventListener("scroll", syncChapter, { passive: true });
      window.addEventListener("resize", () => { ScrollTrigger.refresh(); syncChapter(); }, { passive: true });
      syncChapter();

      return () => {
        window.clearTimeout(wheelReset);
        root.classList.remove("services-story-ready", "chapter-controller-ready");
        root.removeAttribute("data-active-chapter");
        window.removeEventListener("wheel", handleWheel, { capture: true });
        window.removeEventListener("scroll", syncChapter);
        gsap.set(serviceCards, { clearProps: "all" });
        cardTimeline.kill();
      };
    });
  }

  gsap.utils.toArray("[data-animate]").forEach((item) => {
    if (item.matches("[data-service-card]")) return;
    gsap.from(item, { y: 26, opacity: 0, duration: 0.72, ease: "power3.out", scrollTrigger: { trigger: item, start: "top 86%", once: true } });
  });
} else {
  root.classList.remove("motion-prep");
}
