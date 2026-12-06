# Steps 12–13 — Final Quality Audit, Security, Accessibility and Release Testing

## 1. Project context

Project: Manga Bubble Portfolio

Workspace:
C:\dev\manga-bubble-portfolio

Branch: main

Development agent: Codex

Official assignment:
C:/Users/Ануар/Downloads/Lesson #14 - Software Engineering - TSIS #01.pdf

Submission deadline:
December 6, 2026, 23:59:59, Kazakhstan local time.

Steps 00–09 have been implemented, and the owner previously accepted the homepage design and interactive behavior.

Steps 10–11 have now implemented internal pages and complete trilingual navigation.

Reported current build:

- 48 localized HTML pages plus the root entry.
- Six individual project pages per language.
- English, Russian and Kazakh.
- 360 internal-page layout checks.
- 39 homepage layout checks.
- 12/12 simulation tests passed.
- Route and translation tests passed.
- Six localized Edge tests passed.
- Seven of eight legacy browser tests passed.
- Production build size: 1,169,252 bytes.

The owner is currently reviewing the new pages and preparing approved personal content.

Technical completion must not be confused with final content approval.

## 2. Main objective

Perform the final technical quality audit and release-readiness testing.

Prioritize:

- University assignment compliance.
- Reliable functionality.
- Security.
- Accessibility.
- Maintainability.
- Localization completeness.
- Deployment readiness.
- Authentic AI development evidence.

Do not perform another major visual redesign.

## 3. Inspect the official assignment

Read the actual assignment PDF and identify every mandatory deliverable and grading requirement.

Review:

- AGENTS.md
- README.md
- Functional requirements
- Non-functional requirements
- User stories
- Acceptance criteria
- Product backlog
- Content inventory
- Privacy and ethical requirements
- Architecture documentation
- Editable diagrams
- Previous verification reports
- Development log
- AI evidence index

Create a release-readiness matrix with:

- Assignment requirement.
- Implementation reference.
- Verification evidence.
- Current status.
- Remaining action.
- Blocking or non-blocking classification.

Use actual evidence.

Do not fabricate teacher feedback, checkpoint approvals, user-testing evidence or completed requirements.

## 4. Git integrity and missing checkpoint

The expected tag v0.6.0-premium-homepage was absent locally during Steps 10–11.

Commit 8254342 was used as the comparison baseline.

Investigate the actual Git history.

Determine whether:

- The Step 09 finalization commit exists.
- The expected tag was never created.
- The tag exists elsewhere.
- The baseline used in Steps 10–11 is the correct owner-accepted version.

Only create the missing historical tag if the correct commit can be identified unambiguously.

Do not invent a historical checkpoint.

Do not rewrite history, reset the working tree or overwrite existing changes.

Document the verified relationship between the accepted homepage and current implementation.

## 5. Resolve the remaining browser test failure

The latest report states that the synthetic 144 Hz drag after browser Forward fails.

The same failure was observed on the pre-change baseline.

Investigate the failure carefully.

Inspect:

- Actual pointer event sequence.
- Animation scheduling.
- Browser Forward restoration.
- Page lifecycle.
- Pointer capture.
- Fixed-timestep simulation.
- High-refresh interaction behavior.
- Test timing assumptions.
- Rendering measurements.

Determine whether the failure represents:

- A real interaction defect.
- A browser-specific limitation.
- An unreliable synthetic test.
- An incorrect timing assumption.

Fix the confirmed underlying problem.

Do not weaken assertions merely to obtain a passing result.

If the test itself is defective, demonstrate why and replace it with a more reliable test of the same acceptance criterion.

Preserve every previously accepted physics feature.

Physical 144 Hz hardware verification must remain explicitly unverified unless actual suitable hardware is used.

## 6. Protect the homepage

Preserve:

- Approved premium manga design.
- Eight autonomous floating bubbles.
- Mouse and touchpad dragging.
- Movable Profile.
- Physical collisions.
- Inertia.
- Anchor attraction.
- In-place expansion.
- Smooth collapse.
- No ghost bubbles.
- Outside-click dismissal.
- Direct switching.
- Automatic movement after homepage entry.
- Automatic movement after navigation.
- Reduced-motion behavior.
- Keyboard accessibility.

Verify these features in English, Russian and Kazakh.

Do not alter working physics unnecessarily.

## 7. Complete route audit

Verify all generated HTML routes.

Expected:

- 16 pages per language.
- 48 localized pages.
- One root entry page.

Confirm the actual route inventory from the build manifest.

Check:

- Every internal link.
- Every homepage preview link.
- All six project detail routes.
- Previous and next project navigation.
- Back to Home.
- Breadcrumbs.
- Privacy links.
- Language switching on every equivalent page.
- Direct access and reload.
- Local 404 behavior.
- Static asset paths.
- Filename case sensitivity.
- Compatibility with ordinary static hosting.

Check for broken links, unintended redirects and missing files.

Do not invent external URLs.

## 8. Complete localization audit

Verify English, Russian and Kazakh.

Review:

- User-facing text.
- Navigation.
- Homepage bubbles.
- Preview content.
- Internal pages.
- Project pages.
- Buttons.
- Footer.
- Privacy.
- Contact information.
- Accessibility labels.
- Motion controls.
- Metadata.
- HTML lang attributes.
- UTF-8 encoding.
- hreflang links.

Identify missing translations, awkward wording and unintended fallback text.

Preserve proper project names and technical terminology.

Verify correct rendering of Kazakh-specific characters.

Do not introduce unsupported personal information during translation.

## 9. Accessibility audit

Review the actual rendered implementation.

Check:

- Semantic HTML.
- Heading hierarchy.
- Landmark regions.
- Keyboard navigation.
- Focus visibility.
- Focus restoration.
- Escape behavior.
- Navigation menu.
- Language selector.
- Accessible names.
- Contrast.
- Text size.
- Zoom behavior.
- Alternative text.
- Decorative elements.
- Reduced motion.
- Motion pause and resume.
- Native mobile scrolling.
- JavaScript-disabled navigation.

Use automated accessibility tools if available and supplement them with actual browser checks.

Do not claim complete WCAG compliance based solely on automated scans.

Record the actual checks and findings.

Fix confirmed high-impact accessibility defects.

## 10. Security and privacy audit

Inspect both the source tree and generated production output.

Check for:

- Exposed credentials.
- API keys.
- Tokens.
- Private email addresses.
- Student identifiers.
- Private local filesystem paths in public output.
- Personal documents.
- Unapproved personal information.
- Unsafe external links.
- Unsafe HTML insertion.
- DOM-based injection risks.
- Unnecessary third-party scripts.
- Unnecessary external requests.
- Unapproved asset publication.
- Misleading contact forms.
- Fake authentication.

Review whether diagnostics expose anything unnecessary in production.

Keep useful development diagnostics only when safe.

Review actual browser storage usage and ensure the Privacy page accurately describes it.

Do not claim hosted HTTPS verification before deployment.

## 11. Maintainability audit

Review:

- Static build architecture.
- Shared page templates.
- Route manifest.
- Localization dictionaries.
- Shared content records.
- Physics controller separation.
- CSS organization.
- Duplicate code.
- Dead code.
- Unused assets.
- Unnecessary dependencies.
- Error handling.
- Development instructions.

Make targeted corrections only.

Avoid large refactoring close to the submission deadline.

Preserve zero unnecessary runtime dependencies.

Confirm that a new developer can build the project using the README instructions.

## 12. Final visual audit

Use Hallmark if actually available.

Otherwise use Impeccable and manual visual inspection.

Inspect:

- Homepage composition.
- Internal page consistency.
- Navigation.
- Typography.
- Expanded previews.
- Projects catalogue.
- Project case studies.
- Russian and Kazakh text wrapping.
- Mobile pages.
- Footer.
- Contact and Privacy.

Correct confirmed defects only.

The owner has already accepted the homepage design.

Do not start another visual experiment.

Document which design and review tools were actually available and used.

## 13. Performance testing

Measure:

- Total production build size.
- Shared asset sizes.
- JavaScript size.
- CSS size.
- Image size.
- Network requests.
- Browser console errors.
- Failed requests.
- Homepage animation intervals.
- Expansion and collapse performance.

If Lighthouse is available, run actual local audits and preserve the reports.

Clearly distinguish local results from hosted results.

Do not fabricate Lighthouse scores or claim a universal FPS value.

Compare against appropriate verified baselines.

## 14. Cross-browser verification

Test available browsers.

Prioritize:

- Microsoft Edge.
- Google Chrome or Chromium.
- Firefox.

Test Safari only if actually available.

Record exact browsers and versions where possible.

Verify:

- Navigation.
- Localization.
- Responsive layouts.
- Homepage physics.
- Dragging.
- Expansion and collapse.
- Accessibility controls.

Do not claim physical mobile-device verification if only viewport emulation was used.

## 15. Responsive testing

Repeat the existing homepage viewport matrix.

Verify representative internal pages across desktop, tablet and mobile.

Check:

- 1920 × 1080.
- 1440 × 900.
- 1366 × 768.
- 1280 × 720.
- 1258 × 630.
- 1024 × 600.
- 992 × 768.
- 980 × 850.
- 960 × 800.
- 900 × 700.
- 768 × 1024.
- 375 × 812.
- 320 × 640.

Preserve supported desktop physics and stable mobile scrolling.

Test all three languages.

## 16. Acceptance criteria traceability

Map every existing acceptance criterion to an actual test.

Prepare a final test matrix containing:

- Test ID.
- Requirement ID.
- Acceptance criterion ID.
- Test objective.
- Preconditions.
- Test steps.
- Expected result.
- Actual result.
- PASS, FAIL or NOT RUN.
- Evidence reference.

Follow the official assignment's minimum test requirements and categories.

Include functional, localization, responsive, accessibility, security, browser, navigation and error-handling tests.

Hosted test cases must remain pending until publication.

## 17. Independent manual user testing

Prepare a concise manual user-testing protocol suitable for another person who has not developed the website.

Include:

- Understanding the homepage.
- Navigating to a project.
- Switching languages.
- Returning to Home.
- Opening and closing bubbles.
- Finding Education.
- Finding Contact and Privacy.
- Mobile navigation.

Provide a blank results form.

Do not invent the participant, feedback or results.

The owner must collect genuine independent user feedback.

Preserve actual issues discovered and subsequent corrections.

## 18. Agentic review evidence

Review the website against the official assignment's agentic-review requirements.

Perform a structured review covering:

- Requirements compliance.
- Security and privacy.
- Accessibility.
- Maintainability.

Produce a prioritized set of specific recommendations with evidence.

For each recommendation, include:

- Finding.
- Proposed correction.
- Technical reasoning.
- Supporting evidence.
- Risks and trade-offs.
- Verification method.

Leave an explicit owner decision field.

Prepare sufficient meaningful findings to support the assignment's required accepted, corrected and rejected AI suggestions.

Do not fabricate owner decisions.

Use genuine historical owner feedback where it directly supports a decision.

Distinguish the agent's recommendation from the owner's actual decision.

## 19. Content readiness

The owner is preparing approved personal and project information separately.

Do not fabricate missing content.

Inspect the content checklist and identify:

- Confirmed content.
- Missing mandatory content.
- Optional content.
- Unapproved public information.
- Pending project publication approvals.
- Translation updates required after owner confirmation.

Ensure missing mandatory information remains classified as a release blocker.

Do not publish invented school names, academic results, biography, achievements, contacts or project metrics.

## 20. AI evidence audit

Review existing AI evidence across all development stages.

Check for:

- Exact prompts.
- Available full responses.
- Actual dates.
- Actual tool and model information where known.
- Task context.
- Output used.
- Problems encountered.
- Corrections.
- Verification evidence.
- Student evaluation.

Identify missing original transcripts honestly.

Do not reconstruct missing transcripts and present them as verbatim conversations.

Preserve historical defects and unsuccessful experiments.

## 21. Prepare InfinityFree deployment

Review static-hosting compatibility.

Prepare a clean deployment procedure for the generated dist directory.

Verify:

- Root entry page.
- Localized directory structure.
- Static assets.
- Relative or root-based paths.
- Direct route access.
- JavaScript module paths.
- MIME compatibility considerations.
- No required Node.js server.
- No required database.
- No unnecessary backend.
- No private development files in deployment output.

Prepare a deployment file inventory.

Prepare backup and rollback instructions.

Do not upload or create hosting accounts during this stage.

Do not mark the website as publicly deployed.

## 22. Final automated verification

Run:

- npm.cmd run build
- Syntax checks.
- All deterministic simulation tests.
- All route tests.
- All translation tests.
- All localized browser tests.
- All legacy browser regression suites.
- New targeted regression tests where required.
- git diff --check.

Report actual counts.

Do not suppress failing tests.

For every failure, provide its status, cause, correction or documented limitation.

## 23. Documentation

Create:

docs/12-final-audit/assignment-compliance-matrix.md

docs/12-final-audit/security-review.md

docs/12-final-audit/accessibility-review.md

docs/12-final-audit/maintainability-review.md

docs/12-final-audit/agentic-review.md

docs/12-final-audit/owner-review-decisions.md

docs/13-release-testing/test-plan.md

docs/13-release-testing/acceptance-traceability.md

docs/13-release-testing/test-results.md

docs/13-release-testing/defect-register.md

docs/13-release-testing/independent-user-test-template.md

docs/13-release-testing/performance-report.md

docs/13-release-testing/browser-matrix.md

docs/13-release-testing/release-readiness.md

docs/14-deployment/deployment-guide.md

docs/14-deployment/deployment-file-inventory.md

docs/ai-evidence/12-13-final-audit-prompt.md

docs/ai-evidence/12-13-final-audit-response.md

Update README, development log and AI evidence index.

Preserve actual screenshots and test reports.

## 24. Priorities and deadline

The submission deadline is today.

Prioritize release blockers over low-impact improvements.

The website must still be:

- Populated with owner-approved mandatory content.
- Published on the required free HTTPS hosting.
- Tested after deployment.
- Accompanied by the required university submission documents.

Do not spend excessive time on cosmetic changes or optional refactoring.

## 25. Restrictions

- Do not redesign the homepage.
- Do not remove accepted functionality.
- Do not fabricate personal information.
- Do not fabricate testing evidence.
- Do not fabricate teacher feedback.
- Do not fabricate AI transcripts.
- Do not claim hosting verification before deployment.
- Do not create paid subscriptions.
- Do not expose credentials.
- Do not rewrite Git history.
- Do not deploy.
- Do not push.
- Do not commit automatically.

## 26. Final response

Report:

1. Assignment compliance status.
2. Confirmed release blockers.
3. Root cause and status of the 144 Hz regression test.
4. Git checkpoint investigation.
5. Security findings and corrections.
6. Accessibility findings and corrections.
7. Localization audit results.
8. Actual test results.
9. Browser coverage.
10. Performance measurements.
11. Agentic review recommendations requiring owner decisions.
12. Missing mandatory content.
13. Independent user-testing protocol.
14. Deployment readiness.
15. Remaining limitations.
16. Proposed Git commit message.
17. Verified local preview URL.

Stop after the technical audit and release-readiness review.

Do not claim final release readiness until mandatory content, genuine user testing and required deployment verification are complete.