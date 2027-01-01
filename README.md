# KATF Cards

Make ID cards for everyone at once: one design, one list of people, every card ready to print.
This folder is a complete web app. It needs no server and no build step.

## GitHub-ൽ ഇടാൻ

1. github.com-ൽ ലോഗിൻ ചെയ്ത് **New repository** → പേര് `katf-cards` → **Public** → **Create repository**.
2. **uploading an existing file** അമർത്തി, ഈ ഫോൾഡറിനുള്ളിലെ എല്ലാ ഫയലുകളും `icons` ഫോൾഡറും വലിച്ചിടുക → **Commit changes**.
   `index.html` റെപ്പോസിറ്ററിയുടെ ആദ്യ പേജിൽ തന്നെ കാണണം, മറ്റൊരു ഫോൾഡറിനുള്ളിൽ ആകരുത്.
3. **Settings** → **Pages** → Source: **Deploy from a branch** → Branch: **main**, **/(root)** → **Save**.
4. കുറച്ചു മിനിറ്റ് കഴിഞ്ഞാൽ ലിങ്ക് റെഡി: `https://YOUR-NAME.github.io/katf-cards/`

## Installing

- **Android (Chrome):** open the link, press **INSTALL** beside the counters, then **Install** in Chrome's window.
- **iPhone, iPad (Safari):** open the link, **Share** → **Add to Home Screen** → **Add**.
- **Computer (Chrome, Edge):** open the link, press **INSTALL**.

## Updating

Upload the new files over the old ones with the same names. Installed apps pick up the change by themselves the next time they are opened with internet.

## Privacy

Designs, names and photos stay in the browser of the person using the app. Nothing is sent to this repository.
Do not upload project files, photos or Apps Script code here: a public repository can be read by anyone.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The app |
| `fonts-ui.css` | Fonts of the interface |
| `fonts-ml.css`, `fonts-ar.css`, `fonts-en.css` | Malayalam, Arabic and English card fonts |
| `manifest.webmanifest`, `icons/` | App name and icon |
| `sw.js` | Makes the app work without internet |
| `LICENSES.txt` | Licences of the fonts and libraries used |
