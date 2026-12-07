# Anna Jung — personal website

Plain HTML/CSS, no build step. Whatever is in this repo is the website.

| File | What's in it |
|---|---|
| `index.html` | All the text and links on the page, section by section |
| `css/style.css` | Colours, fonts, layout, phone/laptop sizing |
| `js/main.js` | The journey timeline arrows/auto-scroll and the "Copy email" button |
| `images/` | Every photo and logo |

## Editing on GitHub (no installs needed)

**Change text or a link**
1. Open `index.html` and click the pencil icon (✏️ *Edit this file*).
2. Press `Ctrl+F` and search for the words you want to change.
3. Edit, then click **Commit changes…** → **Commit changes**.
4. The live site updates in about a minute.

**Add or replace a photo**
1. Open the `images/` folder → **Add file** → **Upload files**, and commit.
2. In `index.html`, point the `<img src="images/…">` at the new file name.
   To replace a photo without touching the HTML, upload a file with the *exact same name*.

Keep photos under ~300 KB (JPG for photos, PNG for logos) so the page loads fast on phones.

## Common edits — copy an existing line and change it

Each item sits on its own line in `index.html`, so the easy way to add one is to copy the line above it.

- **New publication:** find `<ol class="pubs">`, copy a `<li>…</li>` line.
- **New research position:** inside `id="research"`, copy a `<li class="item">` line.
- **New internship / project:** inside `id="internships"` or `id="projects"`, copy a `<li class="item photo">` line.
- **New journey stop:** inside `id="education"`, copy a `<li class="ti">` line (the newest one has `class="ti now"`).
- **New competition:** inside `id="together"`, copy a `<figure class="comp">` block.
- **New scholarship:** inside `id="scholarships"`, copy an `<article class="award dots">` line.

Use `&amp;` for "&" in text.

## After changing `css/style.css` or `js/main.js`
Phones and iPads keep an old copy of these files for a while. In `index.html`, bump the
number in `css/style.css?v=2` (or `js/main.js?v=2`) to `v=3`, `v=4`… so every device fetches
the new version right away. Text and photo edits in `index.html` don't need this.

## Previewing before you commit
On the edit screen, the **Preview** tab shows the changed lines. To see the whole page, open `index.html` from a downloaded copy of the repo in your browser.
