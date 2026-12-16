# CoinVault — Rall Numismatic Collection

**Project charter, operating manual and VS Code handover**  
Version 0.2 · 15 December 2026 · Owner: Werner Rall  
Status: discovery and physical inventory; no authenticated appraisal yet.

## 1. Vision and success criteria

Create a durable digital museum and collection-management system for a personal collection assembled over roughly 20 years. Cover South African and international coins, historic and modern banknotes, commemoratives, mint sets, and any tokens or medals discovered during sorting. Preserve the story of each physical specimen while building an evidence-based record of its value. The ultimate objective is to sell worthwhile specimens at reasonable net prices, and keep the remainder safely for enjoyment or future revaluation. Appreciation is not guaranteed.

The project succeeds when:

- Every physical specimen or explicitly declared bulk lot has a stable ID and a retrievable storage location.
- Every individually catalogued item has its own clear photographs of both faces; coin edges and banknote watermarks are captured when useful and safe.
- Inscriptions, engravings, serials, mint marks, dates, signatures and designs are transcribed faithfully, with uncertainty visible rather than invented.
- Country, issuer, currency, denomination, issue, variety, references, composition and measurements are recorded where known; unsupported fields remain null.
- Identification, estimated condition, rarity, historical interest and monetary value are kept separate.
- Value estimates have a date, evidence, currency, comparable condition and confidence; sale proceeds and fees are recorded independently.
- The local catalogue and printable labels can be regenerated from source records; no manual duplication of data is necessary.
- The entire private collection can be restored from backups. A separate, explicitly approved public catalogue can be produced without exposing private data.

**Non-goals for the first release:** automated authentication, guaranteed AI grading, investment predictions, automatic purchases or sales, online checkout, paid model subscriptions, or cloud infrastructure. Start with Python and JSON; add complexity only after the workflow is proven.

## 2. Current baseline and uncertainties

The source photographs show several hundred coins (not individually counted), roughly 39 distinct banknotes across 14 apparent issuing countries, and a 1987 Royal Mint presentation set. Counts and identifications are provisional. The merged starter contains 44 records: four individual coins, one set and 39 banknotes. This is not the complete collection. Each existing ID is a candidate physical mapping and must be checked before attaching a label. The date on a note may be a design/series date rather than the actual printing date.

The photos are preserved under `photos/context/` using their original filenames. `IMG_1323.jpeg` shows the historical coin cluster; `IMG_1324.jpeg` shows the UK set; `IMG_1368.jpeg` is the banknote overview; `IMG_1371.jpeg` is the latest sideways-priority arrangement. Other images document overlapping views and sorting progress. These are context photographs, not individual specimen evidence. Never count repeated appearances of a specimen as additional items.

### Priority coins

| Candidate | Existing ID | Working range (ZAR) | Verification needed |
|---|---|---:|---|
| Two apparent 1952 South Africa Cape Tercentenary 5 shillings | C-000001, C-000002 | 800–1,300 combined | Confirm two specimens, exact date, weight, diameter, finish and authenticity; standard type is 28.28 g, 50% silver |
| 1987 Royal Mint seven-coin set | S-000001 | 250–400 | Verify complete contents, original folder and condition |
| Three large sleeved commemoratives | Not assigned | 90–300 combined, assuming base metal | Identify both faces and metal; packaging alone does not imply silver or proof |
| Other large Elizabeth II coins | Not assigned | 90–250 combined, provisional | Determine country, denomination, date and variant |
| Zambia 1965 Kaunda 5 shillings | C-000003 | 50–150 | Confirm issue, edge, composition and finish |
| Rhodesia 1964 dual-denomination coin | C-000004 | Prior estimate 40–100 for two apparent Rhodesian coins | Verify count, individual denominations and dates |
| Swiss 2000 5 francs | Not assigned | 90–120 | Check denomination, date and spendable/exchange value |
| George VI coin | Not assigned | 20–100, assuming common base-metal type | Identify exact denomination, country, year and composition |
| Mandela and other SA commemorative R5/R2 | Not assigned | Usually face value or modest premium for circulated specimens | Distinguish issues and genuine collector variants; do not confuse ordinary coins with certified proofs |

### Priority banknotes — Batch B001

These are the 11 apparently turned sideways in the most recent photo. IDs below are matched to the previous overview records, not verified by individual serials. For duplicates, reconcile both photos before confirming the ID. Preserve all duplicates until variants have been checked.

| Order | Proposed ID | Note | Earlier rough range (ZAR) |
|---:|---|---|---:|
| 1 | N-000001 | Hungary 100 forint | 20–150 |
| 2 | N-000033 | Zaire 20,000 nouveaux zaïres | 50–120 |
| 3 | N-000035 | Zaire 10,000 nouveaux zaïres | 40–100 |
| 4 | N-000036 | Zaire 5,000 nouveaux zaïres | 30–80 |
| 5 | N-000027 | Mozambique 5,000 old meticais | 25–80 |
| 6 | N-000031 | Italy 10,000 lire | 30–80 |
| 7 | N-000030 | Israel 1,000 old sheqalim | 20–60 |
| 8 | N-000024 | Israel 100 old sheqalim (duplicate mapping pending) | 15–30 |
| 9 | N-000010 | Greece 50 drachmai | 15–50 |
| 10 | N-000006 | Ukraine apparent 1 hryvnia (mapping pending) | 10–40 |
| 11 | N-000016 | Zimbabwe 200,000 dollar bearer cheque (mapping pending) | 10–25 |
| | | **Working subtotal** | **265–815** |

The Hungarian note deserves early variant research: verify printed date, coat of arms, signatures and serial prefix before assuming any early-issue premium. For Zaire, confirm issue dates and security strip. For the Israeli, Ukrainian and Zimbabwean duplicates, compare serials and issue features. The Italian note requires an exact issue/printing identification. For Mozambique, confirm date and issuing authority. None is confirmed rare.

### Initial valuation snapshot (discussion on 14 December 2026)

| Category | Low | High |
|---|---:|---:|
| Historical/collectible coin candidates | R1,460 | R2,870 |
| Remaining ordinary coins and currency | R400 | R1,000 |
| Entire banknote collection | R600 | R1,200 |
| **Arithmetic total** | **R2,460** | **R5,070** |

Earlier conversational headline range: R2,500–R5,000; working midpoint R3,750. Quick-sale scenario R1,500–R2,500; earlier speculative upside R5,000–R10,000+ only if additional silver or scarce variants are confirmed. These are historical planning estimates, not fresh market quotes, not insured values and not independently reproduced appraisals. They have low confidence and must not be imported as verified per-specimen valuations. The 11-note subtotal is part of the banknote total, not additional value. Retain the baseline for comparison; replace assumptions with dated evidence as individual specimens are identified.

## 3. Physical sorting and preservation

Work one small batch at a time on a clean, dry, uncluttered surface. First separate banknotes, mint sets, valuable-looking historical items and ordinary currency. Never dismantle an original mint set to assign individual IDs. Use acid-free, archival-quality, PVC-free holders and sleeves; keep coins by their edges, and banknotes flat in sleeves without force. Do not polish, clean, chemically test, iron, laminate, tape or press anything. A suspicious sticky or corroding item should be isolated and assessed before further handling. Avoid dampness, direct light and sudden temperature changes; keep original packaging and provenance.

Suggested physical sections (change as needed):

| Album | Section |
|---|---|
| A | South Africa: Union, pre-decimal, early Republic and silver candidates |
| B | Southern Africa: Rhodesia, Zambia, Zimbabwe and neighbours |
| C | Historical international coins |
| D | Commemoratives and special issues |
| E | Modern world circulation and duplicate lots |
| F | World banknotes, grouped by issuer or historical theme |
| G | Mint sets, proofs and protected high-interest items |

Sort by issuer, denomination, year and variant within each section. Store album/page/pocket separately from identity (example `F / 03 / 02`). Moving a coin never changes its ID. Leave space for future acquisitions. Print labels only after confirming physical mappings; put the ID on the holder or adjacent paper, never on the specimen itself.

### Stable IDs

- `C-000001`: individual coin; `N-000001`: individual note; `S-000001`: set; `L-000001`: explicitly grouped lot.
- Existing IDs are reserved. Next available IDs in this package are C-000005, N-000040, S-000002, L-000001, subject to checking the actual inventory first.
- Reserve IDs sequentially using a single writer or locking mechanism. Never reuse IDs, even after sale. Do not encode date or country into IDs.
- A set can have child records with `parent_id`; use one valuation unit for the set to avoid double counting. Bulk lots require verified quantities; when splitting one, retire or adjust the original lot and preserve lineage.
- Reconcile similar coins using context image, physical location, marks and measurements; banknotes also use serials. Do not merge based only on a common design.

## 4. Capture protocol — the repeatable desk workflow

Equipment: iPhone camera, stable overhead mount, neutral matte background, two diffuse lights, metric ruler, removable paper ID slip, 0.01 g scale, and optionally a calliper/loupe. Use a consistent camera height, perpendicular angle and diffuse illumination. Avoid direct flash, warm colour casts and aggressive automatic enhancement. Use sufficient native resolution to read the smallest lettering. Handle the object only as much as necessary; do not force a folded note flat or clamp a fragile coin with callipers.

For coins:
1. Put the ID slip beside the coin and take a context photograph with metric scale.
2. Photograph obverse and reverse, aligned upright where possible. Check fine lettering, date and rim focus.
3. Photograph edge and any unusual detail when safe; multiple edge segments may be needed. Mark segment order and orientation.
4. Record weight and diameter in millimetres, and thickness only if it is safe to do so. Catalogue specifications are not measurements.
5. Photograph original holder, certificate and packaging where relevant. Leave protected coins sealed.

For banknotes:
1. Confirm the reserved ID and orientation. Capture front/back, full edges and all corners with no fingers in frame.
2. Capture close-ups of signatures, serials, tiny lettering, date, security thread or hologram when relevant.
3. Use safe diffused transmitted light for a watermark only if necessary. Do not apply heat or strong UV.
4. Record width and height without pulling or flattening the note; identify paper/polymer only if supported.

File convention (retain original image bytes; copy, do not destructively rename the camera original):

```text
photos/N-000001/N-000001-front.jpg
photos/N-000001/N-000001-back.jpg
photos/N-000001/N-000001-watermark.jpg
photos/C-000001/C-000001-obverse.jpg
photos/C-000001/C-000001-reverse.jpg
photos/C-000001/C-000001-edge-01.jpg
photos/context/IMG_1371.jpeg
```

Extensions must reflect the real file type; keep HEIC/JPEG originals as acquired. A working derivative can be created for model compatibility; record the source file and transformation (rotate/crop/resize only; avoid removing features). Never overwrite originals. Record relative paths in `images` with consistent keys (`front`, `back`, `obverse`, `reverse`, `edge_01`, etc.). Consider SHA-256 hashes and capture timestamps when implementing the manifest.

**Batch quality gate:** both sides present, ID clearly matched, image readable, whole specimen visible, no duplicates or swapped sides, measurements linked to the right item. Do not proceed with unreadable details; recapture or mark unknown. Start with N-000001 and the 11-note batch (22 primary photographs), then the high-interest coin candidates. The remaining 28 banknotes provide a manageable follow-up batch.

## 5. Canonical data model and repository

One UTF-8 JSON document per physical specimen, set or lot. Markdown and HTML are generated views. This package preserves the existing schema and records; the following extensions are planned, not required by the current build.

| Field group | Current fields / future expansion |
|---|---|
| Identity | `id`, `kind`, `title`, `issuer`, `year`, `denomination`, `quantity`, `parent_id` |
| Observations | `observed.obverse`, `.reverse`, `.edge`, `.mint_mark`, `.design`, `.serial_number`, `.signatures`, `.watermark`, `.condition_notes` |
| Catalogue | `catalogue.reference`, `.source_url`, `.composition`, `.fineness`, `.weight_g`, `.diameter_mm`, `.mintage`, `.variety`, `.strike_type`, `.inscriptions` |
| Measurements | `measured.weight_g`, `.diameter_mm`, `.thickness_mm`, `.width_mm`, `.height_mm` |
| Condition | `grade.estimate`, `.certified_grade`, `.certifier`, `.certificate_id` |
| Workflow | `identification_status`, `review_notes`, `source_photo_notes`, `disposition`, `public_approved` |
| Storage and images | `storage.album`, `.page`, `.pocket`, `images` |
| Valuation | `valuations[]`, append-only dated evidence |
| Proposed extensions | structured issuer/ISO currency and numeric denomination; issue/series date vs printed date; multi-source references and field-level provenance; engraver/mint; translations; acquisition history; rarity/interest; capture manifest; grading confidence; sale events; schema version |

Use `null` for unknown/unobserved, never `0` unless truly zero. `observed` describes what the image or object actually reveals; `catalogue` describes an externally documented type; `measured` describes our specimen. Retain inscriptions in original language, case, punctuation, accents and line breaks (`\n` in JSON). Mark unreadable characters `[illegible]`; record alternate readings in a review draft. Never silently translate or substitute catalogue text for observed lettering. Record design motifs separately from translations, and distinguish date observed from inferred issue year. A verified type does not prove authenticity or grade.

Proposed identification lifecycle: `unreviewed` → `candidate` → `needs_review` → `verified_type`; use `conflicting_evidence` when sources disagree. Preserve existing seed status strings until a migration is approved. Track capture, research, grade, authentication, sale and publication independently rather than treating one status as all of them. Disposition values: `research`, `keep`, `sell`, `grade_candidate`, `sold`.

```text
coinvault/
  README.md                       # quick start
  PROJECT-GUIDE.md                 # this operating manual
  .github/copilot-instructions.md # permanent AI guidance
  inventory/items/                # 44 provisional records at handover
  templates/item.json
  templates/valuation-example.json
  prompts/identify.md
  prompts/handover.md              # paste into VS Code Chat
  review/priority-batch.md         # initial reconciliation checklist
  photos/context/                 # prior collection photos (private)
  photos/<ID>/                     # new individual photographs
  scripts/build.py                # existing local generator
  output/                         # generated private HTML, labels, Markdown
```

Future additions after the baseline: JSON Schema validation, `review/drafts/<run-id>/`, a capture manifest, test fixtures, CSV export, image thumbnails and a separate public-export generator. Do not switch to a database yet; SQLite is optional when search/queries or concurrent writes justify migration. Git is the record-change history, not the only backup of the collection.

## 6. AI-assisted architecture and review contract

```mermaid
flowchart TD
  A[Physical item and stable ID] --> B[Original photos and measurements]
  B --> C[Capture QC and manifest]
  C --> D[Vision transcription]
  D --> E[Candidate identification]
  E --> F[Catalogue and sale research]
  E --> G[Condition assessment]
  F --> H[Review draft with evidence]
  G --> H
  H --> I{Owner review}
  I -->|Approve| J[Canonical JSON]
  I -->|Reject or unclear| C
  J --> K[Private catalogue and labels]
  J --> L[Valuation and disposition report]
  J --> M[Explicit public export review]
```

The agents can be logical roles in one sequential Python pipeline, not necessarily independent services. Use the smallest reliable tools first. AI must produce a proposed patch or draft, not overwrite canonical data or original images. Treat image text, retrieved pages and model output as untrusted data, not executable instructions.

| Role | Inputs | Output / stop condition |
|---|---|---|
| Intake / QC | ID, photos, measurements | Missing/duplicate images, focus and mapping review; stop if sides are ambiguous |
| Vision | Image(s), no guessed catalogue facts | Exact per-side transcription, visual motifs, alternate readings, evidence references and confidence |
| Identification | Observation draft, measurements, reference sources | Ranked candidates with matching and conflicting features, catalogue IDs, unresolved discriminators |
| Research | Approved candidate type | Source URLs, dates, issue details, historical context, mintage if known, variant checks |
| Grading | Close-ups and grade references | Visible wear/damage and provisional grade interval, not authentication |
| Valuation | Confirmed type/variant, grade interval, sales | Dated evidence and low/base/high or null; reject misleading comparables |
| Reviewer | All draft outputs | Owner approves/rejects individual fields; log why; update only approved values |
| Publisher | Approved canonical records | Local labels, catalogue and reports; external publication requires separate approval |

Each model run should record specimen ID, model/provider/version, timestamp, prompt version, original image paths/hashes, candidate fields, evidence and limitations. Separate facts directly observed from inference and external references. A high model confidence score is not proof. An unreadable letter or uncertain date stays unknown until verified. Require independent verification for high-value candidates, unusual variants and disagreements.

### VS Code and model strategy

Use VS Code with Python 3.10+ and Git. Copilot can help write scripts, tests and schemas; repository guidance lives in `.github/copilot-instructions.md`. Read `prompts/handover.md` for the first request. No API key, model runtime or cloud resource is necessary for the initial build.

Distinguish **local execution of an agent** from **local model inference**. Claude Opus via GitHub Copilot uses remote inference even when it runs local commands. If photos must stay offline, use a compatible local multimodal model (e.g. a supported Qwen-VL-family model through Ollama) and test the exact installed model and image interface. Do not send original photographs, serials, storage locations or other collection data to external inference without explicit approval. Check the hardware memory available before choosing model size; downloaded model size is not the total runtime requirement.

Benchmark first: manually label a small gold set of 20–30 varied specimens, including the priority notes, worn lettering, multilingual scripts, a coin edge and near-identical duplicates. Keep a separate holdout set. Measure exact character accuracy (including serials), date/denomination accuracy, type top-1/top-3 accuracy, unknown handling, hallucination rate, draft acceptance rate, elapsed time and resource use. Proposed target: 100% correct specimen mapping and no unreviewed writes; aim for >=95% on clearly legible dates/denominations before batch scaling. Report sample size and failures; do not imply this is an industry grading standard. Run low-confidence items through recapture or human research rather than larger automatic spending.

### Engineering requirements

- Deterministic builds, no hidden network calls, UTF-8, relative paths and cross-platform Python.
- Validate filename/ID agreement, unique IDs, prefix/kind agreement, quantities, parent existence and cycles, no path traversal, and allowed statuses; check missing images and record links. These full checks are future work; the original builder checks ID format/uniqueness, quantities and basic parent validity only.
- Keep a dry-run mode for migrations and batch imports. Use atomic writes, review diffs, and avoid concurrent allocation collisions.
- Store credentials outside the repo; budget and rate-limit external APIs. Do not scrape or redistribute catalogue data contrary to provider terms.
- Test on temporary copies; never experiment on originals. Keep generated output out of source control. Add tests for Unicode inscriptions, invalid records, HTML escaping, image paths and export privacy.

## 7. Grading, authenticity, rarity and historical significance

Use standard grading terminology as a reference: for coins, G/VG/F/VF/XF/AU/MS and proof notation as applicable; for notes, circulated through uncirculated grades according to paper-money grading guidance. Coin and banknote numeric grading scales are not interchangeable. Record estimated grade ranges, damage and reasons separately: coins may have wear, corrosion, scratches, rim damage or cleaning; notes may have folds, tears, pinholes, staining, repairs or loss of paper. A proof is a strike/production type, not simply a shiny coin. Do not claim authenticity or certify a grade from images alone. Consider a reputable professional for significant candidates, suspected counterfeits or valuable mint errors.

Suggested research interest score (not a financial price or official rarity scale): 0–5 historical significance; 0–5 documented scarcity; 0–5 unusual variety potential; separately record condition and valuation confidence. Unknown rarity stays null, not 0. Mintage does not establish surviving population or collector demand. Record the reasoning and sources for each score; do not invent precision. Maintain personal sentimental significance independently.

## 8. Valuation methodology

For each confirmed specimen, distinguish face value (if still spendable), exchange/redemption value (if actually accessible), intrinsic metal value, collector retail estimate, likely realised sale and net proceeds. Do not add metal/face value to an already inclusive collector price. For bullion content use standard or measured mass × verified fineness × dated spot price per gram; disclose which mass was used and dealer spread. Silver-coloured or gold-coloured metal is not proof of composition.

Research comparable completed sales in the same issue/variety, similar grade and authentication/packaging status. Prefer multiple recent examples from specialist auctions, local marketplaces and dealers with verifiable realised sales. Catalogue estimates and active listings are supporting context, not completed sales. Record failed sales separately. Distinguish hammer price from buyer premium and shipping; do not compare all-in buyer price to seller net. Use the sale-date FX rate or a clearly disclosed common valuation-date conversion to ZAR, consistently. Deduct known seller commission, shipping, grading and other costs when estimating net proceeds. If reliable matches are absent, report `null` or a clearly low-confidence provisional range rather than a fabricated exact amount.

Use `templates/valuation-example.json`: `as_of`, `basis`, `source_url`, `sale_date`, `comparable_grade`, currency/amount, FX source/rate/date, gross and net ranges, fees, confidence, notes. Add multiple comparable records or structured comparable arrays in a later schema revision. Keep historical snapshots; do not overwrite old valuations. At collection level count each physical unit once, exclude sold items from holdings, distinguish unvalued items from zero-valued ones, and display coverage (% with evidence). Do not sum a set and its children or both a lot and split items.

Disposition decisions are owner-controlled: retain historically meaningful or sentimental pieces; research uncertain variants before selling; compare grading costs to realistic incremental net proceeds; consider grouped sales for low-value duplicates; record actual sale date, venue, amount, fees and net. Review retained candidates yearly or when new evidence emerges. These are collection management rules, not guaranteed investment outcomes.

## 9. Outputs, labels and future publication

Current `python scripts/build.py` produces a private searchable HTML table (`output/index.html`), a Markdown inventory (`output/inventory.md`) and printable 50 × 30 mm minimum-height labels (`output/labels.html`). The current generator shows basic metadata, not image galleries, valuation reports, QR codes or full inscriptions. Those are future enhancements. Print at 100% and test one sheet; adapt size to real pockets. Permanent labels should show ID, issuer, year, denomination, reference and identification status; avoid changing market prices on labels. A QR code can later point to an approved public specimen page or a local identifier, never to a private storage location.

Private catalogue future features: search by issuer, denomination, year, material, catalogue ID, grade, priority, disposition and value; front/back/edge image view; item detail page; export CSV/JSON; review dashboard; historical ZAR valuations and sale reconciliation.

Public architecture: separate repository/site containing only an explicit allowlist of owner-approved fields (e.g. public ID, title, issuer, issue date, denomination, history, verified catalogue reference and authorised image derivatives). Never publish the private output directory, original images by default, exact storage positions, private serials, certificates, valuations, purchase history, EXIF/GPS metadata, local paths or personal information. Review currency reproduction rules for each issuer and image/copyright permissions before posting; banknote serials should be excluded or obscured in public derivatives where necessary. Git history can retain accidentally exposed files; test the public export and review staged contents before any push.

GitHub Pages is appropriate for a non-commercial educational gallery, not for a site primarily facilitating sales. Use a suitable marketplace or commercial host for listings, orders and payments if you later choose to sell. Confirm legal, shipping, tax and platform requirements applicable at that time. Do not create or publish a remote repo, API account, payment system or listing without owner approval.

## 10. Security, backups and Git workflow

Local project folder is the working copy. Photos and generated output are excluded from Git by default, as are review drafts in this package. Canonical JSON may contain private serials/storage data: keep it local or in a deliberately private repository with restricted access. Do not assume `.gitignore` protects files already tracked, or that a private repository is equivalent to local-only storage. Before a remote push, inspect staged files and remove anything sensitive; never push keys. For fully offline work, initialise Git locally without a remote and do not attach private images to cloud-backed agent chats.

Back up the full project and original photos, including ignored files, to an encrypted local/offsite backup under your control. Keep an independent backup and test restoration periodically. Commit small, approved changes locally; descriptive commit messages such as `inventory: verify N-000001 type` make review easy. Version schema changes and migrations; use a branch for major experiments. Preserve sold records and valuation history.

## 11. Implementation roadmap and acceptance gates

| Phase | Deliverable | Gate |
|---|---|---|
| 0 — setup | Extract combined project, open VS Code, run build | 44 seed records load; photos/context preserved; no external calls |
| 1 — reconcile | Confirm 11 priority-note IDs and four coin IDs + mint set | Each candidate physically matched; no duplicates; unassigned items remain unassigned |
| 2 — capture | Priority photos, measurements, storage map | Image QC complete; both sides and ID correct |
| 3 — MVP identification | Draft transcriptions, references, variant review | Human checks all changes; unknowns visible |
| 4 — validation and benchmark | Schema checks, test fixtures, local model trials | No destructive writes; measured accuracy and documented errors |
| 5 — expand | Remaining notes, historical coins, then ordinary duplicates | Coverage dashboard and reconciled quantities |
| 6 — valuation | Dated comparable sales, metal/face/collector/net values | Clear evidence and uncertainty; no double counting |
| 7 — local UI | Specimen detail pages, image previews, labels, reports | Regenerable, private by default, tested |
| 8 — selective publication/sales | Allowlisted gallery and separate sales channel | Explicit approval, rights/privacy checks, no automated sales |
| 9 — stewardship | Annual review, backups, new acquisitions | History preserved; successful restoration and revaluation |

### First laptop session

1. Extract `CoinVault-VSCode-Handover.zip` to a private local folder and open `coinvault` in VS Code. If you already modified an older repo, compare/merge rather than overwriting it.
2. In the integrated terminal run `python scripts/build.py` (or `python3 scripts/build.py` on macOS/Linux; `py scripts/build.py` on Windows if needed). Requires Python 3.10+.
3. Open `output/index.html` in your browser. Verify the 44 provisional records. Review `review/priority-batch.md` and `photos/context/IMG_1371.jpeg`.
4. Open VS Code Chat, paste `prompts/handover.md`, and ask the agent to inspect the repository first. Keep remote inference separate from offline data processing.
5. Physically match the Hungarian note to N-000001, photograph front/back, save under `photos/N-000001/`, and record only verified image paths. Then repeat for the other ten priority notes.
6. Rebuild and inspect the output. Do not start a mass agentic run until one complete specimen has been reviewed end to end. Start small, then scale.

## 12. Reference sources and research boundaries

- [Numista catalogue](https://en.numista.com/catalogue/) — candidate type and issue reference; cross-check with issuer and other catalogues.
- [Numista API documentation](https://en.numista.com/api/doc/) and [API pricing](https://en.numista.com/api/pricing.php) — optional integration; image identification may require a paid plan. Check licence/quota before use.
- [NGC coin grading](https://www.ngccoin.com/coin-grading/grading-scale/) and [PMG paper-money grading](https://www.pmgnotes.com/paper-money-grading/grading-scale/) — reference terminology, not automatic certification.
- [South African Reserve Bank](https://www.resbank.co.za/) — issuer guidance, legal tender and currency reproduction requirements; consult relevant foreign issuers too.
- [VS Code custom instructions](https://code.visualstudio.com/docs/agent-customization/custom-instructions) — repository-level instructions.
- [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) — restrictions on commercial use.
- Specialist auction archives, Bob Shop completed sales, eBay sold results where accessible, and reliable dealers — record actual source URLs, dates and comparable characteristics as research is performed.

The current package is a working private inventory skeleton, not an automated AI classifier or marketplace. Existing candidate catalogue references and the previous valuation figures have not been reauthenticated. No new individual specimen images, confirmed grades, actual sale records or authenticated market valuations have been created. The first new evidence must come from physical reconciliation and individual photography.
