# Acceptance criteria

These checks are planned. Record actual observations during the relevant reviews.

## AC-01

Story US-01. Requirements FR-01, FR-02, NFR-02.

- **Given** the homepage has approved content and publication links.
- **When** I open Home, follow each section link and use its Home link.
- **Then** the introduction and section labels are visible, each link reaches the intended section and Home takes one action.
- **Verification method** — Manual route and content walkthrough.

## AC-02

Story US-02. Requirements FR-03, FR-05.

- **Given** education, coursework and skills content is supplied.
- **When** I open the corresponding sections.
- **Then** approved entries appear under the correct headings and empty coursework or education categories explain that no entries are available.
- **Verification method** — Content inventory and empty-state walkthrough.

## AC-03

Story US-03. Requirements FR-04, FR-12, NFR-02.

- **Given** a listed project has approved content and a detail route.
- **When** I open Projects from Home and choose the project.
- **Then** its title and summary are visible in the listing, the detail is reached within two actions, and its URL opens directly and provides a return link.
- **Verification method** — Manual route test and action count.

## AC-04

Story US-04. Requirements FR-06, FR-07.

- **Given** approved content exists for these categories.
- **When** I visit their sections.
- **Then** each category appears under its own heading or label and matches the approved inventory.
- **Verification method** — Content inventory review.

## AC-05

Story US-05. Requirements FR-08, FR-09, NFR-05.

- **Given** the owner has reviewed publication details and the site’s data practices.
- **When** I inspect the contact section, privacy statement and published assets.
- **Then** approved destinations resolve, TBD links are absent, the statement matches observed practices and published files contain no unintended private data.
- **Verification method** — Link, privacy statement and image metadata audit.

## AC-06

Story US-06. Requirements FR-10, FR-11, FR-12, FR-14.

- **Given** a spacious motion-enabled homepage shows drifting bubbles.
- **When** I hover a bubble, select it, follow its detail link, return and reopen it, then dismiss with Close and repeat with Escape.
- **Then** hover gives visible feedback, the open preview approaches twice the prior diameter, the link opens the expected page and both dismissals restore the layout and trigger focus.
- **Verification method** — Pointer walkthrough and before/after diameter measurement.

## AC-07

Story US-07. Requirements FR-10, NFR-01, NFR-02.

- **Given** the viewport is 320, 375, 768 or 1440 CSS pixels.
- **When** I check each width and use the primary controls on narrow layouts.
- **Then** there is no horizontal scrolling, the static layout has readable viewport-fitting previews and primary touch targets measure at least 44 × 44 CSS pixels.
- **Verification method** — Viewport and touch-target checks.

## AC-08

Story US-08. Requirements FR-10, FR-11, FR-13, NFR-03, NFR-04.

- **Given** reduced motion is enabled and the page is opened at 200% zoom.
- **When** I navigate, open and dismiss a preview and switch language by keyboard.
- **Then** focus stays visible with no traps, drift and expansion animation are disabled, text stays readable without clipping and normal text contrast is at least 4.5:1.
- **Verification method** — Keyboard walkthrough, zoom inspection and contrast measurement.

## AC-09

Story US-09. Requirements FR-13.

- **Given** the release candidate has three approved translation sets.
- **When** I switch languages on Home, previews, details and the privacy page.
- **Then** content and navigation use the selected language, the route keeps the same context and page language metadata matches.
- **Verification method** — Translation checklist and DOM language inspection.

## AC-10

Story US-10. Requirements FR-15, NFR-06, NFR-07, NFR-09.

- **Given** the release candidate is deployed on the planned free subdomain.
- **When** I open it and direct detail URLs, run the browser matrix and check three cold mobile performance runs.
- **Then** portfolio flows work without login in the target browsers, HTTPS has no mixed content, the artifact contains no secrets and median LCP meets the target.
- **Verification method** — Hosted smoke test, browser matrix, network and secret audit, and Lighthouse report.

## AC-11

Story US-11. Requirements NFR-08.

- **Given** content locations and update instructions are documented.
- **When** I change a sample project title in each locale on a disposable copy.
- **Then** the matching listing and detail page reflect the change without layout edits.
- **Verification method** — Maintenance walkthrough on a disposable copy.
