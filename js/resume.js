// Resume page.
$("#resume-links").innerHTML = profileLinks(true).join("");
$("#resume-summary").textContent = P.shortSummary;
$("#resume-facts").innerHTML = facts([["Experience", P.experience.map((j) => `${j.company.split(",")[0]} (${j.length})`).join(", ")], ["Education", `${P.degree}, ${P.studyPeriod}`], ["Languages", P.languages.join(", ")]]);
