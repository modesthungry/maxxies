# Leonida tracker

Published at https://maksimlubnin.ru/gta6-trophies/. The legacy trophy IDs and
`leonida-trophies-v1` object remain unchanged. Discovery IDs start with `find-`;
JSON export/import includes both kinds. External maps have independent saves.

Catalog entries are manually curated from published walkthroughs, not tested in
game. Spoilers are excluded by default in Discoveries; legacy trophies retain
their original descriptions. The guide links lead to source maps and photos
rather than copying copyrighted screenshots. Unverified older video IDs aren't
rendered. Add a stable ID, Russian description, location, source and spoiler flag
to catalog.js. Never rename old IDs.

## Update queue
The Actions workflow reads the publisher-provided PowerPyx RSS feed once daily
or manually. It only retains title, source link and dates, filters GTA VI posts,
deduplicates canonical URLs and uploads a private-to-workflow-review artifact
(subject to repository visibility). It restores the last successful artifact.
No workflow can write to the published site. Download the JSON, check the article
and preferably an independent source, translate, then manually add vetted cards.
If the artifact expires, the committed snapshot is the fallback.

Translation is manual in this version. No paid API key required. For automated
draft translation use a separate workflow with a configured GitHub Actions
secret (e.g. OPENAI_API_KEY), never expose it in HTML or JSON. Treat translated
titles as unverified drafts and preserve the original; do not auto-publish.

Run locally: `python3 gta6-trophies/tools/collect.py` from repository root.
