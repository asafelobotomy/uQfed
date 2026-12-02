# Improvement plan

Where the theme stands after the media update, what the test pass found, and what is worth
doing next. Items are ordered by value for effort within each section.

## What changed in this round

- **Media view setting** (`--ui-media-view`): `full` (default), `medium`, `crop`, `small`, `hidden`.
- **Sliding gallery** (`--ui-gallery`) on the pages of multi-picture posts, with previous/next
  buttons and a dot per picture, all in CSS.
- **Single pictures and videos are centred** in their card, in the feed and on post pages.
- **Space is kept for pictures before they load**, so the feed no longer jumps as they arrive.
- **Wide tables scroll inside their own box.** The communities list used to push the whole
  page about 110 pixels sideways on windows between roughly 770 and 1050 pixels wide. This
  happens on the site without the theme too.
- `tools/build.py` and `tools/smoke-test.js` added.

## Test pass

Run in Chrome 158 with the new stylesheet applied to the live pages.

| Check | Scope | Result |
|---|---|---|
| Sideways scrolling, elements past the window edge | 26 pages | One failure (communities table), fixed |
| Text contrast, 4.5:1 | 26 pages in Matcha dark; feed, gallery post and settings in Matcha, Gruvbox and Dracula, dark and light | Pass. Only community-chosen flair colours and switched-off checkboxes fall below, and both are outside the theme's control |
| Light surfaces left on a dark theme | 26 pages | None |
| Broken pictures | 26 pages | One remote thumbnail that failed to load |
| Controls under 24 x 24 pixels | 26 pages | A small bordered link on each notification row (15 x 19) and collapsed section headings in the sidebar (22 tall). See "Next" below |
| Media views | feed, all five values, pictures, videos, embeds, multi-picture posts | Pass |
| Gallery strip | post page at desktop width and in a 390-pixel frame | Pass: slides, buttons, dots, no sideways page scroll |
| Centring | feed and post pages, five media kinds | Pass (within 4 pixels) |
| Top-bar menus | Communities, Explore, Account | Open inside the window, themed |
| Compact file equals readable file | all 162 rules | Identical apart from spacing |

Not covered, and why:

- **Voting, posting, replying, subscribing, messaging.** These change the account, so they
  were not exercised. Their buttons and forms were checked for appearance only.
- **Keyboard-only use and screen readers.** Not tested.
- **A real phone.** Only a 390-pixel frame without the site's scripts.
- **Firefox and Safari.** Out of scope so far; they get Matcha with the switchable extras off.

## Modern CSS: what is used and what is worth adding

Every feature below is supported by the Chrome version tested.

In use now:

| Feature | Used for |
|---|---|
| Style container queries | Theme choice and every on/off setting |
| `color-mix()` | Readable text versions of each colour |
| `:has()` | Feed rows, picture-count label, embedded players |
| `content-visibility` | Skipping off-screen posts |
| Typed `attr()` | Keeping a picture's space before it loads |
| `::scroll-button()`, `::scroll-marker`, anchor positioning | Gallery buttons and dots |
| Scroll snap, CSS counters | Gallery strip, picture count |

Worth adding, best first:

1. **One-line custom accent.** Relative colour syntax (`rgb(from var(--ui-accent) r g b / 0.2)`)
   removes the need for the second "red, green, blue" line, and `contrast-color()` can pick
   the text colour on accent buttons. The custom accent becomes one setting like the rest.
2. **`reading-flow` on feed cards.** The card feed moves the community line above the title
   visually; the Tab key still follows the original order. `reading-flow` makes the two agree.
3. **Page transitions** (`@view-transition { navigation: auto; }`). A short cross-fade
   between pages makes navigation feel quicker. Needs a check against the site's partial
   page updates, and must be switched off under "reduce motion".
4. **`field-sizing: content`** so the comment and post boxes grow as you type.
5. **`scrollbar-gutter: stable`** so the layout does not shift between short and long pages.
6. **Animated open/close** for menus, dialogs and collapsible sections (`@starting-style`,
   `transition-behavior: allow-discrete`, `interpolate-size`, `::details-content`).
7. **`scroll-state()` queries.** Shadow under the top bar only once the page is scrolled;
   faded edges on the gallery strip only on the side that has more pictures.
8. **Scroll-driven animation.** A thin reading-progress line on long posts.
9. **`if()` and `light-dark()`** to fold the setting and dark/light blocks together. No
   visible change; an estimated 10 to 20 percent smaller file. Do this last, since it
   touches every section.
10. **`corner-shape`** as a new setting (rounded, squircle, bevelled) and **`text-box-trim`**
    for exact vertical centring in pills. Cosmetic.

Not available yet: native masonry (`grid-lanes`). The tile view stays on the site's script.

## Next, within the stylesheet

1. **Bigger hit areas** for the small link on notification rows and the sidebar section headings
   (padding only, no visual change).
2. **Media view on post pages.** Apply the height cap to a single picture or video on its
   own page; a tall picture currently runs well past the window.
3. **Tile view polish.** Hover state, caption legibility, picture-count label on tiles.
4. **Comment reading width.** Cap comment text at about 75 characters per line on wide
   pages; a setting, default on.
5. **Focus outlines.** One consistent, visible outline for keyboard users on every control.
6. **Print and "reduce motion" passes.**
7. **Other PieFed instances.** The selectors are PieFed's, not this site's, so the theme
   should work elsewhere; it needs a test on one other instance and a neutral file name.

## What a stylesheet cannot do

These need a change in PieFed itself. A user script could do some of them, but that was decided against (see step 6 below); each one is written up as a request in `PIEFED-REQUESTS.md`.

| Limit | Why | Fix |
|---|---|---|
| Gallery strip in the feed | The feed carries one combined picture; the others are links without pictures | PieFed: put the pictures in the feed markup |
| Sharp pictures in the strip | Post pages use 512-pixel square-cropped previews | PieFed: offer a larger preview |
| Switching theme or media view from the page | CSS cannot store a choice | PieFed: let a display choice be set from the page |
| Space kept for videos | Videos carry no width and height | PieFed: add them |
| Remembering read posts across devices | Visited-link colouring is per browser | PieFed setting |

Worth reporting to PieFed (also in `PIEFED-REQUESTS.md`):

- Multi-picture posts write `width="None" height="None"` on the feed picture.
- The communities table overflows the page between about 770 and 1050 pixels.
- Videos and embedded players have no declared size, so the page shifts as they load.

## Order of work

1. ~~One-line custom accent, bigger hit areas, focus outlines.~~ Done: `--ui-custom-accent` is one setting, checked with ten colours on all fourteen theme variants (140 combinations, lowest text contrast 4.9:1); the two undersized controls are now 28 and 30 pixels; focus rings are no longer cut off anywhere on the nine pages checked (about 2,900 controls).
2. ~~Post-page media cap, comment reading width, `field-sizing`, `scrollbar-gutter`.~~ Done: pictures and videos on post pages obey `--ui-image-cap`; `--ui-reading-width` (default `65ch`) limits lines of text in posts and comments; the scrollbar's room is always kept. `field-sizing` turned out to matter less than expected, because the site already resizes its comment and post boxes with a script; it now covers the remaining text boxes only.
3. ~~Page transitions and animated open/close, behind one "motion" setting.~~ Done as `--ui-motion`: pages cross-fade in 150 ms with the top bar held still, menus ease in, folding sections animate. Menus only animate opening, not closing, because the site's script drops a menu's position the moment it closes. The page fade was verified on local copies of two real pages with the site's scripts removed; after saving (2026-12-02) Chrome reported a page transition starting on a live navigation from the home feed to the communities list, with the top bar held as its own layer.
4. ~~Keyboard and phone test pass.~~ Done as far as it can be without a phone in hand; see "Keyboard and phone pass" below.
5. ~~`if()` / `light-dark()` rewrite for size.~~ Done, with a smaller gain than estimated: the compact file went from 42,442 to 40,290 bytes (5 percent, not the 10 to 20 guessed), the readable file from 2,079 to 1,875 lines. Each theme is now one block with `light-dark()` instead of a dark block and a light block; the duplicate Matcha block and the per-theme mixing percentages are gone. Verified against the previous version: 272 theme colours and about a million computed colours on six pages match to within 1 part in 255, except browser-drawn checkboxes in light mode, which now correctly follow the light theme. `if()` was not applied to the on/off settings: each would need its condition repeated on every property it touches, which makes the file larger and harder to read than the current blocks.
6. ~~Decide on a user script for the feed gallery and in-page setting buttons.~~ Decided on 2026-12-02: no user script; this stays a stylesheet only, with nothing extra to install or maintain. The feed gallery, sharper gallery pictures and in-page settings are written up as requests for PieFed in `PIEFED-REQUESTS.md`, together with the three bugs above. None has been filed yet.

## Optional extras (2026-12-02)

Done after the six steps, from the lists above:

| Extra | Result |
|---|---|
| Tile view polish | Accent outline and a caption that opens to the full title on hover or keyboard focus; caption text slightly smaller and bolder on a blurred bar. No picture-count label: tiles carry nothing that marks a multi-picture post |
| `scroll-state()` queries | Top-bar shadow only once the page has scrolled under it (wide windows); gallery strip fades on the side that has more pictures |
| Reading-progress line | New setting `--ui-progress-line`, on post pages only |
| `corner-shape` | New setting `--ui-corner-shape`: round, squircle, bevel |
| `text-box-trim` in pills | Not done: it changes pill heights, which would undo the 24-pixel hit-area guarantee, and no off-centre text was found to fix |
| Print pass | Print rules added; checked on screen by switching the print rules on, not on paper |
| Other PieFed instances | Applied cleanly on piefed.social, logged out, on its default theme: home feed, a community page and a post with 82 comments, no sideways scrolling. Not checked there: logged-in pages, the settings pages, tile view. Files renamed to `uQfed.css` and `uQfed.min.css` |
| "Reduce motion" pass | Not done as a separate pass; the new animations are switched off under it |

## Ideas taken from the readit extension (2026-12-02)

readit is a browser extension for Reddit. Eight of its features could be done as plain settings here:

| readit feature | Setting here |
|---|---|
| Hide noise | `--ui-hide-flair`, `--ui-hide-reactions`, `--ui-hide-donate`, `--ui-hide-sidebar-lists`, `--ui-hide-events`, `--ui-hide-tags` |
| Lurker mode | `--ui-lurk` |
| Reading mode | `--ui-reading-mode` |
| Absolute timestamps | `--ui-timestamps` (UTC only; the site's tooltip is the source) |
| Quiet NSFW, only NSFW | `--ui-nsfw`, plus `--ui-hide-ai` and `--ui-hide-bots` |
| Font weight | `--ui-font-weight`, `--ui-body-font-weight` |
| Layout slots | `--ui-sidebar-side`, `--ui-zoom` (no drag-to-resize) |
| Profiles | `--ui-profile`: focus, dense, minimal |

Checked on the live home feed and a post page: every setting does what it says, no sideways scrolling, and with everything at its default the page is identical to the previous version (747 elements compared by position, size, colours and weight).

Not possible in a stylesheet: saved library, canned replies, mod macros and usernotes, remembered comment sort, keyword filters on titles, clean share links, open in new tab, post pop-out, keyboard navigation, drag-to-resize layout, the in-page settings studio.

Possible only as hand-written rules, not settings: hiding posts by community or user name, and labels after a user's name.

## Keyboard and phone pass

Keyboard, on the live site:

| Check | Result |
|---|---|
| Tab order inside a feed card | Was wrong: thumbnail and title came before the community line, comments before votes. Fixed with `reading-flow`; the order now matches what is on screen |
| Focused control hidden under the top bar | None in 40 stops; `scroll-padding-top` added as a safeguard |
| Top-bar menus | Enter opens, Down arrow moves into the menu, the ring shows on the item, Escape closes and returns focus to the button |
| Gallery strip | Reachable: Tab lands on the dots, arrow keys change picture, and tabbing through the pictures slides each into view. The dots now show the standard ring |
| Gallery next/previous buttons | Not confirmed by keyboard: Tab went from the post's author straight to the dots. Mouse and touch work |

Found but not fixable in CSS: the "..." options link on each post has no name for screen
readers. Worth reporting to PieFed.

Phone size (375 x 812, touch emulation, site scripts running, on copies of twelve real pages):

| Check | Result |
|---|---|
| Sideways scrolling, elements past the edge | None on any of the twelve |
| Text contrast | Pass; community-chosen flair only |
| Controls under 24 pixels | None; action pills are 34 to 44 pixels tall |
| Bottom tab bar covering the end of the page | No; the site leaves 72 pixels of room |
| Gallery strip | Slides fill the width, next button and dots show |

Still to do on a real phone (about five minutes), because emulation cannot show it:

1. Swipe the gallery strip: it should glide and settle on a picture, not fight the page scroll.
2. Scroll a long feed fast: watch for blank cards or jumps (if so, set `--ui-skip-offscreen: off`).
3. Tap the vote, comment and "..." pills with a thumb: no mis-taps.
4. Open the top-right menu and a post's "..." menu: both fit the screen.
5. Rotate to landscape on a post with a tall picture: the picture should fit the height.
6. Type a comment: the keyboard should not hide the box or the send button.
