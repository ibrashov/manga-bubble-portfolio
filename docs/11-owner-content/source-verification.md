# Source verification and visibility check

Verified on December 6, 2026 via authenticated GitHub CLI (`gh repo view`, `gh api users/ibrashov`), read-only inspection of local/cloned repository snapshots, and an unauthenticated HTTP check of the LinkedIn URL. Neither the five inspected repositories nor their GitHub visibility settings were modified.

## GitHub profile and repository visibility

| Target | Visibility (`isPrivate`) | Default branch | Access & inspection method | Portfolio handling |
| --- | --- | --- | --- | --- |
| `https://github.com/ibrashov` | Public profile | — | `gh api users/ibrashov` (`public_repos: 17`) | Published as approved GitHub contact link |
| `https://github.com/ibrashov/video-maker` (`PRJ-01`) | `PUBLIC` (`false`) | `main` | Read-only local repo `c:\dev\BCC Corporate Film 2026` (`origin` verified) | Published with public GitHub link; corporate footage, cast names, and internal scripts excluded |
| `[private repository address omitted]` (`PRJ-02`) | `PRIVATE` (`true`) | `main` | Read-only local repo `[local repository path omitted]` (`origin` verified) | Published using high-level non-sensitive summary and localized Private Repository status; no GitHub link, no private metrics, no raw data |
| `https://github.com/ibrashov/DeepLearning` (`PRJ-03`) | `PUBLIC` (`false`) | `main` | Read-only shallow clone in scratch (`gh repo clone`) | Published with public GitHub link; student ID in a notebook filename excluded |
| `https://github.com/ibrashov/Free-Ai` (`PRJ-04`) | `PUBLIC` (`false`) | `main` | Read-only shallow clone in scratch (`gh repo clone`) | Published with public GitHub link; no tokens or private config values exposed |
| `https://github.com/ibrashov/UneBil` (`PRJ-05`) | `PUBLIC` (`false`) | `main` | Read-only local repo `c:\dev\UneBil` (`origin` verified) | Published with public GitHub link; Render backend URL noted only as README-documented, iOS/store release not claimed |

## LinkedIn public access check

- Checked `https://www.linkedin.com/in/anuar-ibrashov-846427401/` without authentication (`curl.exe`).
- Result: LinkedIn returns an HTML JavaScript redirect to `/authwall` when accessed without a signed-in session.
- Action taken: Did not bypass authentication and did not infer or invent any LinkedIn profile details. Only the owner-approved LinkedIn URL is published on the Contact page.

## Sensitive items identified and excluded during verification

- Student ID present in one `DeepLearning` notebook filename (`hw5/`): omitted from all public HTML, JSON, and documentation outputs.
- Corporate cast references, internal Russian scripts, and raw visual assets inside `video-maker`: excluded from public site and screenshots; no BCC employment or sponsorship implied.
- Private repository details, model checkpoint internals, VOD lists, and unverified metrics inside `ai-clip-finder`: excluded; only the owner-approved high-level architecture and workflow are summarized.
- Environment example keys/local gateway tokens (`freecc`, `.env.example`): excluded from public text.
