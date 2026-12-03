# Functional requirements

Each row describes expected release behavior. Planning and release verification are tracked in [Acceptance criteria](acceptance-criteria.md).

| ID | Capability | Required behavior | Verification |
| --- | --- | --- | --- |
| FR-01 | Introduction | Show the owner-approved name, profile image and short introduction on the homepage. Keep any missing asset or text as a labeled placeholder in the prototype. | AC-01 |
| FR-02 | Navigation | Provide labeled links from the homepage to each portfolio section and a Home link from every detail page. | AC-01 |
| FR-03 | Education and coursework | Present approved education and coursework entries in a combined section, with a readable empty state for either category. | AC-02 |
| FR-04 | Projects | List approved project titles and summaries and link each listed project to its detail page. | AC-03 |
| FR-05 | Skills | Display approved skills grouped under descriptive categories. | AC-02 |
| FR-06 | Achievements and activities | Provide separate headings for approved achievements and extracurricular activities, including hobbies when supplied. | AC-04 |
| FR-07 | Future plans | Display owner-approved future plans as a distinct section or preview. | AC-04 |
| FR-08 | Contact | Provide approved contact and professional links with descriptive labels. Omit links whose destinations are TBD. | AC-05 |
| FR-09 | Privacy statement | Link to a privacy statement that describes site and hosting data practices after review and identifies any external services used. | AC-05 |
| FR-10 | Bubble preview | Selecting a section bubble opens its short preview and aims for roughly twice its collapsed diameter when space permits. Use a viewport-fitting preview when space is limited. | AC-06, AC-07, AC-08 |
| FR-11 | Bubble collapse | Provide a Close control and Escape behavior that dismiss the preview, restore the homepage arrangement and return focus to the triggering control. | AC-06, AC-08 |
| FR-12 | Detail pages | Give each section and listed project a directly addressable page. Link from previews to relevant pages and provide a return route. | AC-03, AC-06 |
| FR-13 | Languages | Support Kazakh, Russian and English on all portfolio pages, navigation, previews and the privacy statement. Preserve the current page when switching languages and update the page language metadata. | AC-08, AC-09 |
| FR-14 | Bubble motion | On motion-enabled layouts, surrounding bubbles drift gently and provide visible pointer feedback. Prevent movement from blocking selection. | AC-06 |
| FR-15 | Public access | Serve the portfolio and its direct detail URLs through an HTTPS-enabled free InfinityFree subdomain without requiring a sign-in. | AC-10 |
