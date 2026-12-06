# Proposed frontend architecture

The design uses static multi-page documents with progressive enhancement on Home. Start with semantic page templates, plain CSS, a shared JSON content model and minimal TypeScript for interaction. Consider Vite as local build tooling when implementation is authorized. Generate static pages at build time from the route manifest and shared content. The build and preview environment can use Node.js locally. The deployment contains only generated documents, styles, scripts and approved assets.

| Candidate | Proposed use |
| --- | --- |
| React | Defer. Reassess if repeated, stateful views justify hydration or a component runtime. |
| TypeScript | Use for interaction, route and content contracts when implementation begins. |
| Vite | Candidate bundler for static entries. Verify build-time page generation and output paths. |
| Plain CSS / Tailwind CSS | Start with plain CSS and shared tokens. Tailwind is deferred to avoid a styling dependency. |
| Motion for React | Defer. Basic CSS transitions and a thin animation layer are enough for the prototype. |
| D3-force / Matter.js | Defer to the physics decision. D3-force is the candidate for a later bounded experiment. |
| JSON dictionaries | Use shared key sets, locale-specific values and build-time validation. |
| LocalStorage | Optional locale preference only, with guarded access and an in-memory fallback for the current document. |
| Vitest | Candidate for transition, manifest and dictionary checks when automated tests are authorized. |
| Playwright | Candidate for browser journeys and responsive and keyboard checks once runnable pages exist. |

The [logical diagram](diagrams/component-architecture.mmd) shows design modules rather than classes. App assembles the page at build time. AppLayout supplies Navigation and LanguageSelector. StaticRouteResolver maps locale and stable page ID to a static URL. SectionPage and ProjectDetailPage consume ContentProvider. TranslationProvider resolves locale text and StorageAdapter handles the optional preference. BubbleHub coordinates ProfileBubble, CategoryBubble and ExpandedBubble. BubbleInteractionController owns selection, focus restoration and transition state. AnimationLayer handles presentation timing. BubblePhysicsAdapter proposes coordinates only, and MotionPreferences exposes system preference and layout capability.

Use one content schema and templates across locales. Publish only records and licensed assets cleared under Step 02. Missing mandatory release data blocks release verification. Serve no secrets or private inputs. Inventory reused code, libraries, fonts and artwork with versions, sources and licenses before adoption.

Build locally, inspect the output and upload only the static release bundle to the web root of the planned free InfinityFree subdomain. Verify account-specific paths, directory indexes, HTTPS, asset URLs and deep links against the hosted deployment. Design choices and tooling remain pending. [Directory proposal](proposed-repository-structure.md) · [Decision records](design-decisions.md)

## Steps 10–11 implementation

The production build uses dependency-free Node.js, semantic HTML, plain CSS, native navigation links and the existing four homepage ES modules. It renders every page against three locale datasets and shares a single asset directory. The current URL determines language. The runtime stores the existing motion pause preference in session storage for the current tab. The static output runs independently of Node. See the [localization architecture](../11-localization/localization-architecture.md).
