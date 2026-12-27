// Site content: skills, projects, roadmap and journal.
// To add an item, copy an existing block and change its text.
window.SITE = {
  skills: [
    { group: "Programming", icon: '<path d="M11 9l-7 7 7 7M21 9l7 7-7 7M18 6l-4 20"/>',
      items: [{ name: "Python", level: "practiced" }, { name: "SQL", level: "practiced" }, { name: "JavaScript", level: "practiced" }], evidence: ["tumor-detection", "seattle-airbnb", "uni-event"] },
    { group: "Data analysis", icon: '<path d="M5 27V15M12 27V7M19 27V18M26 27V11"/>',
      items: [{ name: "pandas and NumPy", level: "practiced" }, { name: "Data cleaning", level: "practiced" }, { name: "Exploratory analysis", level: "practiced" }, { name: "Statistics", level: "foundation" }], evidence: ["seattle-airbnb"] },
    { group: "Machine learning", icon: '<circle cx="7" cy="9" r="3"/><circle cx="7" cy="23" r="3"/><circle cx="25" cy="16" r="3"/><path d="M10 10l12 5M10 22l12-5"/>',
      items: [{ name: "scikit-learn", level: "practiced" }, { name: "Regression and classification", level: "practiced" }, { name: "Model evaluation", level: "practiced" }, { name: "Image models (MobileNetV2)", level: "practiced" }], evidence: ["tumor-detection", "seattle-airbnb"] },
    { group: "Visualisation and design", icon: '<path d="M4 5v22h24M9 21l6-7 5 4 7-10"/>',
      items: [{ name: "Matplotlib", level: "practiced" }, { name: "Interactive dashboards", level: "practiced" }, { name: "Streamlit", level: "practiced" }, { name: "Graphic design", level: "practiced" }], evidence: ["seattle-airbnb", "tumor-detection"] },
    { group: "Web, mobile and databases", icon: '<ellipse cx="16" cy="8" rx="11" ry="4"/><path d="M5 8v16c0 2.200 5 4 11 4s11-1.800 11-4V8M5 16c0 2.200 5 4 11 4s11-1.800 11-4"/>',
      items: [{ name: "PostgreSQL and Supabase", level: "practiced" }, { name: "Next.js and React", level: "practiced" }, { name: "HTML and CSS", level: "practiced" }, { name: "Mobile app development", level: "practiced" }, { name: "Git and GitHub", level: "foundation" }], evidence: ["uni-event"] },
    { group: "Professional skills", icon: '<path d="M4 6h24v16H14l-6 5v-5H4zM10 12h12M10 16h8"/>',
      items: [{ name: "Communication", level: "practiced" }, { name: "Collaboration", level: "practiced" }, { name: "Critical thinking", level: "practiced" }, { name: "Content research", level: "practiced" }], evidence: [] }
  ],
  filters: [
    ["all", "All"], ["analysis", "Data analysis"], ["ml", "Machine learning"], ["vision", "Computer vision"], ["web", "Web and database"]
  ],

  projects: [
    {
      id: "tumor-detection", title: "Brain Tumor AI", tags: ["ml", "vision"], status: "Completed",
      summary: "A web app that reads a brain MRI scan and answers glioma, meningioma, pituitary tumour or no tumour.",
      tools: ["Python", "MobileNetV2", "Streamlit"], image: "assets/img/brain-tumor-ai-1.webp",
      alt: "Start page of Brain Tumor AI with the model, four classes, input size and status.",
      result: "Upload a brain MRI scan and get one of four answers with a confidence score.",
      video: { src: "assets/video/brain-tumor-ai.mp4", poster: "assets/img/brain-tumor-ai-2.webp", caption: "Uploading three scans and downloading a report." },
      study: {
        overview: ["Brain Tumor AI is a dashboard for one question: does this MRI scan show a tumour, and of which kind? It is for learning only and not for medical decisions."],
        problem: ["A trained model is hard to use from code alone. The app puts it behind an upload button and explains each answer with charts."],
        users: ["Students and teachers who want to see an image model at work. It must not replace a doctor."],
        scope: ["Accept a JPG or PNG scan.", "Answer with one of four classes.", "Show the confidence and the probability of every class.", "Let the user download a short report."],
        tools: ["Python, a MobileNetV2 image model and a Streamlit dashboard. A separate comparison uses OpenCV and scikit-learn."],
        approach: ["Resize the uploaded scan to 224 x 224 pixels.", "Pass it to the MobileNetV2 model.", "Turn the output into four probabilities.", "Show the answer, the confidence, a bar for each class and a ring chart."],
        outputs: ["A dashboard that runs in the browser.", "A text report for each scan.", "A smaller comparison model, tested on 574 scans."],
        figures: [
          { src: "assets/img/brain-tumor-ai-1.webp", alt: "Start page of Brain Tumor AI with the model, four classes, input size and status.", caption: "The start page." },
          { src: "assets/img/brain-tumor-ai-3.webp", alt: "Ring chart that is almost all meningioma, with small slices for the other classes.", caption: "How sure the model is about each class." },
          { src: "assets/img/tumor-dashboard.webp", alt: "Dark dashboard with a list of MRI scans, one large scan, the model’s answer and a chart of scores.", caption: "The separate comparison model, which only answers tumour or no tumour." }
        ],
        challenges: [["Could a model get the answer from the wrong clue?", "To find out, a comparison model saw only the height and width of each file in a public MRI dataset. It still scored 81%, because the healthy and tumour files probably come from different sources."], ["One answer hides how sure the model is.", "The app shows all four probabilities, so a close call does not look like a certain one."]],
        testing: { head: ["Uploads in the video", "Answer", "Confidence"], rows: [["Scan 1", "No tumour", "99.96%"], ["Scan 2, a photo of a screen", "No tumour", "89.69%"], ["Scan 3", "Meningioma", "96.14%"]], note: "Three uploads show that the app works. They do not measure how accurate it is. The comparison model found 95% of tumours in 574 unseen scans and wrongly flagged 22% of healthy ones." },
        results: ["The app gives a clear answer, a confidence and a report for each upload."],
        limits: ["The accuracy of the MobileNetV2 model on a full test set is not reported here yet.", "Confidence is not the same as being right.", "Never tested in a hospital."],
        lessons: ["A demo proves that an app runs. Only a test set proves that a model is good."],
        next: ["Report accuracy for each of the four classes.", "Highlight the part of the scan that led to the answer."],
        source: ["Comparison model: Brain Tumor Classification (MRI), Bhuvaji et al.", "https://github.com/sartajbhuvaji/brain-tumor-classification-dataset"],
        files: [["Watch the app video", "assets/video/brain-tumor-ai.mp4"], ["Open the comparison dashboard", "evidence/tumor-detection/dashboard.html"], ["Read the comparison notebook", "evidence/tumor-detection/tumor_detection.html"], ["Download the comparison notebook (.ipynb)", "evidence/tumor-detection/tumor_detection.ipynb"]]
      }
    },
    {
      id: "uni-event", title: "UniEvent: university event management", tags: ["web"], status: "Completed",
      summary: "A web app where students register for campus events, organizers run them and admins manage everything.",
      tools: ["Next.js", "Supabase (PostgreSQL)", "Tailwind CSS"], image: "assets/img/uni-event-dashboard.webp",
      alt: "UniEvent admin portal with four totals and a table of users and their roles.",
      result: "Three roles, live seat limits and an admin portal, with the rules kept in the database.",
      video: { src: "assets/video/uni-event-dashboard.mp4", poster: "assets/img/uni-event-dashboard.webp", caption: "Changing a role, adding a society, cancelling an event, then checking the activity log." },
      app: "evidence/uni-event/index.html",
      study: {
        overview: ["UniEvent puts campus events in one place. It was built for the Advance Database Systems Lab (CS431L)."],
        problem: ["Events are often shared in chat groups. Students miss them, seats are overbooked, and nobody can see who changed what."],
        users: ["Students who register for events.", "Organizers who create events for a society.", "Admins who manage users, societies and every event."],
        scope: ["Sign up and log in with one of three roles.", "Create, view and cancel events.", "Register or cancel, with a seat limit.", "Reports, analytics and an admin portal."],
        tools: ["Next.js and Tailwind CSS for the pages, Supabase (PostgreSQL) for data and login, and Vercel for hosting."],
        approach: ["Keep app tables, the audit log and reports in three separate schemas.", "Add named rules for every table.", "Put each action in a database function, so the page cannot skip a check.", "Lock the event row during registration, so two students cannot take the last seat.", "Write every change to an activity log."],
        outputs: ["A database with 6 tables and 7 views.", "Pages for events, organizers, reports, analytics and admins.", "An activity log that only the database can write."],
        figures: [
          { src: "assets/img/uni-event-dashboard.webp", alt: "UniEvent admin portal with four totals and a table of users and their roles.", caption: "The admin portal. The demo on this site runs the real page with made-up people." }
        ],
        challenges: [["Two students, one seat.", "Checking the seats and then saving leaves a small gap. The function locks the event row first, so the second student waits and then sees that the event is full."], ["A student could become an admin.", "Testing showed that students could edit every column of their own profile, including the role. Update rights now cover only the name and roll number."]],
        testing: { head: ["Test", "Database answer"], rows: [["Register without logging in", "Please log in first"], ["Register twice", "You are already registered for this event"], ["Register for a full event", "Sorry, all seats are full"], ["Register for a cancelled event", "Registration is closed for this event"], ["Student changes a role", "Only admins can change roles"], ["Admin removes own admin role", "You cannot remove your own admin role"], ["Add a society twice", "A society with this name already exists"], ["Student makes themselves admin", "Permission denied"]], note: "These are 8 of 21 checks, all passed, run on a local PostgreSQL copy with rebuilt tables. The live Supabase project was not used." },
        results: ["Every rule held in the tests, including seat limits, roles and cancelled events."],
        limits: ["The demo here covers only the admin page and does not save changes.", "Checks were run by one user at a time, so the row lock was not tested under load."],
        lessons: ["Rules that matter belong in the database, because every page that uses it then follows them."],
        next: ["Send a reminder before each event.", "Test many registrations at the same moment."],
        source: null,
        files: [["Open the dashboard", "evidence/uni-event/index.html"], ["Database rules (.sql)", "evidence/uni-event/source/03_rules.sql"], ["Database functions (.sql)", "evidence/uni-event/source/05_logic.sql"], ["Admin page code (.js)", "evidence/uni-event/source/admin-page.js"], ["Database notes (.md)", "evidence/uni-event/source/DB_README.md"]]
      }
    },
    {
      id: "seattle-airbnb", title: "Seattle Airbnb prices", tags: ["analysis", "ml"], status: "Completed",
      summary: "An analysis of 3,818 homes that shows where and when prices rise, with a model that suggests a nightly price.",
      tools: ["Python", "pandas", "scikit-learn"], image: "assets/img/airbnb-dashboard.webp",
      alt: "Plum and coral dashboard with a map of Seattle homes, median prices by area, prices by month and a price calculator.",
      result: "Suggests a nightly price. Half of its guesses are within $19 of the real one.",
      video: { src: "assets/video/airbnb-dashboard.mp4", poster: "assets/img/airbnb-dashboard.webp", caption: "Exploring the map, filtering homes and pricing a flat." },
      app: "evidence/seattle-airbnb/dashboard.html",
      study: {
        overview: ["This project uses real Airbnb data from Seattle to answer three questions: where are homes expensive, when do prices rise, and what would be a fair price for a new listing?"],
        problem: ["A new host has to guess a price. Too high and nobody books. Too low and money is lost on every night."],
        users: ["New hosts who need a starting price.", "Travellers who want to know the cheaper areas and months."],
        scope: ["Compare prices by area, room type and month.", "Build a price model and compare it with a simple baseline.", "Turn the results into a dashboard.", "Not included: photos, reviews text and real bookings."],
        tools: ["Python, pandas, Matplotlib and scikit-learn in a Jupyter notebook. The dashboard is plain JavaScript."],
        approach: ["Turn prices such as $1,000.00 from text into numbers.", "Use medians, because a few luxury homes pull the average up.", "Compare each home with its own yearly average to see the effect of the season.", "Keep all homes of one host on the same side of the test split.", "Test the best model once, on 863 homes it had not seen."],
        outputs: ["A dashboard with a map, filters and a price calculator.", "A notebook with every step.", "A price model for five simple inputs."],
        figures: [
          { src: "assets/img/airbnb-dashboard.webp", alt: "Plum and coral dashboard with a map of Seattle homes, median prices by area, prices by month and a price calculator.", caption: "The dashboard. Each dot on the map is one home." },
          { src: "assets/img/areas.webp", alt: "Bar chart of the median price of a whole home by area. Magnolia is highest at $200, Delridge and University District lowest at $95.", caption: "Median price per night for a whole home." },
          { src: "assets/img/predictions.webp", alt: "Scatter chart of real and predicted prices. Most homes under $200 lie near the line, and expensive homes are predicted too low.", caption: "Real and predicted prices for the test homes." }
        ],
        challenges: [["The model recognised hosts, not homes.", "One host can own many similar flats. With hosts mixed between training and test, the random forest looked better than it was. With hosts kept apart, its lead disappeared."], ["647 homes had no rating.", "627 of them had never been reviewed. Filling the gaps with an average would have invented opinions, so the ratings stay empty."]],
        testing: { head: ["Average error per night", "Hosts mixed", "Hosts kept apart"], rows: [["Always the median price", "$53.83", "$53.83"], ["Random forest", "$32.48", "$34.34"], ["Ridge regression (chosen)", "$33.75", "$34.04"]], note: "On the 863 test homes, ridge regression has an average error of $33.85, against $61.36 for always guessing the median." },
        results: ["Magnolia is the most expensive area for a whole home, at a median of $200 a night. Prices are highest in July, 6.3% above the yearly average, and lowest in January, 7.6% below it."],
        limits: ["The data is from January 2016, so the prices are out of date.", "These are asking prices, not what guests paid.", "The model guesses about $97 too low for homes above $200, because it cannot see views or quality."],
        lessons: ["How the data is split can matter more than which model is used."],
        next: ["Repeat the analysis with recent data.", "Add review text to capture the quality of a home."],
        source: ["Seattle Airbnb Open Data, collected by Inside Airbnb", "https://www.kaggle.com/datasets/airbnb/seattle"],
        files: [["Open the dashboard", "evidence/seattle-airbnb/dashboard.html"], ["Read the notebook", "evidence/seattle-airbnb/seattle_airbnb.html"], ["Download the notebook (.ipynb)", "evidence/seattle-airbnb/seattle_airbnb.ipynb"], ["Download the data (.csv)", "evidence/seattle-airbnb/listings.csv"]]
      }
    },
    // A project without a "study" block shows only its card.
    {
      id: "structsure-ai", title: "StructsureAI: final year project", tags: ["ml", "vision"], status: "In progress",
      summary: "A final year team project that reads house plans and checks them against selected building bylaws.",
      tools: ["Python", "Machine learning", "Computer vision"], image: "assets/img/structsure-ai.webp",
      alt: "Illustration of a house plan with two measured gaps, and three possible answers: meets the rule, breaks the rule, cannot be verified.",
      result: "Reads a house plan and checks it against selected building bylaws. My final year team project, still being built."
    }
  ],

  // "start" and "end" are months in 2027: 0 is the start of January, 12 is the end of December.
  roadmap: {
    sofar: [
      { stage: "Started my degree", when: "2023", status: "Completed", goal: "Began BS Computer Science at UMT with programming, problem solving and mathematics." },
      { stage: "Core computer science", when: "2024 to 2025", status: "Completed", goal: "Data structures, databases, probability and statistics." },
      { stage: "Work experience", when: "During my degree", status: "Completed", goal: "Junior Data Analyst at Innoware Labs, with internships at FlyRank and TechBuzz." },
      { stage: "AI and data science", when: "2026", status: "In progress", goal: "Machine learning, image models and my final year project." }
    ],
    plan: [
      { stage: "SQL and statistics", when: "January to March", start: 0, end: 3, status: "Planned", goal: "Strengthen the analysis skills that junior roles ask for.", output: "15 SQL queries and 3 hypothesis tests in one report", done: "Every query runs and every test states its assumptions", learn: [["Kaggle: Advanced SQL", "https://www.kaggle.com/learn/advanced-sql"], ["ISL textbook", "https://www.statlearning.com"]] },
      { stage: "Machine learning and graduation", when: "April to July", start: 3, end: 7, status: "Planned", goal: "Take one machine learning project from raw data to final report.", output: "3 compared models, a written report and my BS degree", done: "Models are scored on unseen data and all courses are passed", learn: [["scikit-learn: model evaluation", "https://scikit-learn.org/stable/modules/model_evaluation.html"]] },
      { stage: "Job search", when: "August to December", start: 7, end: 12, status: "Planned", goal: "Secure a data science internship or junior role.", output: "15 tailored applications and 5 practice interviews", done: "I have accepted an offer", learn: [["Kaggle competitions", "https://www.kaggle.com/competitions"]] }
    ],
    goal: { stage: "Data scientist", when: "Long-term goal, 2029 onwards", goal: "Lead data projects from the first question to a model that people use every day." }
  },

  journal: [
    {
      title: "The model that never looked at the brain", date: "2026-12-27", topic: "Computer vision", project: "tumor-detection",
      learned: "A high score can come from the wrong clue.",
      challenge: "I built a small comparison model next to Brain Tumor AI. Was it reading the scans, or something else about the files?",
      resolved: "A second model got only the height and width of each picture. It still scored 81% balanced accuracy, so the two groups of files probably come from different sources. The comparison model scored 88%, which is a smaller step up than it first looked.",
      code: 'size_only = cross_val_score(model, df[["h", "w"]], y, scoring="balanced_accuracy")',
      improve: "Try a silly baseline first, before trusting a good one."
    },
    {
      title: "My model was recognising hosts", date: "2026-12-27", topic: "Model testing", project: "seattle-airbnb",
      learned: "How you split the data decides whether a score is honest.",
      challenge: "A random forest beat ridge regression on Seattle prices by more than a dollar a night. Was it really better?",
      resolved: "Many hosts own several similar flats. When all homes of one host stayed on the same side of the split, the lead disappeared: $34.34 against $34.04. The forest had partly learned who the host was.",
      code: "cross_val_score(model, X, y, groups=df.host, cv=GroupKFold(5))",
      improve: "Ask what the rows share before splitting them at random."
    },
    {
      title: "Empty does not mean missing", date: "2026-12-27", topic: "Data cleaning", project: "seattle-airbnb",
      learned: "A gap in the data often has a reason, and the reason decides the fix.",
      challenge: "647 homes had no rating. Should I fill them with the average?",
      resolved: "627 of them had zero reviews. They were new, not broken. An average would have given them opinions that nobody wrote, so I left them empty.",
      code: "(df.number_of_reviews[df.review_scores_rating.isna()] == 0).sum()   # 627",
      improve: "Check every column with gaps against the columns next to it before filling anything."
    }
  ]
};
