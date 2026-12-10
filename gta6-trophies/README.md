# Leonida — трофеи и открытия

[Live tracker](https://maksimlubnin.ru/gta6-trophies/). The legacy trophy IDs and
`leonida-trophies-v1` object remain unchanged. Discovery IDs start with `find-`,
news IDs with `news-`. JSON export/import includes both. External map saves
are independent. Each card has its own checkbox, location and inline hint.
Spoiler hints stay hidden until individually or globally revealed; entries
are included in category counts regardless. Selected videos use verified
YouTube embeds loaded only on a tap.

## Catalog review
`catalog.js` retains historical stable IDs; `expanded.js` contains new,
manually curated entries. These are facts and original Russian summaries
from published guides and map contributors, not verified in-game. Each new
entry is an eight-element array: stable ID, Russian title, original name,
category, location, short original Russian guidance, HTTPS source URL, spoiler
flag. Never rename IDs. Avoid copying third-party authored text or imagery.
Mark uncertain details as such; source-reported claims are not official.

## Automatic news and verified updates
The GitHub Actions workflow checks publisher-provided **PowerPyx, PC Gamer,
GamesRadar RSS** once a day, subject to robots rules. Failed feeds are skipped
unless all fail. It saves only relevant article headline, link and dates;
deduplicates by canonical URL; never parses article bodies, maps or video.
New items go to the JSON in the dedicated `gta6-updates` branch and are loaded
by the **Новое** tab directly from GitHub. They remain explicitly unverified.
The workflow can only intentionally commit the proposal file, never catalog
or site HTML; the site falls back to the committed local JSON snapshot when
offline. Artifacts are also available in Actions.

Optional draft translation: set a repository Actions secret named
`DEEPL_API_KEY` (DeepL API Free or Pro). Per run at most 25 untranslated
headlines are sent; on absence/failure, original headlines remain visible.
Never publish machine-translated claims as verified instructions.

Adding verified entries: cross-check recent materials against independent
sources, write short original guidance, preserve stable IDs and progress,
test and push only tracker changes. No unverified proposal is automatically
promoted into the catalog.

Local collector: `python3 gta6-trophies/tools/collect.py`.

## Autonomous no-key mode
Every scheduled run also builds `auto-catalog.json` on the data branch.
The page loads it independently of Pages redeployment. A dedicated PowerPyx
collectible-set guide is enough to create a set card without guessing its
location or instructions. A secret requires matching specific subject
headlines from PowerPyx and a second approved publisher; speculative wording
is rejected. Both links are provided; these are source-backed titles, not
in-game verified walkthroughs. Other reports remain in News.
Russian headlines use deterministic mappings, then optional Gemini API
(`GEMINI_API_KEY`, model gemini-3.5-flash-lite), then Argos Translate en→ru
on the runner if available. None of these translations is official localization.
Model names remain original. Trophy names have been matched to the public
PSN Russian trophy list (Exophase); place names use the Russian BattlePass
glossary. Full official localization for every unique object is unavailable.
