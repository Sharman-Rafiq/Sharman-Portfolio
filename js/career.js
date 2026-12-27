// Career page: the roadmap.
const { roadmap } = window.SITE;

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
