# Sharman Rafiq | Data Science Portfolio

My personal portfolio website for the career I am preparing for: data scientist. It shows who I am, what I can do today, three projects with case studies, and my plan for 2027.

**Live website:** https://sharman-rafiq.github.io/Sharman-Portfolio/

| | |
| --- | --- |
| Student | Sharman Rafiq |
| Program | BS Computer Science, University of Management and Technology (UMT) |
| Course | Web Technologies, individual project |
| Built with | HTML, CSS and JavaScript, without a framework |
| Hosted on | GitHub Pages |

![Dashboard of the Seattle Airbnb project](assets/img/airbnb-dashboard.webp)

## Pages

| Page | What it shows |
| --- | --- |
| [Home](https://sharman-rafiq.github.io/Sharman-Portfolio/) | Name, career title and featured projects |
| [About](https://sharman-rafiq.github.io/Sharman-Portfolio/about.html) | Background, strengths, education and certificates |
| [Experience](https://sharman-rafiq.github.io/Sharman-Portfolio/experience.html) | Work and internships |
| [Skills](https://sharman-rafiq.github.io/Sharman-Portfolio/skills.html) | Six skill groups with levels in words |
| [Projects](https://sharman-rafiq.github.io/Sharman-Portfolio/projects.html) | Project cards, filter, videos and links to case studies |
| [Career](https://sharman-rafiq.github.io/Sharman-Portfolio/career.html) | Why data science, and the 2027 roadmap |
| [Resume](https://sharman-rafiq.github.io/Sharman-Portfolio/resume.html) | Summary and PDF download |
| [Journal](https://sharman-rafiq.github.io/Sharman-Portfolio/journal.html) | Three learning entries |
| [Contact](https://sharman-rafiq.github.io/Sharman-Portfolio/contact.html) | Contact form, email, LinkedIn and GitHub |

## Projects

| Project | What it does | Tools |
| --- | --- | --- |
| [Brain Tumor AI](https://sharman-rafiq.github.io/Sharman-Portfolio/case-study.html?id=tumor-detection) | Reads a brain MRI scan and gives one of four answers. For learning only, not for medical use | Python, MobileNetV2, Streamlit |
| [UniEvent](https://sharman-rafiq.github.io/Sharman-Portfolio/case-study.html?id=uni-event) | Manages university events with three roles and seat limits | Next.js, Supabase (PostgreSQL), Tailwind CSS |
| [Seattle Airbnb prices](https://sharman-rafiq.github.io/Sharman-Portfolio/case-study.html?id=seattle-airbnb) | Studies 3,818 homes and suggests a nightly price | Python, pandas, scikit-learn |

StructsureAI, my final year team project, is also listed on the Projects page as "In progress".

## Features

- Project filter with a result counter
- Contact form that checks each field, keeps the typed text after an error, and says "Message sent" only after the email service confirms it
- Menu that works on phones and with a keyboard, and marks the current page
- Animations and page transitions, switched off for visitors who ask for less motion
- Interactive dashboards for the projects
- Layout for phone, tablet and desktop
- Custom page for wrong addresses

## Run it on your computer

1. On GitHub, choose **Code > Download ZIP** and extract it.
2. Double-click `index.html`.

Nothing needs to be installed. To run it on a local server instead, open a terminal in the folder, run the command below, and visit http://localhost:8000.

```bash
python -m http.server
```

To run the project notebooks:

```bash
pip install -r evidence/requirements.txt
jupyter notebook evidence
```

The tumour notebook also needs the MRI dataset. Its first cells give the download command.

## Folder structure

```text
index.html, about.html, ...   One HTML file for each page
case-study.html               Shows any case study, chosen by ?id= in the address
resume-print.html             Source of the PDF resume
404.html                      Page for wrong addresses
css/styles.css                All styles of the portfolio pages
js/profile.js                 Personal details, experience, certificates, courses
js/data.js                    Skills, projects, roadmap, journal
js/common.js                  Menu, footer, animations, shared functions
js/home.js, js/about.js, ...  One script for each page
assets/                       Pictures, videos, fonts, resume PDF
evidence/                     Notebooks, data, dashboards and code of the projects
docs/TESTING.md               Test results and checks still to do
```

## Change the content

- **Personal details:** edit `js/profile.js`.
- **Skills, projects, roadmap or journal:** edit `js/data.js`. To add an item, copy an existing block and change its text.
- **Resume PDF:** open `resume-print.html`, print it with "Save as PDF" and without headers and footers, then replace `assets/docs/Sharman-Rafiq-Resume.pdf`.
- **Contact form:** messages are sent through [Web3Forms](https://web3forms.com). The access key is `formKey` in `js/profile.js`. This key is made to be public.

After a change is committed to the `main` branch, GitHub Pages updates the live website within a few minutes.

## Testing

An automated script checked the pages in Chromium at 360, 768 and 1280 px. It found no sideways scrolling, no accessibility violations (axe-core) and no broken links inside the site. Full results and the remaining checks are in [docs/TESTING.md](docs/TESTING.md).

## Credits

- **AI assistance:** the website code, the Seattle Airbnb project, the tumour comparison model, the UniEvent demo data and first drafts of the text were made with help from Claude, an AI assistant.
- **Brain MRI scans:** [Brain Tumor Classification (MRI)](https://github.com/sartajbhuvaji/brain-tumor-classification-dataset), Bhuvaji et al. Only 24 sample scans are included, because the dataset states no licence.
- **Airbnb data:** [Seattle Airbnb Open Data](https://www.kaggle.com/datasets/airbnb/seattle), January 2016, collected by Inside Airbnb. Host IDs are replaced with plain numbers.
- **Icons:** Font Awesome Free (CC BY 4.0) and Simple Icons (CC0).
- **Fonts:** Schibsted Grotesk, Barlow, Nunito and Source Sans 3, under the SIL Open Font License (`assets/fonts/OFL.txt`).

Career information was checked with:

- [Data Scientists, US Bureau of Labor Statistics](https://www.bls.gov/ooh/math/data-scientists.htm)
- [Data Scientists, O*NET OnLine](https://www.onetonline.org/link/summary/15-2051.00)

## Contact

Sharman Rafiq: [sharmanrafiq1@gmail.com](mailto:sharmanrafiq1@gmail.com), [LinkedIn](https://www.linkedin.com/in/sharman-rafiq), [GitHub](https://github.com/Sharman-Rafiq)
