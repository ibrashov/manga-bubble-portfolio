# Product backlog

Must items are necessary for the planned release. Should items are intended for delivery if feasible. Could items are optional. Authentication and a backend are Won’t Have for this release. Iteration 1 checks only the prototype portions of linked criteria. Complete release checks once their dependencies are delivered.

| ID | Description | Requirements | MoSCoW | Dependencies | Iteration | Acceptance criteria | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PB-01 | Publish a local prototype shell with an introduction and simple section links | FR-01 FR-02 | Must | None | 1 | AC-01 | Planned |
| PB-02 | Add basic listings and text sections for approved content or labeled prototype placeholders | FR-03 FR-04 FR-05 FR-06 FR-07 FR-08 | Must | PB-01 | 1 | AC-02 AC-03 AC-04 AC-05 | Planned |
| PB-03 | Create a privacy statement draft and review the content inventory for publication | FR-09 NFR-05 | Must | PB-02 | 1 | AC-05 | Planned |
| PB-04 | Build the manga-inspired layout and accessible bubble previews and dismissal | FR-10 FR-11 NFR-03 | Must | PB-01 PB-02, Design Approval | 2 | AC-06 AC-07 AC-08 | Planned |
| PB-05 | Create direct section and project pages and connect preview links | FR-02 FR-04 FR-12 NFR-02 | Must | PB-02 PB-04 | 2 | AC-01 AC-03 AC-06 | Planned |
| PB-06 | Integrate Kazakh, Russian and English and document shared content sources | FR-13 NFR-08 | Must | PB-03 PB-05, approved translations | 2 | AC-08 AC-09 AC-11 | Planned |
| PB-07 | Refine drift, pointer response and animation bounds | FR-14 | Should | PB-04 | 3 | AC-06 | Planned |
| PB-08 | Validate the mobile layout, keyboard support, contrast and reduced motion | FR-10 FR-11 NFR-01 NFR-02 NFR-03 NFR-04 | Must | PB-04 PB-05 PB-06, PB-07 if delivered | 3 | AC-06 AC-07 AC-08 | Planned |
| PB-09 | Refactor and verify release content, browser support, and performance | FR-03 FR-04 FR-05 FR-06 FR-07 FR-08 FR-09 FR-13 NFR-05 NFR-07 NFR-08 NFR-09 | Must | PB-05 PB-06 PB-08 | 3 | AC-02 AC-03 AC-04 AC-05 AC-09 AC-10 AC-11 | Planned |
| PB-10 | Deploy the release candidate and verify HTTPS and public routes | FR-15 NFR-06 NFR-07 NFR-09 | Must | PB-09, Quality Review, hosting access | 3 | AC-10 | Planned |
| PB-11 | Compare optional AI-assisted design variants on a frozen prototype | FR-10 FR-14 NFR-03 NFR-07 | Could | PB-01 PB-02, approved experiment | 2 | AC-06 AC-08 AC-10 | Proposed |
