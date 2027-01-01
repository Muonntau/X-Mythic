# X-Mythic

A pixel Earth where mythic creatures manifest from what people are posting. Each **Nanogramic Entity** is a real figure from the folklore of its region, redrawn as a minute living diagram: a post-modern sprite with a sci-fi reading beside the myth. The map listens to regional trends on X. Storms call thunder beings. Games and sport call tricksters. Music calls the singers of water. When a trend has no theme, a stable hash still chooses a local creature, so a place is never empty.

It is a static site. The browser never sees an X API token. A scheduled Action fetches trends and commits `public/data/trends.json`; GitHub Pages publishes the build.

Play it at [https://muonntau.github.io/X-Mythic/](https://muonntau.github.io/X-Mythic/).

Vania Sazonov ([GitHub](https://github.com/Muonntau), [X](https://x.com/VaniaSazonov)) calls these beings Nanogramic Entities, part of the Nanograms Foundation universe.

## Run it

```bash
npm ci
npm run dev
```

`npm run build` typechecks, rasterizes the Earth grid, and writes `dist/`. Vite's `base` is `./`, so the same build works at a domain root and at the GitHub Pages project URL. Preview with `npm run preview`.

## The map

The land mask is Natural Earth 1:110m coastline, via the `world-atlas` TopoJSON, rasterized to a 720×360 equirectangular grid (`npm run rasterize`, also the prebuild). Oceans shimmer, clouds drift, city lights twinkle on the night side, and an aurora curtains the poles. The day/night terminator follows the real UTC clock. Scroll or pinch to zoom, drag to pan. Pixels stay nearest-neighbour sharp.

| Action | Input |
| --- | --- |
| Pan | Drag |
| Zoom | Wheel, pinch, + / − |
| Fit the world | Fit, or `0` |
| Open a lore card | Click an entity |
| Bestiary | Bestiary, or `B` |
| Replay the snapshot | Replay, or `R` |
| Sound | Sound, or `M` (off until you ask) |
| CRT scanlines | CRT, or `C` |
| Close panels | Esc |

Deep links: `#bestiary`, `#lore/kitsune`, `#place/japan`.

## How live trends work

The token stays on the server.

1. `scripts/fetch-trends.mjs` reads `X_BEARER_TOKEN` and calls `GET https://api.x.com/2/trends/by/woeid/{woeid}` with `max_trends=20` and `trend.fields=trend_name,tweet_count`. Regions are fetched one at a time, with a short delay. A failure on one WOEID is recorded and the rest continue. If the token is missing, the script prints a skip line and exits 0.
2. `.github/workflows/trends.yml` runs daily at 12:03 pm US Central and on `workflow_dispatch`. It commits `public/data/trends.json` only when the file changed. The job then calls the Pages workflow on the updated branch. Configure X_BEARER_TOKEN in Actions secrets before scheduling.
3. The page loads `./data/trends.json` and polls it every three minutes. **LIVE** means a fresh pull from the Action (`source` is `x-api-v2` and `generated_at` is under 24 hours old). **SNAPSHOT** means the shipped seed, or data older than that window.

`tweet_count` is `null` when X omits it. The API only returns a count at or above about 1,000 posts in 24 hours. The card shows an em dash for those trends, and they do not add to a region's volume.

### Add the token

In the repository settings, open **Secrets and variables → Actions** and create `X_BEARER_TOKEN` with an X API v2 bearer token that can read trends. Then set **Pages → Build and deployment → Source** to **GitHub Actions**. The first successful deploy of `main` publishes the site. Until the secret exists, the scheduled workflow stays green and the site keeps serving the committed snapshot.

The seed in `public/data/trends.json` is a real pull from 2026-11-28T06:44:58Z (25 places, 20 trends each). It is labelled `snapshot`, so the page says SNAPSHOT until a newer Action commit replaces it.

## Spawning

Each folklore region has a pool of local creatures and real anchor coordinates. A region reads the first available trend feed in its list (Japan reads Japan; Scotland reads the UK feed; China reads China when that WOEID is present, otherwise Worldwide). Volume is the sum of numeric `tweet_count` values, log-scaled. The words of a trend pick the creature:

| Theme | Examples | Beings |
| --- | --- | --- |
| Storms and weather | storm, flood, thunder | Thunderbird, Impundulu, Tengu, Bakunawa, Long |
| Sport and contest | Lakers, Chelsea, cup, race | Kitsune, Anansi, Saci, Minotaur, Tikbalang |
| Tech, AI, space | AI, robot, space | Qilin, Simurgh, Bennu, Garuda, Haetae, Golem |
| Music | concert, residency, song | Boto, Mami Wata, Siren, Firebird, Banshee |
| Politics and oracles | vote, senate, debate | Jinn, Sphinx, Simurgh, Shahmaran |
| Disasters | quake, wildfire, condolences | Guardians: Barong, Curupira, Taniwha, Domovoi |

Anything else uses a deterministic hash of the trend name inside that region's pool, so the same headline keeps summoning the same being.

A spawn glitches in, idles near its anchor, and fades. The card names the creature, the culture, the myth, the Nanogramic reading, and the X search that called it. The quote on the card is that entity speaking about the real trend in its own voice. Click one and it answers. Neighbors trade a line. Names you meet are filed in a codex in the browser. Copy link writes `#lore/<id>`. `[` and `]` walk the entities on screen. Sound stays off until you ask.

## The bestiary

62 creatures, 39 regions, every inhabited continent, plus the Arctic, the North Atlantic, the Sea of Japan, and the Tyrrhenian. Jinn and djinn are one being; both spellings are in the card.

| Creature | Origin | Where it manifests |
| --- | --- | --- |
| Kitsune | Japan | Japan |
| Kappa | Japan | Japan |
| Tengu | Japan | Japan |
| Bake-kujira | Japan, Shimane coast | Sea of Japan |
| Kumiho | Korea | Korea |
| Haetae | Korea | Korea |
| Qilin | China | China |
| Long | China | China |
| Jiangshi | China | China |
| Naga | India and Southeast Asia | India |
| Garuda | India and Southeast Asia | India |
| Yeti | Tibet and the Sherpa Himalaya | Himalaya |
| Manananggal | Philippines, Visayas | Philippines |
| Tikbalang | Philippines | Philippines |
| Bakunawa | Philippines, Visayan and Bicol | Philippines |
| Barong | Bali | Bali |
| Krasue | Thailand, Laos, and Cambodia | Thailand |
| Bunyip | Aboriginal Australia | Australia |
| Rainbow Serpent | Aboriginal Australia (many names) | Australia |
| Taniwha | Māori | Aotearoa |
| Moʻo | Hawaiʻi | Hawaiʻi |
| Thunderbird | Indigenous nations of North America | North America |
| Wendigo | Algonquian | Boreal Canada |
| Qalupalik | Inuit | Inuit Arctic |
| Akhlut | Inuit, especially Alaska | Inuit Arctic |
| La Llorona | Mexico | Mexico and the Caribbean |
| Ahuizotl | Aztec | Mexico |
| Chupacabra | Puerto Rico, Mexico, Caribbean | Mexico and the Caribbean |
| Curupira | Tupi, Brazil | Brazil |
| Boto | Amazon | Brazil |
| Saci-Pererê | Brazil | Brazil |
| Amaru | Quechua and Aymara Andes | Andes |
| Pombero | Guaraní | Guaraní lowlands |
| Anansi | Akan | Akan lands |
| Mami Wata | West and Central Africa and the diaspora | Gulf of Guinea |
| Adze | Ewe | Akan lands |
| Ninki Nanka | Mandinka | Gambia River |
| Tokoloshe | Zulu and Xhosa | South Africa |
| Impundulu | Zulu and Xhosa | South Africa |
| Grootslang | Richtersveld | South Africa |
| Popobawa | Pemba and the Swahili coast | Swahili coast |
| Nyami Nyami | Tonga people of the Zambezi | Zambezi |
| Sphinx | Egypt (Giza) and Greece (the riddle) | Egypt |
| Bennu | Egypt, Heliopolis | Egypt |
| Jinn (djinn) | Arabia | Arabia |
| Simurgh | Persia | Persia |
| Shahmaran | Anatolia | Anatolia |
| Domovoi | Slavic | Russia |
| Baba Yaga | Slavic | Russia |
| Firebird | Russian fairy tales | Russia |
| Kelpie | Scotland | Scotland |
| Nessie | Loch Ness | Scotland |
| Nuckelavee | Orkney | Scotland |
| Banshee | Ireland | Ireland |
| Draugr | Norse | Scandinavia |
| Kraken | Norway and the North Atlantic | Scandinavia |
| Golem | Jewish mysticism, Prague legend | Bohemia |
| Basilisk | Warsaw and the medieval bestiary | Poland |
| Tarasque | Provence | Provence |
| Basajaun | Basque Country | Basque Country |
| Minotaur | Crete | Crete |
| Siren | Greek myth | Tyrrhenian Sea |

To add a creature: draw it in `scripts/art-*.mjs` (32×32 palette pixels, three idle frames), run `npm run sprites`, then add its myth, Nanogramic line, tags, and region anchor in `src/data/atlas.ts`. Tags are `storm`, `sport`, `tech`, `music`, `oracle`, `guardian`, `water`, `night`, and `forest`. New trend places go in `src/data/signals.json` as `{ id, woeid, name }`.

## Deploy

`.github/workflows/deploy.yml` builds on Node 20 with `npm ci` and `npm run build`, then publishes `dist/` with the GitHub Pages actions on every push to `main`.

## Credits

Coastline data is Natural Earth, public domain, redistributed by `world-atlas`. Press Start 2P and Silkscreen are used under the SIL Open Font License. Sprites, the chiptune bed, and the Nanogramic readings are original to this repository. No X token is bundled in the client.
