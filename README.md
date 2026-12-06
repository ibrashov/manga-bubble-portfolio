# Manga Bubble Portfolio

An interactive manga-inspired personal portfolio for KBTU Software Engineering TSIS #01, Vibe-Coded Personal Website. Bubble navigation, confirmed personal content of Ibrashov Anuar, responsive desktop/mobile spatial bubble physics, cinematic manga page transitions, five interactive project workflows, and five approved case studies are available in English, Russian and Kazakh.

- **Public HTTPS deployment (`v1.0.3`):** `https://anuar-portfolio.infinityfreeapp.com/` ([EN](https://anuar-portfolio.infinityfreeapp.com/en/) · [RU](https://anuar-portfolio.infinityfreeapp.com/ru/) · [KK](https://anuar-portfolio.infinityfreeapp.com/kk/))
- **Hosted evidence & Step 15 handover:** [Deployment summary](docs/14-deployment/deployment-summary.md) · [Hosted test results](docs/14-deployment/hosted-test-results.md) · [Step 15 handover](docs/15-final-submission/final-release-handover.md)

Release **`v1.0.3`** builds **46 HTML documents, 11 shared `/assets/` files, and 3 Sakura Bubble favicon assets (60 total files, `1,395,237` bytes)**. The global header omits the redundant Home menu item and keeps the `Manga Bubble Portfolio` wordmark as the localized homepage link.

## Run the local preview

Use Node.js 22 or later and Python 3. No package installation is needed. From the repository root in PowerShell:

```powershell
npm.cmd run build
python scripts/preview.py
```

Open [English](http://127.0.0.1:4216/en/), [Russian](http://127.0.0.1:4216/ru/) or [Kazakh](http://127.0.0.1:4216/kk/). The preview serves the production `dist/` directory with `Cache-Control: no-store`. Rebuild after editing content or styles. The language selector retains the current section or project.

With the preview running, run `node --test --test-isolation=none tests/localization.test.mjs tests/bubble-simulation.test.mjs` for route, translation and simulation checks. The browser suites use local Edge. Set `EDGE_PATH` or `TEST_BASE_URL` when needed. See the [Steps 10–11 verification](docs/11-localization/verification.md) for the browser command and evidence.

- [Internal-page implementation](docs/10-internal-pages/implementation-summary.md) and [owner content checklist](docs/10-internal-pages/owner-content-checklist.md)
- [Localization architecture](docs/11-localization/localization-architecture.md) and [route inventory](docs/11-localization/route-inventory.md)
- [Assignment compliance](docs/12-final-audit/assignment-compliance-matrix.md), [technical test results](docs/13-release-testing/test-results.md), and [public release blockers](docs/13-release-testing/release-readiness.md)
- [Independent test form](docs/13-release-testing/independent-user-test-template.md) and [InfinityFree deployment guide](docs/14-deployment/deployment-guide.md)

- [Prototype implementation](docs/04-prototype/implementation-summary.md), [requirements status](docs/04-prototype/requirements-status.md), and [verification](docs/04-prototype/baseline-verification.md)

- [Project scope](docs/01-requirements/project-scope.md)
- [Functional requirements](docs/01-requirements/functional-requirements.md) and [quality targets](docs/01-requirements/non-functional-requirements.md)
- [User stories](docs/01-requirements/user-stories.md) and [acceptance criteria](docs/01-requirements/acceptance-criteria.md)
- [Backlog](docs/01-requirements/product-backlog.md) and [iteration plan](docs/01-requirements/iteration-plan.md)
- [Teacher checkpoints](docs/01-requirements/checkpoints.md) and [risk register](docs/01-requirements/risk-register.md)
- [Content architecture](docs/02-content/content-architecture.md), [content inventory](docs/02-content/content-inventory.md), and [owner questionnaire](docs/02-content/owner-questionnaire.md)
- [Project inventory](docs/02-content/project-inventory.md) and [asset inventory](docs/02-content/asset-inventory.md)
- [Privacy classification](docs/02-content/privacy-classification.md), [ethical risks](docs/02-content/ethical-risk-assessment.md), [privacy statement](docs/02-content/privacy-statement.md), and [contact strategy](docs/02-content/contact-strategy.md)
- [AI evidence](docs/ai-evidence/README.md) and [development log](docs/development-log.md)
- [Sitemap](docs/03-design/sitemap.md), [wireframes](docs/03-design/wireframes/README.md), [architecture](docs/03-design/architecture.md), and [requirements mapping](docs/03-design/requirements-design-mapping.md)
