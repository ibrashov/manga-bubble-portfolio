# Sitemap

The homepage is a central About Me profile with seven surrounding category bubbles. Privacy is reachable from conventional navigation and Contact. Every page has a language selector and Home link. Project details are emitted only for approved public entries.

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

The root URL provides the locale entry. The locale token is en, ru or kk. Published links use an approved route manifest and keep stable project slugs across locales. Projects links to each detail and each detail links back to Projects and Home. The global navigation links to the eight sections and Privacy.

[Editable sitemap](diagrams/sitemap.mmd) · [Routing and navigation](navigation-design.md)
