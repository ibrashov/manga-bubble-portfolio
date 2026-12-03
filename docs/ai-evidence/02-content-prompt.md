# Step 02 — Content, Privacy and Ethical Review

## Project context

Project: Manga Bubble Portfolio

Repository:
C:\dev\manga-bubble-portfolio

University assignment:
KBTU Software Engineering — TSIS #01.

Step 01 established the requirements baseline, user stories, acceptance criteria, prioritized backlog and three planned iterations.

The website concept is an interactive manga-inspired personal portfolio with a central profile bubble, surrounding interactive bubbles, expandable content previews and dedicated detailed pages.

The selected visual direction is light manga-inspired illustration, lavender accents, halftone textures, glossy circular bubbles and an illustrated campus or sky background.

## Current objective

Complete ONLY Step 02: Content, Privacy and Ethics.

Do not implement the website.

Read AGENTS.md, README.md and all Step 01 requirements before making changes.

Treat the existing requirements as the baseline. If new requirements or conflicts are discovered, document proposed changes instead of silently modifying the baseline.

If the official assignment PDF is available locally, inspect it and use its requirements. Otherwise, report that it was unavailable and rely on the documented requirements.

## Task A — Content architecture

Prepare a preliminary content structure based on the following proposed bubbles:

1. Central Profile Bubble — About Me.
2. Projects.
3. Skills.
4. Education and Coursework.
5. Achievements.
6. Hobbies and Extracurricular Activities.
7. Future Plans.
8. Contact.

For each bubble, define three levels of content:

- Collapsed state: visible title and icon.
- Expanded state: short information preview and navigation actions.
- Detailed page: complete information and supporting media.

Do not finalize the visual layout or UML diagrams during this stage.

## Task B — Personal content inventory

Prepare a structured content inventory covering:

- Short personal introduction.
- KBTU education.
- University major.
- Previous high school.
- Completed subjects or learning portfolio.
- Technical skills.
- Projects.
- Achievements.
- Hobbies.
- Extracurricular activities.
- Future study and career plans.
- Professional contact links.
- Privacy statement.

For every content item include:

- Stable content ID, such as CNT-01.
- Associated bubble or page.
- English version.
- Russian version.
- Kazakh version.
- Information source.
- Owner.
- Privacy classification.
- Verification status.
- Publication approval status.

Do not fabricate personal information.

If the owner has not provided a fact, mark it as TBD or Pending Owner Confirmation.

Unconfirmed content must not be treated as approved website content.

## Task C — Project portfolio inventory

Prepare draft content templates for the following potential projects:

- AI Clip Finder.
- Study Materials Exchange.
- Smart Campus Booking System.
- OCR Project.
- CNN vs MLP classification experiment.
- RNN and LSTM learning project.

For each project prepare fields for:

- Project title.
- Short bubble preview.
- Detailed description.
- Problem statement.
- Solution.
- Personal contribution.
- Technologies.
- Results.
- Screenshots.
- Repository link.
- Current status.
- Publication approval.

These are candidate projects only.

Do not invent performance metrics, technologies, achievements, repository links or personal contributions.

Do not assume that every project will appear on the final website.

## Task D — Personal information collection template

Create a simple Markdown questionnaire for the website owner to complete.

Request only information relevant to the assignment:

- Preferred public name in English, Russian and Kazakh.
- Short biography.
- University major and year of study.
- Previous high school.
- Selected coursework.
- Technical skills.
- Confirmed projects and contributions.
- Achievements.
- Hobbies.
- Extracurricular activities.
- Future plans.
- Approved professional links.
- Preferred profile photograph or illustration.

Do not request private identifiers, home address, phone number, grades, personal documents or account credentials.

Clearly explain that information will only be published after owner approval.

## Task E — Privacy classification

Create a privacy classification table with the following categories:

- Public.
- Private.
- Omitted.

Apply the classification to personal information, images, project screenshots, source code links and professional contact information.

The project currently has no authentication or private content area.

Therefore, private and omitted information must not be included in the public website, public assets or release bundle.

Avoid committing sensitive personal information to Git.

## Task F — Ethical risk assessment

Prepare a risk assessment covering:

- Oversharing personal information.
- Copyright infringement.
- Publishing photographs without permission.
- Fabricated AI-generated claims.
- Bias or inaccurate generated content.
- Incorrect translations.
- Account security.
- Accidental disclosure of credentials.
- Disclosure of confidential team project information.

For each risk include:

- Risk description.
- Likelihood.
- Impact.
- Mitigation.
- Verification method.
- Current status.

## Task G — Visual asset inventory

Create an asset inventory for potential website assets:

- Profile photograph.
- Manga-style profile illustration, if selected.
- Manga-inspired background illustrations.
- Halftone textures.
- Bubble icons.
- Project screenshots.
- University-related imagery.
- Fonts.
- Decorative elements.

For each asset record:

- Asset ID.
- Description.
- Source.
- Creator or owner.
- License or permission.
- Modification status.
- Intended usage.
- Publication approval.

If a concept image already exists in docs/references/, record it as a visual reference only.

Do not use the entire mockup as a production background image.

Do not download copyrighted manga panels or use existing anime characters without an appropriate license.

Original AI-generated illustrations may be considered later, with their provenance documented.

Do not generate or download assets during this stage.

## Task H — Contact and privacy statement

Propose a safe contact mechanism using approved professional links or a dedicated professional email address.

Do not create a contact form or backend.

Prepare a short privacy statement draft in English, Russian and Kazakh.

Clearly distinguish intended behavior from implemented and verified website behavior.

Do not claim that the website collects no data until the final implementation and hosting behavior have been reviewed.

## Required files

Create:

- docs/02-content/content-architecture.md
- docs/02-content/content-inventory.md
- docs/02-content/project-inventory.md
- docs/02-content/owner-questionnaire.md
- docs/02-content/privacy-classification.md
- docs/02-content/ethical-risk-assessment.md
- docs/02-content/asset-inventory.md
- docs/02-content/privacy-statement.md
- docs/02-content/contact-strategy.md
- docs/ai-evidence/02-content-prompt.md

Update where necessary:

- docs/ai-evidence/README.md
- docs/development-log.md
- README.md

Preserve all previous requirements documentation.

Save this exact prompt for AI evidence.

## Restrictions

- No application implementation.
- No HTML, CSS, JavaScript or React application code.
- No npm packages.
- No external design skill installation.
- No UML diagrams or final sitemap yet.
- No fabricated personal information or test results.
- No unapproved personal information in public assets.
- No automatic Git commit or push.
- No Step 03 implementation.

## Verification

Verify that:

1. All mandatory website content categories are represented.
2. English, Russian and Kazakh content fields exist.
3. Unconfirmed information is clearly marked.
4. Every potential asset has provenance and permission fields.
5. Personal information has a privacy classification.
6. Ethical risks have mitigation and verification methods.
7. Proposed content remains consistent with Step 01.
8. No application code or dependencies have been introduced.
9. git diff --check passes.

## Final response

Report:

- Completed work.
- Created and modified files.
- Content categories and candidate projects.
- Missing owner information.
- Privacy and ethical decisions.
- Any proposed requirements changes.
- Verification results.
- Proposed Git commit message.

Stop after Step 02.

Wait for the website owner's review and confirmation before committing or proceeding to Step 03.