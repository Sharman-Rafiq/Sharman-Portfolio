// Shared by every page: header, footer, menu, back-to-top and small helpers.
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// Turns text into safe HTML. "&lt;" and "&gt;" written in data.js are shown as typed.
const esc = (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const list = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
const outLink = (label, url) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}<span class="sr-only"> (opens in a new tab)</span></a>`;

// The menu, in order. The name of each page is also its file name.
const PAGES = [["index", "Home"], ["about", "About"], ["experience", "Experience"], ["skills", "Skills"], ["projects", "Projects"],
  ["career", "Career"], ["resume", "Resume"], ["journal", "Journal"], ["contact", "Contact"]];
const fileName = location.pathname.split("/").pop().replace(/\.html$/, "") || "index";
const currentPage = fileName === "case-study" ? "projects" : fileName;

const P = window.PROFILE;
const caseUrl = (id) => `case-study.html?id=${encodeURIComponent(id)}`;
const facts = (rows) => rows.filter((r) => r[1]).map(([t, d]) => `<div><dt>${t}</dt><dd>${esc(d)}</dd></div>`).join("");

// Brand icons: Font Awesome Free (GitHub, LinkedIn, CC BY 4.0) and Simple Icons (Gmail, CC0).
const ICONS = {
  gmail: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/></svg>`,
  linkedin: `<svg viewBox="0 0 448 512" aria-hidden="true"><path d="M100.3 448l-92.9 0 0-299.1 92.9 0 0 299.1zM53.8 108.1C24.1 108.1 0 83.5 0 53.8 0 39.5 5.7 25.9 15.8 15.8s23.8-15.8 38-15.8 27.9 5.7 38 15.8 15.8 23.8 15.8 38c0 29.7-24.1 54.3-53.8 54.3zM447.9 448l-92.7 0 0-145.6c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7l0 148.1-92.8 0 0-299.1 89.1 0 0 40.8 1.3 0c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3l0 164.3-.1 0z"/></svg>`,
  github: `<svg viewBox="0 0 512 512" aria-hidden="true"><path d="M216.5 362.5c-66-8-112.5-55.5-112.5-117 0-25 9-52 24-70-6.5-16.5-5.5-51.5 2-66 20-2.5 47 8 63 22.5 19-6 39-9 63.5-9s44.5 3 62.5 8.5c15.5-14 43-24.5 63-22 7 13.5 8 48.5 1.5 65.5 16 19 24.5 44.5 24.5 70.5 0 61.5-46.5 108-113.5 116.5 17 11 28.5 35 28.5 62.5l0 52C323 491.5 335.5 500 350.5 494 441 459.5 512 369 512 257 512 115.5 397 0 255.5 0S0 115.5 0 257c0 111 70.5 203 165.5 237.5 13.5 5 26.5-4 26.5-17.5l0-40c-7 3-16 5-24 5-33 0-52.5-18-66.5-51.5-5.5-13.5-11.5-21.5-23-23-6-.5-8-3-8-6 0-6 10-10.5 20-10.5 14.5 0 27 9 40 27.5 10 14.5 20.5 21 33 21s20.5-4.5 32-16c8.5-8.5 15-16 21-21z"/></svg>`
};
// Opens a new Gmail message in the browser. A plain "mailto:" link does nothing on a computer without a mail app.
// The address goes through Google's sign-in page: signed-in visitors pass straight to the message, others sign in first.
const gmailUrl = (to, subject = "", body = "") => {
  const message = "https://mail.google.com/mail/?view=cm&fs=1&to=" + to + (subject ? "&su=" + encodeURIComponent(subject) : "") + (body ? "&body=" + encodeURIComponent(body) : "");
  return "https://accounts.google.com/ServiceLogin?service=mail&continue=" + encodeURIComponent(message);
};

// Contact links with icons. With iconsOnly the text is kept for screen readers.
function profileLinks(iconsOnly) {
  const P = window.PROFILE, text = (t) => iconsOnly ? `<span class="sr-only">${esc(t)}</span>` : `<span>${esc(t)}</span>`;
  return [["gmail", P.email && gmailUrl(P.email), iconsOnly ? "Email" : P.email], ["linkedin", P.linkedin, "LinkedIn"], ["github", P.github, "GitHub"]].filter((l) => l[1])
    .map(([id, url, label]) => `<a class="social ${id}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${ICONS[id]}${text(label)}<span class="sr-only"> (opens in a new tab)</span></a>`);
}

function buildHeader() {
  $("#site-header").innerHTML = `
    <div class="bar">
      <a class="brand" href="index.html" aria-label="SR, ${esc(window.PROFILE.name)}, home"><svg viewBox="0 0 84 64" aria-hidden="true"><rect width="84" height="64" rx="16" fill="#10150E"/><path d="M50 15H27.5a8.5 8.5 0 0 0 0 17H33a8.5 8.5 0 0 1 0 17H15" fill="none" stroke="#C5F244" stroke-width="7" stroke-linecap="round"/><path d="M50 49V15h9.5a8.5 8.5 0 0 1 0 17H50M58 32l10.5 17" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="15" cy="49" r="5.5" fill="#fff"/><circle cx="68.5" cy="49" r="5.5" fill="#C5F244"/></svg></a>
      <button class="menu-button" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
      <nav id="site-nav" aria-label="Main">
        <ul>${PAGES.map(([id, label]) => `<li><a href="${id}.html" data-page="${id}"${id === currentPage ? ` aria-current="${fileName === id ? "page" : "true"}"` : ""}>${label}</a></li>`).join("")}</ul>
      </nav>
    </div>`;
  const button = $(".menu-button"), nav = $("#site-nav");
  const setMenu = (open) => {
    button.setAttribute("aria-expanded", open);
    button.textContent = open ? "Close" : "Menu";
    nav.classList.toggle("open", open);
  };
  button.addEventListener("click", () => setMenu(button.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); button.focus(); }
  });
}

function buildFooter() {
  const links = profileLinks(), next = PAGES[PAGES.findIndex(([id]) => id === fileName) + 1];
  $("#site-footer").innerHTML = `
    ${next && fileName !== "case-study" ? `<div class="wrap next-page"><a href="${next[0]}.html">Next: ${next[1]}</a></div>` : ""}
    <div class="wrap foot">
      <p>© 2026 ${esc(window.PROFILE.name)}</p>
      <ul>${[`<a href="projects.html">Projects</a>`, `<a href="assets/docs/Sharman-Rafiq-Resume.pdf">Resume (PDF)</a>`, `<a href="contact.html">Contact</a>`, ...links].map((l) => `<li>${l}</li>`).join("")}</ul>
    </div>
    <button class="to-top" type="button" hidden>Back to top</button>`;
  const top = $(".to-top");
  top.addEventListener("click", () => {
    window.scrollTo({ top: 0 });
    const brand = $(".brand"); brand.focus({ preventScroll: true });
  });
  addEventListener("scroll", () => { top.hidden = scrollY < 700; }, { passive: true });
}

// A reminder for the site owner. It shows only on your own computer, never on the published site.
function ownerNote(extra) {
  const local = location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(location.hostname);
  const missing = ["university", "studyPeriod", "email", "github", "linkedin"].filter((k) => !window.PROFILE[k]);
  if (extra) missing.unshift(extra);
  const old = $(".owner-note"); if (old) old.remove();
  if (!local || !missing.length) return;
  const note = document.createElement("aside");
  note.className = "owner-note";
  note.innerHTML = `<p><strong>Only you can see this.</strong> Still missing: ${missing.join(", ")}. Details go in js/profile.js.</p><button type="button">Hide</button>`;
  $("button", note).addEventListener("click", () => note.remove());
  document.body.append(note);
}

buildHeader();
buildFooter();
ownerNote();

// Scripts fill each page after it opens, so jump to the requested section again.
addEventListener("load", () => { const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (target) target.scrollIntoView(); });

/* Motion. Cards and pictures fade in when they scroll into view. Visitors who ask for less motion see everything at once. */
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const MOVING = "#featured-list > *, .about > *, .trio > *, .degree > *, #certificates > *, .job, .skill-group, .project, #videos > *, .path-cards > *, .work > li, .compare, #journey > li, #plan > li, #goal, .resume > *, .entry, main figure";

function reveal(item, order = 0) {
  item.classList.remove("wait");
  if (calm.matches) return;
  item.style.setProperty("--delay", `${Math.min(order, 4) * 80}ms`);
  item.classList.add("reveal");
  item.addEventListener("animationend", (e) => { if (e.target === item) item.classList.remove("reveal"); });
}

document.addEventListener("DOMContentLoaded", () => {
  if (calm.matches || !("IntersectionObserver" in window)) return;
  const watcher = new IntersectionObserver((seen) => {
    seen.filter((x) => x.isIntersecting || x.boundingClientRect.top < 0).forEach((x, i) => { watcher.unobserve(x.target); reveal(x.target, i); });
  }, { rootMargin: "0px 0px -6% 0px" });
  $$(MOVING).forEach((item) => { item.classList.add("wait"); watcher.observe(item); });
});
