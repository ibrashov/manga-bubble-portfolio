# Step 10 · Detailed internal pages

The existing portfolio now has nine internal section pages and six project detail pages per language. The section pages cover About Me, Projects, Skills, Education and Coursework, Achievements, Hobbies and Activities, Future Plans, Contact and Privacy.

- About Me uses the accepted neutral emblem, presents the portfolio, and links to Projects, Skills and Education. Education has separate fields for university, major, previous high school and completed coursework.
- The Projects catalogue follows the six working titles in the project inventory. The same route manifest powers the catalogue, detail navigation and the six homepage preview links.
- Every detail page supports project status, tools, problem, objective, solution, workflow, implementation, contribution, results, lessons and evidence. Candidate topics come from the working titles. The project inventory has no verified results, media, development status or publication-ready links.
- Skills, Achievements, Activities and Future Plans expose their content groups and show pending states. Contact gives the present availability of public contact and links to the privacy statement.
- Privacy describes the static build, the current-tab motion preference and the prospective hosting review.

The official TSIS #01 assignment specifies the portfolio content on pp. 10 and 34–35. The website provides the requested routes and presentation. The [owner checklist](owner-content-checklist.md) tracks the personal and academic facts required to complete the submission. See the [verification log](verification.md) and [localized route inventory](../11-localization/route-inventory.md).

## File map

| Area | Updated or added files |
| --- | --- |
| Build and navigation | `scripts/build.mjs`, `src/navigation/routes.mjs`, `src/localization/locales.mjs` |
| Templates and styles | `src/templates/{pages,internal-pages,bubble-hub,manga-art}.mjs`, `src/styles/{site,internal-pages}.css` |
| Locale data | `src/content/{en,ru,kk}.json`, `src/localization/{en,ru,kk}.json` |
| Tests | `tests/localization.test.mjs`, `tests/browser-localization.test.mjs`, `tests/support/browser.mjs`, and the 08B, 08C, 08D, 09A and 09C browser suites |
| Project records | `README.md`, development log, requirements-to-design mapping, sitemap and three editable diagrams, content inventory, privacy classification and AI evidence index |
| New evidence | `docs/10-internal-pages/`, `docs/11-localization/`, and the exact prompt and response in `docs/ai-evidence/` |
