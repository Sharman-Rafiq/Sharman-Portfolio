// Personal details used across the whole site and in the resume.
// Fill in the empty quotes. Anything left empty is hidden from the page.
window.PROFILE = {
  name: "Sharman Rafiq",
  headline: "Aspiring Data Scientist",
  degree: "BS Computer Science",
  semester: "7th semester, in progress",

  university: "University of Management and Technology (UMT)",
  studyPeriod: "2023 to 2027 (expected)",
  email: "sharmanrafiq1@gmail.com",
  // Paste the free access key from https://web3forms.com between the quotes to make the contact form send email.
  // The key is safe to publish. While it is empty, the form only prepares a message for Gmail.
  formKey: "6ff14439-2ce4-43b5-9cd1-9f2dc4c67756",
  github: "https://github.com/Sharman-Rafiq",
  linkedin: "https://www.linkedin.com/in/sharman-rafiq",
  photo: "assets/img/sharman-cutout.webp",   // front page, background removed

  summary: "Final-year Computer Science student at UMT focused on data science and machine learning. One year of experience as a Junior Data Analyst at Innoware Labs, with internships at FlyRank and TechBuzz. Looking for a junior data scientist role or a data science internship.",
  // One line for the Resume section of the page.
  shortSummary: "Final-year Computer Science student with one year of experience as a junior data analyst, looking for a data science role.",
  languages: ["Urdu", "English"],

  // Work experience. Add more lines to "points" to describe a role.
  experience: [
    { role: "Junior Data Analyst", company: "Innoware Labs", when: "", length: "1 year",
      points: ["Worked for one year in a junior data analyst role."] },
    { role: "Intern", company: "FlyRank", when: "", length: "1 year",
      points: ["Completed a one-year internship alongside my degree."] },
    { role: "Social Media Marketing Intern", company: "TechBuzz, Lahore", when: "August to November 2025", length: "4 months",
      points: ["Planned posts with a content calendar.", "Researched topics and content ideas.", "Helped manage the company’s social media."] }
  ],

  certificates: [
    { title: "Internship letter: Social Media Marketing", by: "TechBuzz", when: "November 2025", image: "assets/img/cert-techbuzz.webp", letter: true },
    { title: "AI Fluency: Framework and Foundations", by: "Anthropic", when: "", image: "assets/img/cert-ai-fluency.webp" },
    { title: "Claude 101", by: "Anthropic", when: "", image: "assets/img/cert-claude-101.webp" },
    { title: "21st Century Skills (SD-102)", by: "UMT Connected", when: "August 2026", image: "assets/img/cert-21st-century-skills.webp" }
  ],

  // Courses completed or in progress that matter most for data science.
  courses: ["Programming", "Data structures", "Database systems", "Probability and statistics", "Artificial intelligence", "Web technologies"]
};
