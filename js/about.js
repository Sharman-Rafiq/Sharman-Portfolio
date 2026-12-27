// About page: facts, degree, courses and certificates.
$("#facts").innerHTML = facts([["Degree", P.degree], ["University", P.university], ["Focus", "AI and data science"], ["Languages", P.languages.join(", ")]]);

$("#degree").innerHTML = `<h3>${esc(P.degree)}</h3><p>${[P.university, P.studyPeriod, P.semester].filter(Boolean).map(esc).join("<br>")}</p>`;
$("#certificates").innerHTML = P.certificates.map((c) => `
  <figure><a href="${c.image}"><img src="${c.image}" alt="Certificate: ${esc(c.title)}" width="1100" height="${c.letter ? 1552 : /21st/.test(c.image) ? 754 : 832}"${c.letter ? ' class="letter"' : ""} loading="lazy"></a><figcaption><strong>${esc(c.title)}</strong>${[c.by, c.when].filter(Boolean).map(esc).join(", ")}</figcaption></figure>`).join("");
$("#courses").innerHTML = P.courses.map((name) => `<li>${esc(name)}</li>`).join("");
