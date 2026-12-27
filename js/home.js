// Home page: fills the sections from profile.js and data.js, then adds filters and the contact form.
const { skills, filters, projects, roadmap, journal } = window.SITE;
const LEVELS = { foundation: "Foundation", practiced: "Practiced", applied: "Independent" };
const projectName = Object.fromEntries(projects.map((p) => [p.id, p.title.split(":")[0]]));
const P = window.PROFILE;
const caseUrl = (id) => `case-study.html?id=${encodeURIComponent(id)}`;

const facts = (rows) => rows.filter((r) => r[1]).map(([t, d]) => `<div><dt>${t}</dt><dd>${esc(d)}</dd></div>`).join("");

/* About and experience */
$("#facts").innerHTML = facts([["Degree", P.degree], ["University", P.university], ["Focus", "AI and data science"], ["Languages", P.languages.join(", ")]]);
$("#jobs").innerHTML = P.experience.map((j) => `
  <article class="job"><p class="length">${esc(j.length)}</p><div><h3>${esc(j.role)}</h3><p class="where">${esc(j.company)}${j.when ? `<br>${esc(j.when)}` : ""}</p></div>${list(j.points)}</article>`).join("");

/* Skills */
$("#skill-groups").innerHTML = skills.map((g) => `
  <section class="skill-group"><svg viewBox="0 0 32 32" aria-hidden="true">${g.icon}</svg><h3>${esc(g.group)}</h3>
    <ul>${g.items.map((s) => `<li><span>${esc(s.name)}</span><span class="level ${s.level}">${LEVELS[s.level]}</span></li>`).join("")}</ul>
    ${g.evidence.length ? `<p class="evidence">Examples: ${g.evidence.map((id) => `<a href="${caseUrl(id)}">${esc(projectName[id])}</a>`).join(", ")}</p>` : ""}</section>`).join("");

/* Education */
$("#degree").innerHTML = `<h3>${esc(P.degree)}</h3><p>${[P.university, P.studyPeriod, P.semester].filter(Boolean).map(esc).join("<br>")}</p>`;
$("#certificates").innerHTML = P.certificates.map((c) => `
  <figure><a href="${c.image}"><img src="${c.image}" alt="Certificate: ${esc(c.title)}" width="1100" height="${c.letter ? 1552 : /21st/.test(c.image) ? 754 : 832}"${c.letter ? ' class="letter"' : ""} loading="lazy"></a><figcaption><strong>${esc(c.title)}</strong>${[c.by, c.when].filter(Boolean).map(esc).join(", ")}</figcaption></figure>`).join("");
$("#courses").innerHTML = P.courses.map((name) => `<li>${esc(name)}</li>`).join("");

/* Portrait on the front page. Until the picture file exists, a drawn figure keeps its place. */
const photo = $("#photo");
const showFigure = () => { photo.innerHTML = `<img class="figure" src="assets/img/portrait-placeholder.svg" alt="" width="600" height="720">`; };
if (P.photo) {
  const img = new Image();
  img.alt = "Portrait of " + P.name;
  img.addEventListener("load", () => photo.replaceChildren(img));
  img.addEventListener("error", () => { showFigure(); ownerNote("photo (" + P.photo + ")"); });
  img.src = P.photo;
} else showFigure();
$("#hero-links").innerHTML = profileLinks(true).join("");

/* Projects and filter */
function showProjects(tag) {
  const shown = projects.filter((p) => tag === "all" || p.tags.includes(tag));
  $$("#filters button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.tag === tag));
  $("#project-count").textContent = shown.length === 1 ? "1 project" : `${shown.length} projects`;
  $("#project-list").innerHTML = shown.length ? shown.map((p) => `
    <article class="project">
      ${p.study ? `<a class="shot" href="${caseUrl(p.id)}" tabindex="-1" aria-hidden="true"><img src="${p.image}" alt="" width="1440" height="810" loading="lazy"></a>` : `<div class="shot"><img src="${p.image}" alt="${esc(p.alt)}" width="1440" height="810" loading="lazy"></div>`}
      <div>
        <h3>${p.study ? `<a href="${caseUrl(p.id)}">${esc(p.title)}</a>` : esc(p.title)}</h3>
        <p class="lead">${esc(p.result)}</p>
        <p class="meta"><span class="status ${p.status === "Completed" ? "done" : "now"}">${esc(p.status)}</span> ${esc(p.tools.join(", "))}</p>
        ${p.study ? `<p class="actions"><a href="${caseUrl(p.id)}">Case study<span class="sr-only">: ${esc(p.title)}</span></a>
        <a href="${p.study.files[0][1]}">${p.app ? "Open the dashboard" : "Watch the video"}<span class="sr-only">: ${esc(p.title)}</span></a></p>` : ""}
      </div>
    </article>`).join("") : `
    <div class="empty"><p>No projects in this category yet. Choose another category, or see the <a href="#roadmap">roadmap</a>.</p>
      <button type="button" class="button quiet" id="reset-filter">Show all projects</button></div>`;
  const reset = $("#reset-filter");
  if (reset) reset.addEventListener("click", () => { showProjects("all"); $('#filters [data-tag="all"]').focus(); });
}
$("#filters").innerHTML = filters.map(([tag, label]) => `<button type="button" data-tag="${tag}">${label}</button>`).join("");
$("#filters").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) showProjects(b.dataset.tag); });
showProjects("all");

/* Project videos */
$("#videos").innerHTML = projects.filter((p) => p.video).map((p) => `
  <figure><video controls preload="none" muted playsinline width="1440" height="810" poster="${p.video.poster}" aria-label="${esc(p.title)} video"><source src="${p.video.src}" type="video/mp4"></video>
    <figcaption><strong>${esc(p.title.split(":")[0])}</strong> ${esc(p.video.caption)}</figcaption></figure>`).join("");

/* Roadmap: what is done, the plan for the year, and the long-term goal */
const statusClass = { "Completed": "done", "In progress": "now", "Planned": "later" };
const badge = (r) => `<span class="status ${statusClass[r.status]}">${r.status}</span>`;
const plan = (r) => `<dl><div><dt>Deliverable</dt><dd>${esc(r.output)}</dd></div><div><dt>Success criteria</dt><dd>${esc(r.done)}</dd></div><div><dt>Resources</dt><dd>${r.learn.map(([n, u]) => outLink(n, u)).join(", ")}</dd></div></dl>`;
$("#journey").innerHTML = roadmap.sofar.map((r) => `
  <li class="${statusClass[r.status]}"><p class="when">${esc(r.when)}</p><h4>${esc(r.stage)}</h4>${badge(r)}<p>${esc(r.goal)}</p></li>`).join("");
$("#plan").innerHTML = roadmap.plan.map((r) => `
  <li><div class="phase"><h4>${esc(r.stage)}</h4><p class="when">${esc(r.when)}</p>${badge(r)}</div>
    <div><div class="year" aria-hidden="true">${"JFMAMJJASOND".split("").map((m, i) => `<span${i >= r.start && i < r.end ? ' class="on"' : ""}>${m}</span>`).join("")}</div>
      <p class="goal">${esc(r.goal)}</p>${plan(r)}</div></li>`).join("");
$("#goal").innerHTML = `<p>${esc(roadmap.goal.when)}</p><h3>${esc(roadmap.goal.stage)}</h3><p>${esc(roadmap.goal.goal)}</p>`;

/* Journal */
const niceDate = (iso) => new Date(iso + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
$("#entries").innerHTML = journal.map((j) => `
  <details class="entry"><summary><h3>${esc(j.title)}</h3><span><time datetime="${j.date}">${niceDate(j.date)}</time>, ${esc(j.topic)}</span></summary>
    <p class="lead">${esc(j.learned)}</p>
    <h4>The question</h4><p>${esc(j.challenge)}</p>
    <h4>What I found</h4><p>${esc(j.resolved)}</p>
    <pre tabindex="0" aria-label="Code used"><code>${esc(j.code)}</code></pre>
    <h4>Next time</h4><p>${esc(j.improve)} <a href="${caseUrl(j.project)}">See the project</a></p></details>`).join("");

/* Contact */
const links = profileLinks();
$("#contact-links").innerHTML = links.length ? `<ul>${links.map((l) => `<li>${l}</li>`).join("")}</ul>` : "";
const copy = Object.assign(document.createElement("button"), { type: "button", className: "copy-email", textContent: "Copy email address" });
copy.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(P.email); copy.textContent = "Copied"; setTimeout(() => { copy.textContent = "Copy email address"; }, 2500); }
  catch { copy.textContent = P.email; }
});
$("#contact-links").append(copy);
$("#resume-links").innerHTML = profileLinks(true).join("");
$("#resume-summary").textContent = P.shortSummary;
$("#resume-facts").innerHTML = facts([["Experience", P.experience.map((j) => `${j.company.split(",")[0]} (${j.length})`).join(", ")], ["Education", `${P.degree}, ${P.studyPeriod}`], ["Languages", P.languages.join(", ")]]);

const form = $("#contact-form"), feedback = $("#form-feedback");
const rules = {
  name: (v) => v ? "" : "Enter your name.",
  email: (v) => !v ? "Enter your email address." : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Enter an email address like name@example.com.",
  subject: (v) => v ? "" : "Enter a subject.",
  message: (v) => !v ? "Write your message." : v.length < 10 ? "Write at least 10 characters." : ""
};
function check(field) {
  const problem = rules[field.name](field.value.trim());
  $(`#${field.id}-error`).textContent = problem;
  field.setAttribute("aria-invalid", Boolean(problem));
  return !problem;
}
const fields = Object.keys(rules).map((n) => form.elements[n]);
fields.forEach((f) => f.addEventListener("input", () => { feedback.innerHTML = ""; if (f.getAttribute("aria-invalid") === "true") check(f); }));

// With an access key the form sends through Web3Forms. Without one it only prepares the message.
const formKey = (P.formKey || "").trim(), send = $("#send");
send.textContent = formKey ? "Send message" : "Prepare message";
$("#form-note").textContent = formKey
  ? "Your message goes to my inbox through Web3Forms, an email service. I use your details only to reply."
  : "This form prepares your message for Gmail or your own email app. It does not send or store anything.";

// Offers other ways to send the same text, after a failed send or when there is no access key.
function offerOtherWays(intro, subject, text) {
  feedback.innerHTML = `<div class="ready"><p>${intro}</p>
    <p class="actions"><a class="button" href="${esc(gmailUrl(P.email, subject, text))}" target="_blank" rel="noopener noreferrer">Open in Gmail<span class="sr-only"> (opens in a new tab)</span></a> <a class="button quiet" href="mailto:${esc(P.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}">Open in email app</a>
    <button type="button" class="button quiet" id="copy">Copy message</button></p></div>`;
  $("#copy").addEventListener("click", async (ev) => {
    try { await navigator.clipboard.writeText(`${subject}\n\n${text}`); ev.target.textContent = "Copied"; }
    catch { ev.target.textContent = "Copy failed. Select the text above."; }
  });
}

let sending = false;
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (sending) return;
  const bad = fields.filter((f) => !check(f));
  if (bad.length) {
    feedback.innerHTML = `<p class="bad">Fix ${bad.length === 1 ? "1 field" : bad.length + " fields"} above. Everything you typed is still there.</p>`;
    bad[0].focus();
    return;
  }
  const [name, email, subject, message] = fields.map((f) => f.value.trim());
  const text = `${message}\n\n${name}\n${email}`;
  if (!formKey) {
    offerOtherWays("<strong>Your message is ready, but it has not been sent.</strong> Send it from Gmail or your email app, or copy the text.", subject, text);
    return;
  }
  sending = true;
  send.setAttribute("aria-disabled", "true");
  send.textContent = "Sending…";
  feedback.innerHTML = "";
  try {
    const reply = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: formKey, from_name: "Portfolio contact form", name, email, subject, message })
    });
    const result = await reply.json();
    if (!reply.ok || !result.success) throw new Error(result.message || `Status ${reply.status}`);
    form.reset();
    feedback.innerHTML = `<div class="ready"><p><strong>Message sent.</strong> Thank you, ${esc(name)}. I will reply to ${esc(email)}.</p></div>`;
  } catch (problem) {
    console.warn("Contact form:", problem.message);
    offerOtherWays("<strong>Your message was not confirmed as sent.</strong> Check your internet connection and try again, or send it another way.", subject, text);
  } finally {
    sending = false;
    send.removeAttribute("aria-disabled");
    send.textContent = "Send message";
  }
});

/* Active section in the menu */
const sections = SECTIONS.map(([id]) => document.getElementById(id));
function trackSection() {
  const line = innerHeight * 0.35;
  let current = sections[0];
  for (const s of sections) if (s.getBoundingClientRect().top <= line) current = s;
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1];
  markSection(current.id);
}
addEventListener("scroll", trackSection, { passive: true });
trackSection();

// The sections above were filled by script, so jump to the requested one again.
if (location.hash.length > 1) { const target = document.getElementById(location.hash.slice(1)); if (target) target.scrollIntoView(); }
