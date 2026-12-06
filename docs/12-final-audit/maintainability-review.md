# Maintainability review

- The stable route manifest, shared templates and paired content/interface dictionaries generate all static documents. The local audit checks exact path case, project neighbors, breadcrumbs and shared module/style references.
- Node runs the build. Browser modules run only on the homepages from the local asset directory. There are zero npm runtime dependencies. The README covers local build and verification.
- The build uses an additive destination. The exact release inventory now rejects extra files and symlinks. Use an isolated clean build before staging public files.
- Keep original art, archived experiments, recordings and design history in the repository. Only the two WebP derivatives from the reviewed inventory are copied.
- The corrected high-refresh fixture drives synthetic callbacks on the timeline used by pointer input. Existing physics, displacement and lifecycle criteria remain. See the [defect register](../13-release-testing/defect-register.md).
- The [test results](../13-release-testing/test-results.md) record the clean-build and AC-11 maintenance walkthrough.

## Git checkpoint investigation

Local `main`, its tracking ref, reflogs and a read-only GitHub commit lookup identify `82543423f56554e9001bbda080f4d4ecfa53ae50`, with a commit message combining Steps 09A, 09B and 09C. The last available local physics tag is `v0.5.1-physics-stable` at `bab8bc4`. Local refs and reflogs have no `v0.6.0-premium-homepage`. A read-only GitHub connector lookup of that name returned no resolvable commit. Direct `git ls-remote` was blocked by the shell network environment. [Remote Step 09 commit](https://github.com/ibrashov/manga-bubble-portfolio/commit/82543423f56554e9001bbda080f4d4ecfa53ae50)

The Steps 10–11 handoff records 10/10 homepage acceptance without a commit identifier. Earlier Step 09 records include owner approval, a later rejection and a rollback request. `8254342` is the observed pre-change artifact and comparison point. The exact association with the later acceptance is unconfirmed. The historical tag remains pending an unambiguous owner-backed revision.
