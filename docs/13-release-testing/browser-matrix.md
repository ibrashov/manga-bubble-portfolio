# Browser and device matrix

| Browser or device | Version and setup | Actual coverage and result |
| --- | --- | --- |
| Microsoft Edge | 158.0.4370.61 · Windows, isolated headless profile | 18 browser tests passed within the 32-test verification run. All five legacy suites, three-language layout and physics, virtual 144 Hz Forward, keyboard, reduced motion, storage, Touch Events and axe-core |
| Google Chrome | 158.0.8127.108 · Windows, isolated headless profile | 11 browser tests passed. Localized real links and history, physics and drag in all three locales, preview expansion/dismissal, keyboard, script-free links, Touch Events, axe-core and 12 route states at actual 200% browser zoom |
| Firefox | Executable unavailable in the standard monitored local locations | NOT RUN |
| Safari | No Safari installation was available to this Windows audit | NOT RUN |
| Android Chrome and iOS Safari | Mobile layout and input emulated in Edge and Chrome | NOT RUN on physical devices |
| Physical 144 Hz monitor, laptop touchpad and screen reader | Historical owner and test fixtures are recorded elsewhere | NOT RUN as physical/device/AT checks in this audit |

Both Chromium browsers covered the 13-size Home matrix in EN, RU and KK and every internal page at eight sizes. Ordinary-rate browser automation verifies real page lifecycle and Pointer Events inside the tested browser. The synthetic high-refresh test controls callback timing. [Run logs and screenshots](evidence/)
