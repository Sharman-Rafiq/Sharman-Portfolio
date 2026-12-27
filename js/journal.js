// Learning journal page.
const { journal } = window.SITE;

const niceDate = (iso) => new Date(iso + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
$("#entries").innerHTML = journal.map((j) => `
  <details class="entry"><summary><h2>${esc(j.title)}</h2><span><time datetime="${j.date}">${niceDate(j.date)}</time>, ${esc(j.topic)}</span></summary>
    <p class="lead">${esc(j.learned)}</p>
    <h3>The question</h3><p>${esc(j.challenge)}</p>
    <h3>What I found</h3><p>${esc(j.resolved)}</p>
    <pre tabindex="0" aria-label="Code used"><code>${esc(j.code)}</code></pre>
    <h3>Next time</h3><p>${esc(j.improve)} <a href="${caseUrl(j.project)}">See the project</a></p></details>`).join("");
