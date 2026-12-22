# The Rall Collection

A private numismatic archive with a separate [public gallery](https://wernerrall147.github.io/RallCoinCollection/). The gallery shows only reviewed photographs from the collection. Captions are provisional; the gallery is not a sales listing or appraisal.

## Preview the gallery

Open `docs/index.html` in a browser, or run this from the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Visit <http://127.0.0.1:8000/>. Search by country, name, year or motif and filter by type. Some plates have a second view; others show only one face or a design detail. Where available, select the image to magnify it and move the pointer or use the arrow keys to pan. Photo bookmarks stay in the current browser. No install, build, account or external service is required.

## View the actual scans privately

Open `coinvault/output/showcase/index.html` on the collection computer. With a private photo register, **By position** opens the reviewed items and their matching views. Select **View scan pages** to browse in PDF order, or select **Full scan** from a coin close-up to see the whole page. **View A** and **View B** show consecutive banknote scans. Select an image to zoom, use the arrow keys to pan when zoomed or change plates otherwise, and press Escape to close.

The private edition includes the full scan batches. The page numbers, provisional captions and close-ups are viewing aids, **not verified specimen counts or IDs**. The scans may show serial numbers. Never publish or share this folder.

To rebuild on macOS with Swift installed, run this from the repository root:

```sh
swift scripts/showcase.swift "/path/to/the/collection/PDF/folder"
```

The builder only reads PDFs and standalone JPEGs explicitly listed in `coinvault/review/scans.json`. It checks the file hashes and page coverage, then renders new JPEGs locally, leaving the originals and inventory untouched. PDF batches use `file` and `sha256`; standalone JPEG batches use a `photos` array of `file` and `sha256` entries, with originals backed up in the ignored `coinvault/photos/inbox/` folder. Consecutive entries in that array are numbered from 1 and can be grouped as front/back plates. If `coinvault/review/photo-register.csv` exists, it also validates that the register links to every close-up once and exposes only the position, type, visible quantity, issuer, denomination, date, status and viewing observations to the local preview. Keep the private manifest, `coinvault/review/tray-windows.json` (crop centres and radii in the recorded page dimensions), the register and source originals backed up together. These files are not part of the original handover. Review any new or changed scans before updating the manifest.

## Drop off new photos locally

Use **`coinvault/photos/inbox/`** on the collection computer. Keep each item’s photos together and preserve the camera originals. Do not upload them through GitHub or put them in `docs/`. The inbox is ignored by Git, not backed up by it, and never scanned by the site.

1. Capture the complete obverse and reverse of a coin, or the front and back of a note. Include an edge view where useful and safe.
2. Physically match each item to its reserved ID before copying photos to `coinvault/photos/<ID>/`. For example, use `<ID>-front.jpg` and `<ID>-back.jpg` for a JPEG note pair. Keep the actual file type. Do not infer IDs from similar designs.
3. Review the match and the private record. Publication needs separate owner approval, issuer and image-rights checks, a public field allowlist, and reviewed copies stripped of metadata and sensitive details such as serials. Never publish the private records, original images, storage details, prices or generated inventory.

### Private handover

To restore the supplied handover on a trusted Mac or Linux machine, use Python 3.10+ and the local archive. `-n` skips existing files. Substitute your installed Python version for `python3.12` if needed.

```sh
unzip -n "/path/to/private-handover.zip"
chmod 700 coinvault
mkdir -p coinvault/photos/inbox
python3.12 coinvault/scripts/build.py
```

Start with `coinvault/README.md`, `coinvault/PROJECT-GUIDE.md` and `coinvault/prompts/handover.md`. The provisional records, searchable inventory and labels under `coinvault/output/` are for local use only. Nothing in the handover is automatically approved for publication.

## Private market research

Open `coinvault/output/markets.html` locally. Filter by issuer to see auction results, identification checks and ways to reach specialists in the issuing country and elsewhere. Compare written bids for the same item after seller charges, currency conversion and fixed costs. Without acquisition cost, the calculator can show net proceeds but not profit.

The **Photo register** links working identifications to the private scan views and selected historical hammers. Search by position, type, year or possible inventory ID. A position is a scan reference, not a new specimen ID. A repeated view does not increase the count, and a pocket may hold more than one coin. Do not add the observations to the inventory or add up the prices.

Rebuild offline with `python3.12 scripts/markets.py`. The inputs `coinvault/review/world-markets.json` and `coinvault/review/photo-register.csv` are private, ignored by Git and **not in the original ZIP**. Back them up with the private inventory. The builder reads the inventory without writing prices to it.

- For batches with `photo_review` (a list of review notes), build the private scan viewer first. The UTF-8 CSV uses `position,kind,seen,issuer,denomination,year,status,candidates,observation,numista,views`. Use one unique position per group of views, a positive visible count, space-separated possible IDs and local scan filenames without `.jpg`. Leave unreadable dates and unverified reference numbers blank. Never include serials.
- Add `positions` to a matching hammer group only after checking issuer, denomination, year and design. Links show sales of **other examples**, not grades or sale records for these items. Keep exceptional records and mismatched finishes off the register.
- Put dated, completed single-item results in `comparisons`, grouping only identical issues, varieties, grades and price bases. Use the auction house, sale and lot as the source, with its HTTPS link. Keep reported records separate from hammer prices.
- In `ecb`, store the ECB quotes per euro for ZAR and the sale currency on the sale date. For non-business days specify the preceding rate date as `fx_date`. Do not substitute a current rate.
- Keep uncertain matches, undated results, asking prices and unsold lots in `leads`, outside the highs. Record country-specific research paths in `routes`. No private bids or calculator inputs are uploaded or saved by the report.

## GitHub Pages

The site is self-contained in [docs/](./docs/). All asset URLs are relative to `/RallCoinCollection/`. **A push to `main` publishes everything in `docs/`, including unlinked files.**

- [photographs.js](./docs/photographs.js) lists only the public captions and image identifiers for reviewed [WebP copies](./docs/photos/). Use a distinct public name, not a storage or inventory ID. Omit `back` for single views. Keep the first entry and the initial hero in [index.html](./docs/index.html) in sync.
- Keep the processing log outside the site. Check each final image for serials, background details, metadata and issuer-specific reproduction requirements. Retain credits and size restrictions, including [The Royal Mint’s credit](https://www.royalmint.com/aboutus/policies-and-guidelines/advertising-guidelines/) and the [Bank of Israel’s one-sided catalogue rules](https://www.boi.org.il/media/omlhdkvp/cnotese.pdf). Obtain [SARB permission](https://www.resbank.co.za/content/dam/sarb/publications/other-publications/2026/currency-image-policy.pdf) before adding South African currency photographs.
- Run `node --test tests/photographs.test.js` to check that published images match the photo catalogue across the entire Pages directory and that WebP files contain no embedded metadata. This does not replace visual review.

Before publishing, review repository visibility and history separately. **A Pages source folder and `.gitignore` do not conceal previously tracked files.** Keep private materials out of any public repository. For a clean public copy, transfer only the reviewed gallery folder, without private history.

Pages uses **Deploy from a branch → `main` → `/docs`**. Never serve the repository root or `coinvault/output/`.
