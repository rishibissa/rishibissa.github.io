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

1. Cut a 15 to 30 second montage of your best scenes. It plays silently on a loop, so pick strong faces and moments, not dialogue.
2. Export it as **MP4**, 1280 or 1920 pixels wide, and keep it under about 8 MB so it starts quickly on phones. The free site handbrake.fr or your phone's video editor can do this.
3. Name it `intro.mp4` and put it in the **videos** folder.
4. In content.js set `heroVideo: "videos/intro.mp4",`

Your `heroPhoto` is shown while the video loads and on phones in power-saving mode, so keep a good one in place too. Visitors get a small Pause button.

## Changing colours and fonts

Open the site and tap the **Style** button (bottom right). Try the colour schemes (including a light one) and font pairings in any combination. When you like one, write your pick in content.js, for example:

```
colours: "teal",
fonts: "editorial",
```

Before the site goes public, set `showStylePicker: false` so visitors don't see the button.

## Removing the yellow "sample text" bar

When you've replaced the sample text, change `showSampleNotice: true` to `showSampleNotice: false`.

## Putting the website online (free)

The easiest option is **Netlify Drop**:

1. Go to app.netlify.com/drop and sign up for a free account.
2. Drag this whole website folder onto the page.
3. In a few seconds you get a link like `your-name.netlify.app`. That's your live website.
4. To update later: open your site in Netlify, go to **Deploys**, and drag the folder in again.

You can later connect your own domain (like `yourname.com`, around ₹800 to ₹1,500 a year) from Netlify's **Domain settings**.

## Getting help

You can always come back and ask Claude: "add this film to my credits" or "change my phone number". Claude can edit content.js for you.
