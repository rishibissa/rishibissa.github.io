# How to update and publish your website

You only ever need to touch two things: the file **content.js** and the **photos** folder. Everything else builds itself.

## What's in this folder

| File | What it is | Do you edit it? |
|---|---|---|
| content.js | All your words, credits, events, links | **Yes** |
| photos/ | Your pictures | **Yes**, add photos here |
| videos/ | Your background montage (intro.mp4) | Optional |
| index.html, style.css, script.js | The design and layout | No |
| resume.pdf (optional) | Your résumé, if you add one | Optional |

## Changing text

1. Open **content.js** in any plain text editor. On Windows use Notepad; on a Mac use TextEdit (choose Format > Make Plain Text first). Or use the free editor at vscode.dev in your browser.
2. Change only the words inside the "double quotes".
3. Keep every comma, quote mark and bracket where it is.
4. Save the file, then double-click **index.html** to see the result in your browser.

If the page suddenly looks empty, a comma or quote mark went missing. Undo your last change (Ctrl+Z or Cmd+Z) and try again.

**Tip:** don't use a double quote " inside your text. Write heights as `5 ft 10 in`, not `5'10"`.

## Adding a new film, play or event

Copy one whole line from `{` to `}`, paste it on the next line, make sure there is a comma between the two, and change the words:

```
{ year: "2025", title: "My Film", type: "Feature film", role: "Arjun", director: "A. Director", note: "Theatrical release" },
{ year: "2026", title: "New Web Series", type: "Web series", role: "Lead", director: "B. Director", note: "" },
```

Credits whose note mentions "release", "award", "festival" or "lead" are highlighted in red and appear in the moving strip under your name.

## Adding photos

1. Rename your photo simply, with no spaces, e.g. `headshot-3.jpg`.
2. Put it in the **photos** folder.
3. In content.js, add a line to the photos list: `{ file: "photos/headshot-3.jpg", caption: "Headshot" },`
4. The **first** photo in the list is shown large. Your main hero photo is `heroPhoto`.

Keep photos under about 500 KB each so the site loads fast on phones. The free site squoosh.app shrinks them without losing quality.

## Adding videos

Upload the video to YouTube (Unlisted is fine), copy its link, and paste it inside the quotes in the videos list. The thumbnail and player appear automatically. Set `kind` to "Acting" or "Hosting" so visitors can filter.

## Adding the background video (montage at the top)

**Easiest:** paste a YouTube link: `heroVideo: "https://youtu.be/your-video",`. It starts silently as soon as the site opens (browsers don't allow sound to play automatically) and loops. Visitors can turn sound on with the **Sound** button. Upload the video to YouTube as Unlisted if you don't want it to appear on your channel.

**Sharpest and fastest:** use your own MP4 file instead, following these steps:

1. Cut a 15 to 30 second montage of your best scenes. It plays silently on a loop, so pick strong faces and moments, not dialogue.
2. Export it as **MP4**, 1280 or 1920 pixels wide, and keep it under about 8 MB so it starts quickly on phones. The free site handbrake.fr or your phone's video editor can do this.
3. Name it `intro.mp4` and put it in the **videos** folder.
4. In content.js set `heroVideo: "videos/intro.mp4",`

Your `heroPhoto` is shown while the video loads and on phones in power-saving mode, so keep a good one in place too. Visitors get a small Pause button.

## Changing colours and fonts

Open the preview and tap the **Style** button (bottom right). Choose a layout (Minimal studio or Cinematic), then mix its colour schemes (dark and light) and fonts. When you like one, write your pick in content.js, for example:

```
layout: "studio",
colours: "ivorytan",
fonts: "garamond",
```

Before the site goes public, set `showStylePicker: false` so visitors don't see the button.

## Removing the yellow "sample text" bar

When you've replaced the sample text, change `showSampleNotice: true` to `showSampleNotice: false`.

## Your live website

Your site is live at **https://rishibissa.github.io**. It is hosted free on GitHub Pages, from your GitHub repository `rishibissa/rishibissa.github.io`.

**The easy way to update it:** ask Claude in this project, for example "add this film to my credits and publish it". Claude edits the files and pushes them to GitHub. The live site refreshes within a minute or two.

**Doing it yourself on GitHub:**

1. Go to github.com/rishibissa/rishibissa.github.io and sign in.
2. Click the file you want to change (usually `content.js`), then the pencil icon to edit.
3. Make your change and click **Commit changes**.
4. To add photos, open the `photos` folder, click **Add file > Upload files**, drag them in and click **Commit changes**.
5. Wait a minute or two, then refresh your site.

If the site doesn't change, open the **Actions** tab in the repository: a red cross means something went wrong, and Claude can fix it.

You can later connect your own domain (like `rishibissa.com`, around ₹800 to ₹1,500 a year) under the repository's **Settings > Pages > Custom domain**.

## Getting help

You can always come back and ask Claude: "add this film to my credits" or "change my phone number". Claude can edit content.js for you.
