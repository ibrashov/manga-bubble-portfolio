# Sitemap

The homepage is a central About Me profile with seven surrounding category bubbles. Privacy is reachable from conventional navigation and Contact. Every page has a language selector and Home link. The local review build emits six candidate project pages per locale. Public release requires owner approval of each candidate and its details.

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

The root URL opens English. The locale token is en, ru or kk. The shared route manifest keeps stable project slugs across locales. Both the homepage Projects preview and the catalogue link to each detail. Detail pages link back to Projects and Home and forward or back through the list as applicable. The [route inventory](../11-localization/route-inventory.md) records all 49 emitted documents.

[Editable sitemap](diagrams/sitemap.mmd) · [Routing and navigation](navigation-design.md)
