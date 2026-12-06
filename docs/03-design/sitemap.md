# Sitemap

The homepage is a central Profile bubble (`Ibrashov Anuar`) with seven surrounding category bubbles. Privacy is reachable from global navigation, footer, and Contact. The global header contains the nine internal sections plus the `Manga Bubble Portfolio` wordmark link back to the localized homepage (the redundant `Home` menu item was removed in Step 11B), while breadcrumbs and `Back to Home` links remain on internal pages. Every page has a language selector preserving the equivalent route. The build emits five owner-approved project pages per locale (`46` HTML documents total).

| Route ID | Page | Path pattern |
| --- | --- | --- |
| home | Home | `/{locale}/` |
| about | About Me | `/{locale}/about/` |
| projects | Projects | `/{locale}/projects/` |
| project | Project detail | `/{locale}/projects/{slug}/` |
| skills | Skills | `/{locale}/skills/` |
| education | Education and Coursework | `/{locale}/education/` |
| achievements | Achievements | `/{locale}/achievements/` |
| activities | Hobbies and Extracurricular Activities | `/{locale}/activities/` |
| future | Future Plans | `/{locale}/future/` |
| contact | Contact | `/{locale}/contact/` |
| privacy | Privacy | `/{locale}/privacy/` |

The root URL opens English. The locale token is en, ru or kk. The shared route manifest keeps stable project slugs across locales. Both the homepage Projects preview and the catalogue link to each detail. Detail pages link back to Projects and Home and forward or back through the list as applicable. The [route inventory](../11-localization/route-inventory.md) records all 46 emitted HTML documents.

[Editable sitemap](diagrams/sitemap.mmd) · [Routing and navigation](navigation-design.md)
