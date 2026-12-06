# Acceptance traceability

PASS is scoped to the stated precondition and expected result. NOT RUN identifies a separate owner, supported hardware or hosted condition. Requirement IDs remain stable.

| Test | Requirement and criterion | Preconditions and steps | Expected result | Actual result | Status and evidence |
| --- | --- | --- | --- | --- | --- |
| RT-01 | FR-02, NFR-02 / AC-01 | Open locale Home, follow the section and Home links | Correct localized section and one-step Home | Links, breadcrumb and return path verified | PASS · route and browser suites |
| RT-02 | FR-01 / AC-01 | Publish owner-approved introduction and identity, open Home | Approved intro and identity appear | Owner content pending | NOT RUN · owner checklist |
| RT-03 | FR-03 / AC-02 | Open Education in all locales and inspect structured fields | University, major, school and coursework are findable with honest availability | Field locations and pending states rendered | PASS · visual and route evidence |
| RT-04 | FR-05 / AC-02 | Supply approved skills and visit all locale Skills pages | Approved skills under the correct categories | No approved skill entries supplied | NOT RUN · content review |
| RT-05 | FR-04, FR-12, NFR-02 / AC-03 | Open Projects preview, follow a case link, refresh; traverse neighbors | Six correct routes, direct access and return | All expected links, neighbors and case reload passed | PASS · route and localized suites |
| RT-06 | FR-06, FR-07 / AC-04 | Supply approved achievements, activities and plans and verify all locales | Truthful published entries in separate sections | Pending states inspected. Actual publication content unavailable | NOT RUN · owner checklist |
| RT-07 | FR-08, FR-09, NFR-05 / AC-05 | Inspect local Contact/Privacy, storage, assets and rendered output | No unapproved contact, storage described, clean artifact | Pending contact and matching session preference. Pattern scan and asset metadata checked | PASS · local security review |
| RT-08 | FR-08, FR-09, NFR-05 / AC-05 | Publish approved destinations and verify actual host privacy | Public links resolve and observed host practices match | Host and approved links pending | NOT RUN · deployment guide |
| RT-09 | FR-10, FR-11, FR-12, FR-14 / AC-06 | Select, drag and dismiss previews with pointer and keyboard on spacious Home | Eight bodies, live expansion, correct link, Close and Escape behavior | Browser motion, in-place, restoration and collision tests verified | PASS · browser regression |
| RT-10 | FR-14 / AC-06 | Forward to Home with corrected 144 Hz synthetic cadence; drag once | Body responds during first gesture and travels more than 24 px | Probe ran with synchronized clocks and an active Profile gesture | PASS · high-refresh evidence |
| RT-11 | FR-10, NFR-01, NFR-02 / AC-07 | Check desktop/tablet/mobile matrix, open Projects at short and narrow heights | No horizontal overflow or inaccessible preview controls | 39 Home and 360 internal layout checks, reachable short-screen actions | PASS · localized suites |
| RT-12 | FR-10, FR-11, FR-13, NFR-03, NFR-04 / AC-08 | Use keyboard, real 200% zoom, reduced motion and accessibility tree | Named controls, visible focus, no overflow, immediate reduced-motion preview | Trigger/Close/Escape flow and all native Chrome zoom paths verified | PASS · browser audit |
| RT-13 | NFR-03 / AC-08 | Manually inspect all dynamic backgrounds with representative AT | Sufficient contrast and meaningful speech/focus in use | Core solid pairs checked. Some gradient checks and AT pairs remain | NOT RUN · accessibility review |
| RT-14 | FR-13 / AC-09 | Compare EN, RU and KK content trees and switch on Home, Privacy and project details | Equivalent route preserved, localized metadata and valid UTF-8 | All 48 localized documents audited and sample switches verified | PASS · local route/browser suites |
| RT-15 | FR-15, NFR-06, NFR-07, NFR-09 / AC-10 | Run local Chromium coverage and capture timings | Local pages open and load same-origin assets | Edge and Chrome, local requests and viewport behavior measured | PASS · local scope |
| RT-16 | FR-15, NFR-06, NFR-07, NFR-09 / AC-10 | Deploy on free HTTPS and retest mixed content, 404, assets, mobile and performance | Public host verified | Awaiting owner authorization and deployment | NOT RUN · deployment guide |
| RT-17 | NFR-08 / AC-11 | Clean build and substitute one project title per locale in a disposable copy | Shared preview, catalogue, detail and neighbors reflect data edit | 59 clean SHA-256 matches and 12 sample outputs | PASS · build evidence |
| RT-18 | FR-12, NFR-08 / AC-03, AC-11 | Request a nonexistent path, validate case and exact output inventory | Local 404 and no unlisted artifacts | Exact case and 59 files, rendered local 404 | PASS · route suite |
| RT-19 | FR-02, FR-13 / AC-01, AC-09 | Disable scripts and use compact menu and language selector | Same equivalent page with native links | Browser reached Kazakh case study through menu and language switch | PASS · localized suite |
| RT-20 | FR-02, FR-13, NFR-02 / AC-01, AC-07, AC-09 | Have an independent participant run protocol U01–U08 | Genuine observations and retest evidence | Session pending | NOT RUN · independent protocol |
| RT-21 | NFR-07 / AC-10 | Run three cold Lighthouse mobile audits using one configuration | Median LCP at or below 2.5 s | Desktop browser timings measured. Lighthouse could not complete in the audit environment | NOT RUN · performance report |

[Actual commands and counts](test-results.md) · [Evidence files](evidence/)
