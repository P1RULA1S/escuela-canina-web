import { schoolData } from "./data/schoolData.js";
import { initMotion, registerMotionTargets, unregisterMotionTargets } from "./motion.js";
import "../styles.css";

const byId = (id) => document.getElementById(id);
const svgNamespace = "http://www.w3.org/2000/svg";

const iconPaths = {
  paw: [
    { tag: "ellipse", attrs: { cx: "12", cy: "15.5", rx: "5.5", ry: "4.1" } },
    { tag: "ellipse", attrs: { cx: "5.7", cy: "9", rx: "2", ry: "2.7", transform: "rotate(-25 5.7 9)" } },
    { tag: "ellipse", attrs: { cx: "10", cy: "5.6", rx: "2", ry: "2.7", transform: "rotate(-8 10 5.6)" } },
    { tag: "ellipse", attrs: { cx: "14.5", cy: "5.6", rx: "2", ry: "2.7", transform: "rotate(8 14.5 5.6)" } },
    { tag: "ellipse", attrs: { cx: "18.4", cy: "9", rx: "2", ry: "2.7", transform: "rotate(25 18.4 9)" } },
  ],
  shield: [{ tag: "path", attrs: { d: "M12 21s8-4 8-11V5l-8-3-8 3v5c0 7 8 11 8 11Z" } }, { tag: "path", attrs: { d: "m9 12 2 2 4-4" } }],
  target: [{ tag: "circle", attrs: { cx: "12", cy: "12", r: "9" } }, { tag: "circle", attrs: { cx: "12", cy: "12", r: "5" } }, { tag: "circle", attrs: { cx: "12", cy: "12", r: "1" } }],
  group: [{ tag: "circle", attrs: { cx: "9", cy: "8", r: "3" } }, { tag: "path", attrs: { d: "M3 20v-1a6 6 0 0 1 12 0v1H3Z" } }, { tag: "path", attrs: { d: "M16 5.5a3 3 0 0 1 0 5.8M18 14a5 5 0 0 1 3 4.6V20h-3" } }],
  award: [{ tag: "circle", attrs: { cx: "12", cy: "8", r: "6" } }, { tag: "path", attrs: { d: "m8.2 13-1 8 4.8-2.5 4.8 2.5-1-8" } }, { tag: "path", attrs: { d: "m10 8 1.4 1.4L14.5 6" } }],
  clock: [{ tag: "circle", attrs: { cx: "12", cy: "12", r: "9" } }, { tag: "path", attrs: { d: "M12 7v5l3 2" } }],
  calendar: [{ tag: "rect", attrs: { x: "3", y: "5", width: "18", height: "16", rx: "2" } }, { tag: "path", attrs: { d: "M16 3v4M8 3v4M3 10h18" } }],
  arrow: [{ tag: "path", attrs: { d: "M5 12h14M13 6l6 6-6 6" } }],
  close: [{ tag: "path", attrs: { d: "m6 6 12 12M18 6 6 18" } }],
  moon: [{ tag: "path", attrs: { d: "M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" } }],
  sun: [{ tag: "circle", attrs: { cx: "12", cy: "12", r: "4" } }, { tag: "path", attrs: { d: "M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" } }],
  pin: [{ tag: "path", attrs: { d: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" } }, { tag: "circle", attrs: { cx: "12", cy: "10", r: "2.5" } }],
  instagram: [{ tag: "rect", attrs: { x: "3", y: "3", width: "18", height: "18", rx: "5" } }, { tag: "circle", attrs: { cx: "12", cy: "12", r: "4" } }, { tag: "circle", attrs: { cx: "18", cy: "6", r: "1", fill: "currentColor", stroke: "none" } }],
  tiktok: [{ tag: "path", attrs: { d: "M14 4v10.5a4.5 4.5 0 1 1-4-4.47M14 4c.5 3.1 2.2 4.8 5 5" } }],
  facebook: [{ tag: "path", attrs: { d: "M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2-2h1.7V1.4C17 1.2 16 1 14.5 1 11.4 1 9.5 2.8 9.5 6v3H6v4h3.5v8" } }],
  youtube: [{ tag: "rect", attrs: { x: "2", y: "5", width: "20", height: "14", rx: "4" } }, { tag: "path", attrs: { d: "m10 9 5 3-5 3V9Z", fill: "currentColor", stroke: "none" } }],
};

function icon(name, className = "") {
  const element = document.createElementNS(svgNamespace, "svg");
  element.setAttribute("viewBox", "0 0 24 24");
  element.setAttribute("aria-hidden", "true");
  if (className) element.setAttribute("class", className);
  for (const shape of iconPaths[name] ?? []) {
    const child = document.createElementNS(svgNamespace, shape.tag);
    for (const [key, value] of Object.entries(shape.attrs)) child.setAttribute(key, value);
    element.append(child);
  }
  return element;
}

function node(tag, className, value) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (value !== undefined) element.textContent = value;
  return element;
}

function renderPrograms(filter = "all") {
  const grid = byId("program-grid");
  unregisterMotionTargets(grid);
  grid.replaceChildren();
  const programs = schoolData.programs.filter((program) => filter === "all" || program.category === filter);
  for (const program of programs) {
    const card = node("article", "program-card");
    const imageWrap = node("div", "program-image-wrap");
    const image = node("img", "program-image");
    image.src = program.image;
    image.alt = program.imageAlt;
    image.loading = "lazy";
    imageWrap.append(image);
    const category = node("span", "program-category", program.categoryLabel);
    imageWrap.append(category);
    const content = node("div", "program-content");
    content.append(node("h3", "", program.title), node("p", "program-description", program.description));
    const facts = node("div", "program-facts");
    const duration = node("span", "program-fact");
    duration.append(icon("clock"), node("span", "", program.duration));
    const age = node("span", "program-fact");
    age.append(icon("calendar"), node("span", "", program.age));
    facts.append(duration, age);
    content.append(facts, node("p", "objectives-label", "En este programa trabajaremos:"));
    const goals = node("ul", "objective-list");
    for (const objective of program.objectives) goals.append(node("li", "", objective));
    content.append(goals);
    const action = node("button", "program-link", "Me interesa este curso");
    action.type = "button";
    action.dataset.programId = program.id;
    action.append(icon("arrow"));
    content.append(action);
    card.append(imageWrap, content);
    grid.append(card);
  }

  grid.querySelectorAll("[data-program-id]").forEach((button) => {
    button.addEventListener("click", () => selectProgram(button.dataset.programId));
  });
  registerMotionTargets(grid);
}

function selectProgram(programId) {
  const program = schoolData.programs.find((item) => item.id === programId);
  const select = byId("contact-program");
  select.value = program?.title ?? "";
  select.dispatchEvent(new Event("change", { bubbles: true }));
  byId("contacto").scrollIntoView({ behavior: "smooth" });
  window.setTimeout(() => byId("contact-name").focus({ preventScroll: true }), 450);
}

function renderSpaces() {
  const grid = byId("space-grid");
  for (const space of schoolData.spaces) {
    const card = node("article", `space-card ${space.className}`);
    const image = node("img", "space-image");
    image.src = space.image;
    image.alt = space.imageAlt;
    image.loading = "lazy";
    const overlay = node("div", "space-overlay");
    const iconWrap = node("span", "space-icon");
    iconWrap.append(icon(space.icon));
    overlay.append(iconWrap, node("span", "space-eyebrow", space.eyebrow), node("h3", "", space.title), node("p", "", space.description));
    card.append(image, overlay);
    grid.append(card);
  }
}

function renderTestimonials() {
  const grid = byId("testimonial-grid");
  for (const story of schoolData.testimonials) {
    const card = node("article", "testimonial-card");
    const top = node("div", "testimonial-top");
    const image = node("img", "testimonial-avatar");
    image.src = story.image;
    image.alt = story.imageAlt;
    image.loading = "lazy";
    const person = node("div", "testimonial-person");
    person.append(node("strong", "", story.name), node("span", "", `Tutor de ${story.dog}`));
    top.append(image, person);
    const stars = node("div", "testimonial-stars");
    for (let index = 0; index < 5; index += 1) {
      const star = document.createElementNS(svgNamespace, "svg");
      star.setAttribute("viewBox", "0 0 24 24");
      star.setAttribute("aria-hidden", "true");
      const path = document.createElementNS(svgNamespace, "path");
      path.setAttribute("d", "m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.9-6.2-3.3-6.2 3.3L7 14.2 2 9.3l6.9-1L12 2Z");
      star.append(path);
      stars.append(star);
    }
    card.append(top, stars, node("p", "testimonial-quote", `“${story.quote}”`), node("span", "testimonial-program", story.program), node("span", "story-label", story.label));
    grid.append(card);
  }
}

function renderArticles() {
  const grid = byId("article-grid");
  for (const article of schoolData.articles) {
    const button = node("button", "article-card");
    button.type = "button";
    button.setAttribute("aria-label", `Leer artículo: ${article.title}`);
    const image = node("img", "article-image");
    image.src = article.image;
    image.alt = article.imageAlt;
    image.loading = "lazy";
    const content = node("span", "article-content");
    content.append(node("span", "article-meta", `${article.category} · ${article.readTime}`), node("span", "article-title", article.title), node("span", "article-excerpt", article.excerpt));
    const read = node("span", "article-read");
    read.append(node("span", "", "Leer consejo"), icon("arrow"));
    content.append(read);
    button.append(image, content);
    button.addEventListener("click", () => openArticle(article));
    grid.append(button);
  }
}

function openArticle(article) {
  byId("dialog-category").textContent = `${article.category} · ${article.readTime}`;
  byId("dialog-title").textContent = article.title;
  byId("dialog-intro").textContent = article.intro;
  const body = byId("dialog-body");
  body.replaceChildren(...article.paragraphs.map((paragraph) => node("p", "", paragraph)));
  const dialog = byId("article-dialog");
  dialog.showModal();
  byId("dialog-close").focus();
}

function renderContactDetails() {
  const facts = byId("contact-facts");
  const location = node("div", "contact-fact");
  const pin = node("span", "contact-icon");
  pin.append(icon("shield"));
  const locationCopy = node("span", "contact-fact-copy");
  locationCopy.append(node("strong", "", schoolData.contact.city), node("small", "", schoolData.contact.locationNote));
  location.append(pin, locationCopy);
  facts.append(location);

  const hours = byId("hours-text");
  schoolData.contact.hours.forEach((line) => hours.append(node("span", "", line)));
  byId("map-location").textContent = schoolData.contact.city;
  const map = byId("school-map");
  for (const tileUrl of schoolData.contact.mapTiles) {
    const tile = node("img", "map-tile");
    tile.src = tileUrl;
    tile.alt = "";
    tile.loading = "lazy";
    map.append(tile);
  }
  const marker = node("span", "map-marker");
  marker.append(icon("pin"));
  map.append(marker);
  const socials = byId("social-links");
  for (const profile of schoolData.contact.socialProfiles) {
    const link = node("a", "social-link");
    link.href = profile.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", `${profile.label}: configurar enlace al perfil oficial`);
    link.title = `${profile.label} · perfil oficial pendiente de configurar`;
    link.append(icon(profile.icon));
    socials.append(link);
  }
}

function renderSchoolIdentity() {
  const [first, ...rest] = schoolData.name.split(" ");
  const second = rest.join(" ");
  for (const id of ["brand-first", "footer-brand-first"]) byId(id).textContent = first;
  for (const id of ["brand-second", "footer-brand-second"]) byId(id).textContent = second;
  byId("hero-headline-first").textContent = schoolData.headline.first;
  byId("hero-headline-second").textContent = schoolData.headline.second;
  byId("hero-headline-accent").textContent = schoolData.headline.accent;
  byId("hero-description").textContent = schoolData.heroDescription;
  byId("trust-value").textContent = `+${schoolData.trustCount} perros`;
  byId("trust-note").textContent = schoolData.trustNote;
  document.title = `${schoolData.name} — ${schoolData.tagline}`;
}

function renderProgramOptions() {
  const select = byId("contact-program");
  for (const program of schoolData.programs) {
    const option = node("option", "", program.title);
    option.value = program.title;
    select.append(option);
  }
}

function initProgramFilters() {
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".filter-tab").forEach((item) => {
        const active = item === tab;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      renderPrograms(tab.dataset.filter);
    });
  });
}

function sanitizeText(value) {
  return value
    .normalize("NFC")
    .replace(/[<>]/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim();
}

function validateField(field) {
  const value = sanitizeText(field.value);
  if (field.value !== value) field.value = value;
  let message = "";
  if (field.required && !value) message = "Este campo es obligatorio.";
  if (field.name === "name" && value && value.length < 2) message = "Escribe al menos 2 caracteres.";
  if (field.name === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = "Ingresa un correo válido.";
  if (field.name === "message" && value && value.length < 12) message = "Cuéntanos un poco más (mínimo 12 caracteres).";
  const error = byId(`${field.name}-error`);
  if (error) error.textContent = message;
  field.setAttribute("aria-invalid", String(Boolean(message)));
  field.classList.toggle("invalid", Boolean(message));
  return !message;
}

function initContactForm() {
  const form = byId("contact-form");
  const fields = [...form.querySelectorAll("input, select, textarea")];
  const message = byId("contact-message");
  const success = byId("form-success");
  for (const field of fields) {
    field.addEventListener("input", () => {
      validateField(field);
      success.hidden = true;
    });
    field.addEventListener("change", () => validateField(field));
  }
  message.addEventListener("input", () => {
    byId("message-count").textContent = `${message.value.length} / 1000`;
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const valid = fields.map(validateField).every(Boolean);
    if (!valid) {
      form.querySelector('[aria-invalid="true"]')?.focus();
      success.hidden = true;
      return;
    }
    const name = sanitizeText(byId("contact-name").value);
    const program = sanitizeText(byId("contact-program").value);
    success.textContent = `Gracias, ${name}. Tu consulta sobre “${program}” quedó validada en este navegador. La escuela debe configurar un canal oficial para recibirla.`;
    success.hidden = false;
    success.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

function initMobileMenu() {
  const toggle = byId("menu-toggle");
  const nav = byId("main-nav");
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    nav.classList.toggle("open", open);
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
      nav.classList.remove("open");
    });
  });
}

function initArticleDialog() {
  const dialog = byId("article-dialog");
  byId("dialog-close").append(icon("close"));
  byId("dialog-close").addEventListener("click", () => dialog.close());
  byId("dialog-cta").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    document.querySelector(".article-card:focus")?.focus();
  });
}

function initTheme() {
  const root = document.documentElement;
  const stored = localStorage.getItem("lazo-canino-theme");
  root.dataset.theme = stored === "dark" ? "dark" : "light";
  const toggle = byId("theme-toggle");
  const updateThemeControls = () => {
    const isDark = root.dataset.theme === "dark";
    toggle.replaceChildren(icon(isDark ? "sun" : "moon"));
    toggle.setAttribute("aria-label", isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
    toggle.setAttribute("aria-pressed", String(isDark));
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = getComputedStyle(root).getPropertyValue("--bg-main").trim();
  };
  updateThemeControls();
  toggle.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("lazo-canino-theme", root.dataset.theme);
    updateThemeControls();
  });
}

function init() {
  renderSchoolIdentity();
  renderPrograms();
  renderSpaces();
  renderTestimonials();
  renderArticles();
  renderContactDetails();
  renderProgramOptions();
  initProgramFilters();
  initContactForm();
  initMobileMenu();
  initArticleDialog();
  initTheme();
  initMotion();
  byId("year").textContent = String(new Date().getFullYear());
}

init();
