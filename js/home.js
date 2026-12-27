// Home page: portrait, contact icons and three featured projects.
// Links to sections of the earlier one-page version still work: they open the page that now holds the section.
const MOVED = { about: "about.html", career: "career.html", experience: "experience.html", skills: "skills.html", education: "about.html#education", projects: "projects.html", roadmap: "career.html#roadmap", resume: "resume.html", journal: "journal.html", contact: "contact.html" };
const goToMoved = () => { const page = MOVED[location.hash.slice(1)]; if (page) location.replace(page); };
addEventListener("hashchange", goToMoved);
goToMoved();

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

$("#featured-list").innerHTML = window.SITE.projects.filter((p) => p.study).map((p) => `
  <article class="feature"><a href="${caseUrl(p.id)}" tabindex="-1" aria-hidden="true"><img src="${p.image}" alt="" width="1440" height="810" loading="lazy"></a>
    <h3><a href="${caseUrl(p.id)}">${esc(p.title.split(":")[0])}</a></h3><p>${esc(p.result)}</p></article>`).join("");
