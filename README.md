# uQfed: a custom theme for PieFed sites

<p align="center"><a href="https://ko-fi.com/U5R225QZH3"><img src="https://ko-fi.com/img/githubbutton_sm.svg" alt="Support me on Ko-fi"></a></p>

A stylesheet for the **Additional CSS** box in PieFed's user settings. It restyles the site
with seven colour themes, a card-style feed, several ways to show pictures and video, a
sliding gallery for posts with more than one picture, threaded comment lines and a handful
of on/off options, all controlled from one settings block at the top of the file.

It was built and tested on a PieFed site with the **Amethyst** theme selected, in Chrome. It was also tried on piefed.social, logged out and on that site's
default theme (home feed, a community, and a post with 82 comments), and applied cleanly.

## Screenshots

Taken on piefed.social with the stylesheet applied. Each shows a different colour theme.

| | |
|---|---|
| ![A community feed in the Matcha theme](screenshots/feed-matcha.jpg) Card feed, Matcha | ![Tile view in the Velvet theme](screenshots/tiles-velvet.jpg) Tile view, Velvet |
| ![A comment thread in the Dracula theme](screenshots/comments-dracula.jpg) Comment threads, Dracula | ![A post in the light Gruvbox theme](screenshots/post-gruvbox-light.jpg) A post, Gruvbox light |

## Files

| File | Use it for |
|---|---|
| `uQfed.min.css` | Pasting into the site. The settings block is readable; everything below it is packed tight so pages load a little faster. |
| `uQfed.css` | Reading or editing the rules themselves. Same styles, written out with comments. |
| `tools/build.py` | Rebuilding the compact file after you edit the readable one. |
| `tools/smoke-test.js` | Checking a page for problems (see [Checking a page](#checking-a-page)). |
| `screenshots/` | The pictures above. |
| `LICENSE` | The MIT licence: use, change and share it freely, keeping the notice. |
| `IMPROVEMENT-PLAN.md` | What could be improved next, and what a stylesheet cannot do. |
| `PIEFED-REQUESTS.md` | Bugs and feature requests for PieFed itself, ready to file, covering what the stylesheet cannot do. |

The two stylesheets produce identical styling. If you change rules in `uQfed.css`,
rebuild the compact file from it:

```bash
uv run python tools/build.py
```

(`python3 tools/build.py` works too; it needs nothing installed.)

## Installing

1. On the site, open **Settings** (the gear icon) and make sure the theme is **Amethyst**.
2. Find the **Additional CSS** box.
3. Paste in the whole of `uQfed.min.css`, replacing anything already there.
4. Press **Save settings**.

To remove it, empty the box and save.

## Changing a setting

The settings are the first block in the file:

```css
:root {
    --ui-theme: matcha;            /* dracula | forest | graphite | ... */
    --ui-corners: 10px;            /* 0px square | 6px slight | 10px normal | 16px round */
    ...
}
```

- Change only the part **between the colon and the semicolon**.
- The choices for each setting are written to its right.
- Edit it in the Additional CSS box on the site, then press **Save settings**. The change
  shows on the next page you open.
- Leave everything below the line `END OF SETTINGS` alone.

If a setting seems to do nothing, check for a missing semicolon at the end of the line or a
misspelt value: an unknown value is ignored without any error.

## The settings

### Shortcut

| Setting | Default | Choices | What it does |
|---|---|---|---|
| `--ui-profile` | `none` | `none`, `focus`, `dense`, `minimal` | Sets several settings at once. A profile wins over the individual settings it covers, so set it back to `none` to control those yourself. |

| Profile | What it sets |
|---|---|
| `focus` | Sidebar hidden, reading mode on, medium-sized pictures, reactions hidden |
| `dense` | Compact padding, 6-pixel gaps, small pictures |
| `minimal` | Pictures hidden, compact padding, no shadows, flair and reactions hidden |

### Look

| Setting | Default | Choices | What it does |
|---|---|---|---|
| `--ui-theme` | `matcha` | `dracula`, `forest`, `graphite`, `gruvbox`, `matcha`, `rosewood`, `velvet` | The colour theme. Each has a dark and a light version; which one you get follows the site's own sun/moon switch in the top bar. |
| `--ui-corners` | `10px` | `0px` square, `6px` slight, `10px` normal, `16px` round | How rounded cards, buttons, menus and tiles are. Any pixel value works. |
| `--ui-corner-shape` | `round` | `round`, `squircle`, `bevel` | The shape of every corner. `squircle` is the smoother curve used for app icons, most visible with `--ui-corners` at `16px`. `bevel` cuts each corner straight across, which turns pills six-sided and round pictures into diamonds. Needs Chrome 139 or newer; older versions stay round. |
| `--ui-shadows` | `on` | `on`, `off` | Soft shadows under the top bar, menus and pop-ups. |
| `--ui-motion` | `on` | `on`, `off` | Movement. With `on`, one page fades into the next (about a seventh of a second) while the top bar stays put, menus ease in, and folding sections open and close smoothly. If your device is set to reduce motion, none of this happens whatever the setting says. |
| `--ui-custom-accent` | `none` | `none`, or any colour: `#ff8800`, `orange`, `rgb(255 136 0)` | Your own accent colour instead of the theme's, for links, primary buttons, the active tab and your own votes. Where it is used as text it is lightened on dark themes and darkened on light ones so it stays readable, and the text on accent buttons switches between black and white to suit it. |

### Text

| Setting | Default | Choices | What it does |
|---|---|---|---|
| `--ui-font` | `"Adwaita Sans"` | Any font installed on your device, in quotes | The font for everything except code. If the device doesn't have it, Inter is used. |
| `--ui-mono-font` | `"JetBrains Mono"` | Any installed font, in quotes | The font for code blocks and inline code. |
| `--ui-font-weight` | `400` | `400` normal, `500` medium, `600` semi-bold | How thick interface text is: names, menus, buttons, sidebars. Titles and labels that are already bold stay as they are. |
| `--ui-body-font-weight` | `400` | `400` normal, `500` medium, `600` semi-bold | How thick the text of posts and comments is. Bold text inside them stays bolder. |
| `--ui-text-size` | `15px` | `13px` small, `15px` normal, `17px` large, `19px` extra large | Size of ordinary text in posts, comments and the interface. Any pixel value works. |
| `--ui-progress-line` | `on` | `on`, `off` | A thin accent-coloured line across the very top of a post's page that grows as you scroll down, so you can see how far through the post and its comments you are. A page too short to scroll shows no line, and it is not shown when your device is set to reduce motion. |
| `--ui-reading-width` | `65ch` | `55ch` narrow, `65ch` normal, `80ch` wide, `none` full width | The longest a line of text may be in posts and comments. `65ch` comes to roughly 80 letters a line, which is comfortable to read; on narrow columns and deep replies it changes nothing. Pictures, code blocks and tables keep the full width. |

### Layout

| Setting | Default | Choices | What it does |
|---|---|---|---|
| `--ui-page-width` | `1320px` | `960px` narrow, `1140px` medium, `1320px` normal, `1600px` wide, `100%` full width | How wide the page content may get. Only applies on windows at least 1400 pixels wide; smaller windows keep the site's own widths. The Wide tile view always uses the full window. |
| `--ui-spacing` | `12px` | `6px` tight, `12px` normal, `18px` airy | The gap between cards and around the top bar. |
| `--ui-compact` | `off` | `on`, `off` | Less padding inside posts, comments and sidebar cards, so more fits on screen. |
| `--ui-card-feed` | `on` | `on`, `off` | The card layout for the feed: community and author line above the title, media on a darker backdrop, and votes, comments and reactions as rounded pills underneath. `off` goes back to the site's own arrangement inside each card. |
| `--ui-thread-lines` | `on` | `on`, `off` | A vertical line down each level of replies, which lights up along the path to the comment you point at. Also makes the author line and action row under comments more compact. |
| `--ui-sidebar` | `follow` | `follow`, `normal`, `hidden` | `follow` keeps the right-hand column in view while you scroll, `normal` lets it scroll away with the page, `hidden` removes it and gives the feed the full width. Only affects wide screens; on phones the site handles the sidebar itself. |
| `--ui-sidebar-side` | `right` | `right`, `left` | Which side the sidebar sits on, on wide screens. |
| `--ui-zoom` | `1` | `0.9` smaller, `1` normal, `1.1` larger, `1.25` much larger | Scales the whole page, text and pictures together. Any number works. |
| `--ui-reading-mode` | `off` | `on`, `off` | On a post's own page: the sidebar is removed, the post and comments sit in one centred column up to 900 pixels wide, and the text is slightly larger with more room between lines. Feeds are not affected. |

### Pictures and video

| Setting | Default | Choices | What it does |
|---|---|---|---|
| `--ui-media-view` | `full` | `full`, `medium`, `crop`, `small`, `hidden` | How pictures and videos appear in the feed. `full` shows the whole picture in its own shape, as large as the card and the height cap allow. `medium` also shows the whole picture, but no wider than 512 pixels (the site's own size). `crop` cuts every picture to the same wide 16:9 frame for an even-looking feed. `small` shows thumbnail-sized pictures, at most 180 pixels tall. `hidden` leaves only titles; pictures that are hidden are not downloaded. |
| `--ui-image-cap` | `70vh` | `40vh` short, `70vh` normal, `100vh` full screen | The tallest a picture or video may be, in the feed and on a post's own page, and the tallest a gallery strip may be. `vh` means percent of the window height. |
| `--ui-gallery` | `slide` | `slide`, `grid` | How a post with several pictures looks on its own page. `slide` lines the pictures up side by side, each in its own shape, in a strip you slide sideways, with previous/next buttons and a dot per picture. `grid` keeps the site's square tiles. |

A single picture or video is always centred in its card. Clicking a picture still opens
the full-size version, as before.

Two limits come from the site, not from this stylesheet:

- In the **feed**, the site sends one combined picture for a multi-picture post, so the
  strip can only appear on the post's own page. The feed shows a small label with the
  number of pictures instead.
- The gallery strip uses the site's 512-pixel previews, so its height stops at 512 pixels
  however high the cap is set.

### Feed

| Setting | Default | Choices | What it does |
|---|---|---|---|
| `--ui-dim-read` | `on` | `on`, `off` | Titles of posts you have already opened turn grey. Browsers only allow a visited link to change colour, so only the title dims, and it resets if you clear your browsing history. |
| `--ui-skip-offscreen` | `on` | `on`, `off` | Posts outside the visible part of the feed aren't laid out until you scroll near them, which makes long feeds lighter. Turn it off if the scrollbar jumps while scrolling. It is never applied to comment threads. |
| `--ui-timestamps` | `relative` | `relative`, `both`, `exact` | `relative` is the site's own "3 hours ago". `both` adds the date and time after it, and `exact` shows only the date and time, as `2026-12-02 12:48`. The time is in UTC, not your local time, because that is how the site stores it. |
| `--ui-nsfw` | `show` | `show`, `blur`, `hide`, `only` | What happens to posts marked NSFW in the feed. `blur` blurs their pictures and videos until you point at them (or reach them with the Tab key). `hide` removes those posts. `only` removes every post that is not marked NSFW. Tile view is not affected, because tiles carry no NSFW mark. |
| `--ui-emoji-picker` | `compact` | `compact`, `site` | How the "React with an emoji" picker looks. `compact` makes it a small panel at the bottom of the window (a full-width sheet on phones, checked at 375 pixels wide) with the page behind it left undimmed, the categories on one line, and a tighter grid in the theme's colours. `site` keeps the site's own centred pop-up. The picker cannot open under the button you pressed, and the emoji still take a second or two to arrive, because the site downloads the list each time. Meanwhile the panel opens at its full size at once, with faint dots where the emoji will be, so nothing jumps when they arrive. |
| `--ui-lurk` | `off` | `on`, `off` | Vote buttons are greyed and cannot be pressed, so you never vote by accident. |

### Hide things

All of these are `off` by default; set one to `on` to hide that thing.

| Setting | What it hides |
|---|---|
| `--ui-hide-ai` | Posts marked as AI-generated |
| `--ui-hide-bots` | Posts from bot accounts |
| `--ui-hide-flair` | Flair on posts and next to names (the original-poster mark stays) |
| `--ui-hide-reactions` | Emoji reactions and the button that adds one |
| `--ui-hide-custom-emoji` | The "custom" tab in the emoji picker, which holds thousands of small pictures |
| `--ui-hide-donate` | The Donate link in the top bar |
| `--ui-hide-sidebar-lists` | New communities, Active communities and New instances in the home sidebar |
| `--ui-hide-events` | Upcoming events in the home sidebar |
| `--ui-hide-tags` | Recent tags in the home sidebar |

Hidden posts are still downloaded; they are only not shown. A feed page can look short if
many of its posts are hidden.

## Good to know

- **Browser support.** The theme choice and the on/off switches rely on a CSS feature
  (style queries) that Chrome and other Chrome-based browsers support. A browser without it
  shows the Matcha colours with the switchable extras off.
- **Dark and light.** These are not a setting here; use the site's sun/moon switch. In the
  file, each theme is one block and each colour is written once as
  `light-dark(light version, dark version)`. In light mode, plain checkboxes and other
  controls drawn by the browser now follow the light theme even if your device is set to dark.
- **Readability.** Text colours were checked against a 4.5:1 contrast ratio on every theme
  in both dark and light, and ten very different custom accent colours were checked the
  same way on all of them. Flair colours that communities choose for themselves are left as
  they are and may not meet it.
- **Site updates.** The stylesheet targets PieFed's current page structure. If the site
  changes its layout, parts of it may stop applying until the stylesheet is updated.
- **Always on.** Two small things have no setting: room for the scrollbar is kept on every
  page so the layout doesn't shift between short and long pages, and text boxes the site
  doesn't already resize itself (such as the Additional CSS box) grow with their content
  up to 70 percent of the window height.
- **Scroll cues.** On wide windows the top bar's shadow appears only once the page has
  scrolled under it. The gallery strip fades at whichever edge still has pictures beyond
  it. Both need Chrome 133 or newer; older versions keep the shadow on all the time.
- **Tile view.** Pointing at a tile, or reaching it with the Tab key, outlines it in the
  accent colour and opens its caption to show the whole title (up to four lines). The site
  does not mark multi-picture posts on tiles, so they carry no picture count.
- **Printing.** A printed page has only the content: dark text on white, with the top bar,
  sidebar, buttons and reply boxes left out, a gallery laid out as rows, and web addresses
  written after links in a post. This was checked on screen with the print rules switched
  on, not on paper.
- **Keyboard use.** Every control shows the same focus ring when reached with the Tab key,
  no button or control is smaller than 24 pixels, the Tab key moves through a feed card in
  the order you see it, and a control you Tab to is never left hidden under the top bar.
- **Page fade.** It only shows once the stylesheet is saved on the site, because both the
  page you leave and the page you arrive at have to carry it. It needs Chrome 137 or newer.
- **Newer features.** The gallery's buttons and dots, and the space kept for pictures before
  they load, need Chrome 135 or newer. Older versions still get the sliding strip; they
  just lack the buttons and dots.
- **What was tested.** Chrome 158 at desktop widths across 26 pages, by keyboard on the
  feed, the menus and a multi-picture post, and twelve page types at phone size (375
  pixels, with touch emulation and the site's own scripts running). It has not been tried
  on a real phone; `IMPROVEMENT-PLAN.md` has a five-minute checklist for that.

## Version

This is version 1.1.2. The version is written on the first line of both stylesheets, so
you can tell which one you have pasted into the site.

## Support

uQfed is free. If you like it, you can [buy me a coffee on Ko-fi](https://ko-fi.com/U5R225QZH3).

## Checking a page

`tools/smoke-test.js` looks for common problems on whatever page you are on. Open the
browser's console (F12, then **Console**), paste in the whole file and press Enter. It
reports sideways scrolling, elements sticking out past the window edge, text that is too
faint to read, buttons that are too small to hit, pictures that failed to load, and parts
still showing a white background on a dark theme. It only reads the page; it clicks and
changes nothing.
