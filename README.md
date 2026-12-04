# Animeal Pet Grand Prix 🏁

Contest website: make your pet's F1 racing licence, post it on Instagram tagging **@animeal.in**,
and the most-liked post wins a LEGO® Technic Ferrari SF-24.

Hosted free on **GitHub Pages**. Entries (name, phone, email, Instagram, pet details) are saved to a **Google Sheet**.

## Files
- `index.html`: the whole website (one file, prize photo included).
- `google-apps-script.gs`: paste into Google Sheets so the website can save entries there.

## Setup (once)

### 1. Google Sheet (stores the entries)
1. Create a new Google Sheet, e.g. "Animeal Pet Grand Prix Entries".
2. **Extensions → Apps Script** → delete everything → paste all of `google-apps-script.gs` → **Save**.
3. **Deploy → New deployment** → gear icon → **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
4. **Deploy** → **Authorize access** → choose your account → **Advanced** → **Go to … (unsafe)** → **Allow**.
   Google shows "unsafe" for any script you write yourself. It only gets access to your own sheet.
5. Copy the **Web app URL** (`https://script.google.com/macros/s/…/exec`).

### 2. Connect the website to the sheet
In `index.html`, find `PASTE_GOOGLE_SCRIPT_URL_HERE` and replace it with that URL. Then commit.

### 3. Turn on the website
GitHub repo → **Settings → Pages** → Source: **Deploy from a branch** → Branch: **main**, folder **/ (root)** → **Save**.
After about 1 minute the site is live at `https://<your-username>.github.io/<repo-name>/`.

### 4. Test
Make 1 entry on your phone. It should appear in the sheet's **Entries** tab within a few seconds.

## Change things
In `index.html`, look for the `CONFIG` block near the bottom:
- `brandHandle`: Instagram handle (`animeal.in`)
- `hashtag`: `AnimealGrandPrix`
- `endDate`: **set the real closing date**

## Download entries
Open the Google Sheet → **File → Download → Microsoft Excel / CSV**.
To find the winner, search the sheet for the licence number shown on the most-liked card (e.g. `PGP-2026-AB12C`).

## Notes
- Pet photos are never uploaded. The card is made in the visitor's browser.
- The Google Sheet link (web app URL) is public inside the page. Anyone could post junk rows to it, which is rare.
  The script ignores entries without name, phone, email and licence number.
- LEGO® and Ferrari are trademarks of their owners, who do not sponsor this contest.
