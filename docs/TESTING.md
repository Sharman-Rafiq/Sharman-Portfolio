# Testing report

Date: 27 December 2026. Browser: Chromium, run by an automated script against a local server.

| Check | Result |
| --- | --- |
| No sideways scrolling at 360, 768 and 1280 px (9 pages, 3 case studies, unknown case study, 3 dashboards) | Pass, after a fix: the results table had widened case studies at 360 px |
| Automated accessibility check (axe-core) on the same 48 page and width combinations | No violations found |
| Project filters | Pass |
| Form: 4 empty fields give 4 messages and focus moves to the first | Pass |
| Form: wrong email format gives one message and keeps the other text | Pass |
| Form: "Message sent" appears only after the mail service confirms. A failed send keeps the text (service replies were simulated) | Pass |
| Menu opens all 9 pages and marks the current one. "Next" links and old one-page links also work | Pass |
| Phone menu opens with Enter and closes with Escape | Pass |
| Back to top | Pass |
| All links to files inside the site | Pass |
| Seattle price calculator in the browser on the 863 test homes | Median error $18.89, same as the notebook |
| UniEvent admin demo: change a role, add a society, refuse a duplicate, cancel an event | Pass |
| UniEvent database functions on a local PostgreSQL copy with rebuilt tables | 21 of 21 pass, after a fix: students could change their own role |
| Tumour dashboard shows the same results as the notebooks | Pass |
| All 3 project videos load | Pass |
| Opens by double-clicking `index.html` | Pass |
| Errors in the browser console | None |
| Front page with a test picture in place | Pass, the picture fills the frame |

## Still to test by hand

- The UniEvent role fix in `03_rules.sql` on the live Supabase project
- A second browser (Firefox or Edge) and a real phone.
- A Lighthouse performance report on the published address.
- A screen reader.
- A real message through the contact form.
- External links and the 404 page after publishing.
