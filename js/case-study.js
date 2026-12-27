// Builds one case study from data.js, using the id in the address (case-study.html?id=...).
const id = new URLSearchParams(location.search).get("id");
const all = window.SITE.projects.filter((p) => p.study), project = all.find((p) => p.id === id), main = $("#main");
markSection("projects");

if (!project) {
  document.title = "Case study not found | " + window.PROFILE.name;
  main.innerHTML = `<div class="wrap missing"><h1>This case study is not available</h1><p>The link may be old or typed incorrectly. These are the case studies on the site:</p>
    <ul>${all.map((p) => `<li><a href="case-study.html?id=${p.id}">${esc(p.title)}</a></li>`).join("")}</ul></div>`;
} else {
  const s = project.study, next = all[(all.indexOf(project) + 1) % all.length];
  const text = (items) => items.map((t) => `<p>${esc(t)}</p>`).join("");
  const steps = (items) => `<ol>${items.map((t) => `<li>${esc(t)}</li>`).join("")}</ol>`;
  const figure = (f) => `<figure><img src="${f.src}" alt="${esc(f.alt)}" loading="lazy"><figcaption>${esc(f.caption)}</figcaption></figure>`;
  document.title = `${project.title} | ${window.PROFILE.name}`;

  const parts = [
    ["overview", "Overview", text(s.overview)],
    project.app && ["dashboard", "Dashboard", `<p><a class="button" href="${project.app}">Open the dashboard</a></p>`],
    ["problem", "Problem", text(s.problem)],
    ["users", "Who it is for", list(s.users)],
    ["scope", "Objectives and scope", list(s.scope)],
    ["tools", "Tools", text(s.tools)],
    ["approach", "Approach", steps(s.approach)],
    ["outputs", "Main outputs", list(s.outputs)],
    ["evidence", "Evidence", s.figures.map(figure).join("") + (project.video ? `<figure><video controls preload="none" muted playsinline width="1440" height="810" poster="${project.video.poster}"><source src="${project.video.src}" type="video/mp4">Your browser cannot play this video. <a href="${project.video.src}">Download it</a>.</video><figcaption>${esc(project.video.caption)}</figcaption></figure>` : "")],
    ["challenges", "Challenges", s.challenges.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join("")],
    ["testing", "Testing", `<div class="table-scroll" tabindex="0" role="region" aria-label="Test results"><table><thead><tr>${s.testing.head.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${s.testing.rows.map((r) => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p>${esc(s.testing.note)}</p>`],
    ["results", "Results and limits", text(s.results) + list(s.limits)],
    ["lessons", "Lessons and next steps", text(s.lessons) + list(s.next)],
    ["files", "Source files", `<ul>${s.files.map(([n, u]) => `<li><a href="${u}"${/\.html$/.test(u) ? "" : " download"}>${esc(n)}</a></li>`).join("")}</ul><p>${s.source ? `Data: ${outLink(s.source[0], s.source[1])}. ` : ""}This case study was written with help from an AI assistant.</p>`]
  ].filter(Boolean);

  main.innerHTML = `
    <header class="case-head"><div class="wrap"><p><a href="index.html#projects">All projects</a></p><h1>${esc(project.title)}</h1><p class="lead">${esc(project.result)}</p>
      <p class="meta"><span class="status done">${esc(project.status)}</span> ${esc(project.tools.join(", "))}</p></div></header>
    <div class="wrap case-body">
      <nav class="contents" aria-label="On this page"><h2>On this page</h2><ul>${parts.map(([pid, t]) => `<li><a href="#${pid}">${t}</a></li>`).join("")}</ul></nav>
      <div class="case-text">${parts.map(([pid, t, html]) => `<section id="${pid}"><h2>${t}</h2>${html}</section>`).join("")}
        <p class="next">Next project: <a href="case-study.html?id=${next.id}">${esc(next.title)}</a></p></div>
    </div>`;

  // Say so when an image or video is unavailable, instead of leaving a broken icon.
  $$("figure img", main).forEach((img) => img.addEventListener("error", () => { img.replaceWith(Object.assign(document.createElement("p"), { className: "empty", textContent: "Image unavailable. " + img.alt })); }));
  if (location.hash.length > 1) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
}
