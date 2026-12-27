# Sharman Rafiq: Data Scientist portfolio

A personal portfolio built with plain HTML, CSS and JavaScript. No framework and no build step.

## Open it

Double-click `index.html`. For the same behaviour as a live site, run `python -m http.server` in this folder and open http://localhost:8000.

## Add your details

1. Change your details in `js/profile.js`: contact links, summary, experience, certificates, languages and courses.
2. To change the front photo, replace `assets/img/sharman-cutout.webp` (transparent background). The About photo is `assets/img/sharman.jpg`.
3. Open `resume-print.html`, print it, choose "Save as PDF", turn off "Headers and footers", and save over `assets/docs/Sharman-Rafiq-Resume.pdf`. The resume uses the same details, so both stay consistent.

## Publish on GitHub Pages

1. Create a public repository and upload everything in this folder.
2. Settings > Pages > Deploy from a branch > `main` and `/ (root)` > Save.
3. After a minute or two the address appears at the top of that page.

## Files

| Path | What it holds |
| --- | --- |
| `index.html` | Home |
| `about.html` | About me, education and certificates |
| `experience.html`, `skills.html` | Work, and skills with their level |
| `projects.html` | Projects with filter and videos |
| `career.html` | Career path and roadmap |
| `resume.html` | Resume page. `resume-print.html` is the source of the PDF |
| `journal.html`, `contact.html` | Learning journal, contact form |
| `case-study.html` | One page that shows any project, chosen by `?id=` |
| `404.html` | Not-found page used by GitHub Pages |
| `js/profile.js` | Personal details |
| `js/data.js` | Skills, projects, roadmap, journal |
| `js/common.js` | Menu, footer, back to top, shared helpers |
| `js/home.js`, `js/about.js` and so on | One script for each page, with the same name |
| `js/case-study.js` | Case study page |
| `evidence/` | Code, data and charts for the three projects |
| `evidence/*/dashboard.html`, `evidence/uni-event/index.html` | The three dashboards, each with its own style and script |
| `evidence/uni-event/source/` | UniEvent code. `demo-data.js` stands in for Supabase in the demo |
| `docs/TESTING.md` | Test results |

To add a project, skill or journal entry, copy a block in `js/data.js` and change its text.

## Run the notebooks

    pip install -r evidence/requirements.txt
    jupyter notebook evidence

## Credits and AI use

- The website code, the Seattle Airbnb project, the tumour comparison model, the UniEvent demo data and the first draft of the text were made with help from an AI assistant (Claude).
- Brain MRI scans: Brain Tumor Classification (MRI), Bhuvaji et al. Only a sample of 24 scans is included, for the dashboard, because the repository states no licence. The notebook gives the download command for the rest.
- Seattle Airbnb Open Data (January 2016), collected by Inside Airbnb and shared on Kaggle. Host IDs are replaced with plain numbers.
- Icons: Font Awesome Free (CC BY 4.0) and Simple Icons (CC0).
- Typefaces: Schibsted Grotesk (site), Barlow, Nunito and Source Sans 3 (dashboards), all under the SIL Open Font License (`assets/fonts/OFL.txt`).

## Career research references

- Data Scientists, Occupational Outlook Handbook, US Bureau of Labor Statistics: https://www.bls.gov/ooh/math/data-scientists.htm
- Data Scientists, O*NET OnLine: https://www.onetonline.org/link/summary/15-2051.00

## Contact form

The form sends email through [Web3Forms](https://web3forms.com).

1. On web3forms.com, create an access key with the Gmail address that should receive the messages.
2. Copy the key from the email they send.
3. In `js/profile.js`, paste it between the quotes of `formKey: ""` and save.

The page says "Message sent" only after the service confirms it. If sending fails, the text stays in the form and Gmail, email app and copy buttons appear. Without a key, the form only prepares the message.
