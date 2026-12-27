// Experience page.
$("#jobs").innerHTML = P.experience.map((j) => `
  <article class="job"><p class="length">${esc(j.length)}</p><div><h2>${esc(j.role)}</h2><p class="where">${esc(j.company)}${j.when ? `<br>${esc(j.when)}` : ""}</p></div>${list(j.points)}</article>`).join("");
