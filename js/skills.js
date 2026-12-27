// Skills page.
const { skills, projects } = window.SITE;
const LEVELS = { foundation: "Foundation", practiced: "Practiced", applied: "Independent" };
const projectName = Object.fromEntries(projects.map((p) => [p.id, p.title.split(":")[0]]));

$("#skill-groups").innerHTML = skills.map((g) => `
  <section class="skill-group"><svg viewBox="0 0 32 32" aria-hidden="true">${g.icon}</svg><h2>${esc(g.group)}</h2>
    <ul>${g.items.map((s) => `<li><span>${esc(s.name)}</span><span class="level ${s.level}">${LEVELS[s.level]}</span></li>`).join("")}</ul>
    ${g.evidence.length ? `<p class="evidence">Examples: ${g.evidence.map((id) => `<a href="${caseUrl(id)}">${esc(projectName[id])}</a>`).join(", ")}</p>` : ""}</section>`).join("");
