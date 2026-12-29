// Projects page: filter, project list and videos.
const { filters, projects } = window.SITE;

/* Projects and filter */
function showProjects(tag) {
  const shown = projects.filter((p) => tag === "all" || p.tags.includes(tag));
  $$("#filters button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.tag === tag));
  $("#project-count").textContent = shown.length === 1 ? "1 project" : `${shown.length} projects`;
  $("#project-list").innerHTML = shown.length ? shown.map((p) => `
    <article class="project">
      ${p.study ? `<a class="shot" href="${caseUrl(p.id)}" tabindex="-1" aria-hidden="true"><img src="${p.image}" alt="" width="1440" height="810" loading="lazy"></a>` : `<div class="shot"><img src="${p.image}" alt="${esc(p.alt)}" width="1440" height="810" loading="lazy"></div>`}
      <div>
        <h2>${p.study ? `<a href="${caseUrl(p.id)}">${esc(p.title)}</a>` : esc(p.title)}</h2>
        <p class="lead">${esc(p.result)}</p>
        <p class="meta"><span class="status ${p.status === "Completed" ? "done" : "now"}">${esc(p.status)}</span> ${esc(p.tools.join(", "))}</p>
        ${p.study ? `<p class="actions"><a href="${caseUrl(p.id)}">Case study<span class="sr-only">: ${esc(p.title)}</span></a>
        <a href="${p.study.files[0][1]}">${p.app ? "Open the dashboard" : "Watch the video"}<span class="sr-only">: ${esc(p.title)}</span></a></p>` : ""}
      </div>
    </article>`).join("") : `
    <div class="empty"><p>No projects in this category yet. Choose another category, or see the <a href="career.html#roadmap">roadmap</a>.</p>
      <button type="button" class="button quiet" id="reset-filter">Show all projects</button></div>`;
  const reset = $("#reset-filter");
  if (reset) reset.addEventListener("click", () => { showProjects("all"); $('#filters [data-tag="all"]').focus(); });
}
$("#filters").innerHTML = filters.map(([tag, label]) => `<button type="button" data-tag="${tag}">${label}</button>`).join("");
$("#filters").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { showProjects(b.dataset.tag); $$(".project").forEach(reveal); } });
showProjects("all");

/* Project videos */
$("#videos").innerHTML = projects.filter((p) => p.video).map((p) => `
  <figure><video controls preload="none" muted playsinline width="1440" height="810" poster="${p.video.poster}" aria-label="${esc(p.title)} video"><source src="${p.video.src}" type="video/mp4"></video>
    <figcaption><strong>${esc(p.title.split(":")[0])}</strong> ${esc(p.video.caption)}</figcaption></figure>`).join("");
