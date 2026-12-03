# Proposed repository structure

The following is a design sketch for a future authorized implementation.

```text
src/
  templates/          App, AppLayout, SectionPage, ProjectDetailPage
  navigation/         route manifest, StaticRouteResolver, Navigation
  localization/       LanguageSelector, TranslationProvider, locale dictionaries
  content/            ContentProvider, approved localized records and schema
  bubbles/            BubbleHub, ProfileBubble, CategoryBubble, ExpandedBubble
  interaction/        BubbleInteractionController and MotionPreferences
  physics/            BubblePhysicsAdapter and optional force model
  animation/          AnimationLayer and transition profiles
  storage/            StorageAdapter
  styles/             CSS tokens, page styles and interchangeable themes
  assets/             cleared public media and fonts
scripts/              local static page generation and release checks
tests/
  unit/               state, content schema and locale/route parity
  browser/            links, focus, languages, viewports, reduced motion
dist/                 generated static release, excluded from source control
docs/                 assignment and design evidence
```

The browser loads presentation and public content only. Build scripts own page generation and release filtering. Themes never own route resolution, state transitions or physics. Keep drafts and private inputs outside the published build and Git.
