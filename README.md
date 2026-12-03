# Manga Bubble Portfolio

An interactive manga-inspired personal portfolio for KBTU Software Engineering TSIS #01, Vibe-Coded Personal Website. The planned experience uses bubble navigation with Kazakh, Russian and English content.

Step 04 provides the local functional prototype v0.1.0. It uses static links and draft English content. Teacher review and publication approval are pending.

## Run the prototype

Use Node.js 22 or later and Python 3. No package installation is needed. From the repository root in PowerShell:

```powershell
npm.cmd run build
python -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Open [the local preview](http://127.0.0.1:4173/en/). Rebuild after editing content or styles. The build writes static HTML and CSS to `dist/`. The prototype contains development placeholders and is intended for local review.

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
