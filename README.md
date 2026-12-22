# Trip planner (Peru)

An editable trip plan that runs entirely on the phone. After it's installed it needs no internet and no AI. The only thing that ever goes online is the optional weather forecast.

## Files

| File | What it is | Publish to GitHub? |
|---|---|---|
| `index.html` | The whole app: page, styles and code in one file | Yes |
| `sw.js` | Service worker: keeps a copy of the app files so it opens offline | Yes |
| `manifest.json` | Makes it installable ("Add to Home screen") | Yes |
| `icon-192.png`, `icon-512.png` | App icons | Yes |
| `peru-trip-data.json` | The starting plan for the Peru trip | **No.** It's personal, and `.gitignore` keeps it out |

The app on GitHub contains no trip data. The trip only exists in the data file and on the phone it's imported into.

## Getting it onto the phone

1. Publish the app files (not the data file) to a GitHub Pages folder, e.g. `trip/peru/`.
2. On the Pixel, open that address in Chrome and choose **Add to Home screen / Install app**.
3. Open the installed app and tap **Import a trip file**. Choose `peru-trip-data.json`, which you can send by WhatsApp, email or Drive.
4. Open Settings (⚙) and check that it says **Storage: protected**.

From then on the plan lives on the phone. Re-installing or changing the GitHub copy doesn't touch it.

## Using it

- **Day strip** along the top: tap a day. During the trip, the app opens on today.
- **📍 place button**: sets which town you're in that day, which is used for the weather.
- **＋ Add**: choose Activity, Travel, Stay or Note.
- **✎ Edit** on a card: change anything. **Day** moves it to another day, and there are also Duplicate and Delete.
- **↑ ↓**: reorder items within a day.
- **To do / ✓ Done / ✕ Skipped**: tap to cycle through an activity's status.
- **Appearance** (Settings): Auto follows the phone's light/dark mode, or choose Light or Dark.
- **Stays** are entered once, with check-in and check-out dates. The card shows on the check-in day, and the nights after get a "Staying at…" line, plus "Check out…" on the last day.

## Backups

The trip is stored in the browser's storage on the phone. Settings → **Save a backup file** saves the whole trip as a file, either through the share sheet (to Drive, email, etc.) as `.txt`, because Chrome on Android won't share `.json`, or to Downloads as `.json`. Import accepts either. A dot on ⚙ means there are changes since the last backup. **Import a trip file** loads a backup back in, replacing what's on the phone.

## Printing

Settings → **Print / save as PDF** lays out the whole trip as a plain black-and-white list. On the phone's print screen, choose **Save as PDF** or a printer.

## How the code is organised

`index.html` is split into numbered sections, each with a comment heading:

1. **Storage**: the trip is one JSON document saved under `tripPlanner.trip`.
2. **Dates**: every date is a `"YYYY-MM-DD"` string, so time zones can never shift a day.
3. **Items**: the four types, the fields each one has (`FIELDS`), ordering and moving.
4. **Rendering**: draws the day strip and the chosen day from the data.
5. **Editor**: the pop-up form. It edits a copy, and only **Save** changes the trip.
6. **Settings**: trip dates, backup, import checks, print view.
7. **Weather**: Open-Meteo forecast, cached so the last one shows offline.
8. **Start-up**: loads the trip, or shows the welcome screen.

## The trip data format

```json
{
  "schema": 1,
  "trip":   { "name": "Peru", "start": "2027-01-21", "end": "2027-02-06" },
  "cities": { "lima": { "name": "Lima", "lat": -12.05, "lon": -77.04 } },
  "days":   { "2027-01-22": { "city": "lima" } },
  "items":  [ { "id": "…", "type": "activity", "date": "2027-01-22", "order": 1, … } ]
}
```

Every item has a random `id` that never changes. It's tied to a `date` and has an `order` within that day, so moving an item only changes those two fields. Notes and status travel with it.

Fields by type:
- **activity**: `when`, `title`, `place`, `hours`, `notes`, `status` (`default` / `done` / `skipped`)
- **travel**: `mode` (`flight` / `bus` / `train` / `taxi` / `boat` / `walk` / `other`), `fromPlace`, `fromTime`, `toPlace`, `toTime`, `nextDay`, `service`, `ref`, `notes`
- **stay**: `name`, `checkIn`, `checkOut`, `address`, `ref`, `notes`. Its `date` always equals `checkIn`.
- **note**: `title`, `notes`

The list of towns (`cities`) is fixed in the data file. On the phone you only choose between them.

## Versions

`APP_VERSION` in `index.html` and `CACHE_VERSION` in `sw.js` must match, and both should be bumped together for any change. The version is shown in Settings. Changing the app never touches the trip data.
