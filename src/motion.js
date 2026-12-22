import "./motion.css";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const revealSelector = [
  ".hero-copy",
  ".hero-visual",
  ".section-heading",
  ".testimonial-heading",
  ".program-card",
  ".space-card",
  ".testimonial-card",
  ".article-card",
  ".contact-copy",
  ".contact-form-card",
  ".map-card",
].join(",");
const spotlightSelector = ".program-card, .space-card, .testimonial-card, .article-card, .contact-form-card, .button";
let revealObserver = null;

export function unregisterMotionTargets(root) {
  if (!revealObserver) return;
  root.querySelectorAll(".motion-reveal").forEach((element) => revealObserver.unobserve(element));
}

export function registerMotionTargets(root = document) {
  if (!revealObserver) return;
  root.querySelectorAll(revealSelector).forEach((element) => {
    if (element.classList.contains("motion-reveal")) return;
    element.classList.add("motion-reveal");
    revealObserver.observe(element);
  });
}

function initScrollReveals() {
  if (reducedMotion.matches || !("IntersectionObserver" in window)) return;

  revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
  document.documentElement.classList.add("motion-ready");
  registerMotionTargets();
}

function initScrollProgress() {
  const progress = document.getElementById("scroll-progress");
  if (!progress) return;

  let framePending = false;
  const update = () => {
    framePending = false;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progress.value = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
  };
  const scheduleUpdate = () => {
    if (framePending) return;
    framePending = true;
    window.requestAnimationFrame(update);
  };

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate, { passive: true });
  scheduleUpdate();
}

function animateCounter(element, finalText) {
  const match = finalText.match(/^([^\d]*)([\d,]+)(.*)$/);
  if (!match) return;

  const [, prefix, digits, suffix] = match;
  const target = Number(digits.replace(/,/g, ""));
  if (!Number.isFinite(target) || target <= 0) return;
  element.setAttribute("aria-label", finalText);

  const duration = 900;
  const start = window.performance.now();
  const draw = (now) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - ((1 - progress) ** 3);
    element.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
    if (progress < 1) window.requestAnimationFrame(draw);
    else element.textContent = finalText;
  };
  window.requestAnimationFrame(draw);
}

function initCounters() {
  if (reducedMotion.matches || !("IntersectionObserver" in window)) return;

  const counters = document.querySelectorAll("[data-counter]");
  const observer = new IntersectionObserver((entries, counterObserver) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const element = entry.target;
      animateCounter(element, element.textContent.trim());
      counterObserver.unobserve(element);
    }
  }, { threshold: 0.5 });
  counters.forEach((counter) => observer.observe(counter));
}

function initSpotlights() {
  if (reducedMotion.matches || !window.matchMedia("(pointer: fine)").matches) return;

  let framePending = false;
  let pointer = null;
  document.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    const target = event.target instanceof Element ? event.target.closest(spotlightSelector) : null;
    if (!target) return;
    pointer = { target, x: event.clientX, y: event.clientY };
    if (framePending) return;

    framePending = true;
    window.requestAnimationFrame(() => {
      framePending = false;
      if (!pointer?.target.isConnected) return;
      const bounds = pointer.target.getBoundingClientRect();
      pointer.target.style.setProperty("--mouse-x", `${pointer.x - bounds.left}px`);
      pointer.target.style.setProperty("--mouse-y", `${pointer.y - bounds.top}px`);
    });
  }, { passive: true });
}

function createPaw(svgSource) {
  const paw = document.createElement("span");
  paw.setAttribute("aria-hidden", "true");
  paw.append(svgSource.cloneNode(true));
  return paw;
}

function initPawCursor() {
  if (reducedMotion.matches || !window.matchMedia("(pointer: fine)").matches) return;

  const svgSource = document.querySelector(".brand-icon svg");
  if (!svgSource) return;
  const cursor = createPaw(svgSource);
  cursor.className = "motion-paw";
  document.body.append(cursor);
  cursor.style.transform = "translate3d(0, 0, 0) translate(-50%, -50%)";
  if (getComputedStyle(cursor).transform === "none") {
    cursor.classList.add("is-disabled");
    return;
  }
  document.documentElement.classList.add("custom-cursor-ready");

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let previousTrailX = 0;
  let previousTrailY = 0;
  let cursorReady = false;
  let framePending = false;
  let alternatePaw = false;
  let cursorFailed = false;

  const followPointer = () => {
    currentX += (targetX - currentX) * 0.2;
    currentY += (targetY - currentY) * 0.2;
    cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
    if (!cursorFailed && getComputedStyle(cursor).transform === "none") {
      cursorFailed = true;
      cursor.classList.add("is-disabled");
      cursor.classList.remove("is-active");
      document.documentElement.classList.remove("custom-cursor-ready");
      framePending = false;
      return;
    }
    if (Math.abs(targetX - currentX) + Math.abs(targetY - currentY) > 0.4) {
      window.requestAnimationFrame(followPointer);
    } else {
      framePending = false;
    }
  };

  document.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch" || cursorFailed) return;
    targetX = event.clientX;
    targetY = event.clientY;
    const eventTarget = event.target instanceof Element ? event.target : null;
    const textField = Boolean(eventTarget?.closest("input, textarea"));
    cursor.classList.toggle("is-active", !textField);
    cursor.classList.toggle("is-interactive", Boolean(eventTarget?.closest("a, button, [role='button']")));
    if (!cursorReady) {
      currentX = targetX;
      currentY = targetY;
      cursorReady = true;
    }
    if (!framePending) {
      framePending = true;
      window.requestAnimationFrame(followPointer);
    }

    if (cursorFailed) return;
    const distance = Math.hypot(targetX - previousTrailX, targetY - previousTrailY);
    if (distance < 48) return;
    previousTrailX = targetX;
    previousTrailY = targetY;
    alternatePaw = !alternatePaw;
    const trail = createPaw(svgSource);
    trail.className = `paw-trail${alternatePaw ? " paw-trail-alt" : ""}`;
    trail.style.left = `${targetX}px`;
    trail.style.top = `${targetY}px`;
    trail.addEventListener("animationend", () => trail.remove(), { once: true });
    document.body.append(trail);
  }, { passive: true });

  document.addEventListener("pointerleave", () => cursor.classList.remove("is-active"), { passive: true });
}

export function initMotion() {
  initScrollProgress();
  initScrollReveals();
  initCounters();
  initSpotlights();
  initPawCursor();
}
