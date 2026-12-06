# Step 11 · Translation coverage

English, Russian and Kazakh cover the complete render path. The interface dictionary contains the masthead, navigation, skip link, language selector, bubble labels, preview controls, motion controls, breadcrumbs, project navigation, pending states and footer link. The localized content files contain section headings, descriptions, preview rows, catalogue entries, case-study headings and field values, contact availability and privacy. Page descriptions also supply localized metadata.

AI Clip Finder and the site name retain their established names. OCR, CNN, MLP, RNN and LSTM remain technical abbreviations and appear within localized copy. Project slugs and content IDs are stable. Null personal and project fields remain null across all three languages, and their public pending labels are localized.

Run `node --test --test-isolation=none tests/localization.test.mjs` with the production preview running. This validates expected keys and localized values, catches exact English fallback outside the documented invariant names, checks UTF-8 decoding, page attributes and accessibility strings, and crawls metadata, routes and links. Browser checks cover Russian and Kazakh text, wrapping and access with the keyboard and with scripts disabled. Final language and content approval remain with the owner.
