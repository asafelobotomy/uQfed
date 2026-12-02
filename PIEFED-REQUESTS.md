# Requests for PieFed

Things this stylesheet cannot do on its own, written up so they can be filed with the
PieFed project (its issue tracker is at `codeberg.org/rimu/pyfedi`). Nothing here has been
filed yet. Each one is self-contained, so they can be posted one at a time.

They were seen on a PieFed site in December 2026, in Chrome 158, with the Amethyst theme.

## Bugs

### 1. Multi-picture posts write `width="None" height="None"` on the feed picture

**Where:** the feed, on a post with more than one picture (`.post_gallery > a > img`).

**What happens:** the combined preview picture carries the literal text `None` in its
`width` and `height` attributes. Single-picture posts carry real numbers.

**Why it matters:** the browser cannot keep space for the picture before it loads, so the
feed jumps as pictures arrive, and any CSS that reads the attributes gets nothing usable.

**Suggested fix:** write the real pixel size of the combined picture, or leave the
attributes out when the size is not known.

### 2. The communities table is wider than the page at medium widths

**Where:** `/communities`, with the window between about 770 and 1050 pixels wide.

**What happens:** the table sticks out about 110 pixels past the right edge and the whole
page scrolls sideways.

**Suggested fix:** let the table's wrapper scroll on its own
(`overflow-x: auto` on the `table-responsive` wrapper at every width, not only below one
breakpoint).

### 3. Videos and embedded players have no declared size

**Where:** the feed and post pages (`video.responsive-video`, and the `iframe` embeds).

**What happens:** the `video` element has no `width` and `height`, so it takes up no room
until its data arrives and then pushes everything below it down.

**Suggested fix:** write the video's pixel size into `width` and `height`, as is already
done for pictures.

## Features

### 4. Put every picture of a multi-picture post into the feed markup

**Now:** the feed shows one combined collage picture; the other pictures are present only
as empty links (`a.hidden_gallery_image`).

**Request:** include an `img` (lazy-loaded, with its width and height) for each picture.
A stylesheet could then show a sliding strip in the feed, the way it already can on the
post's own page. Themes that prefer the collage can keep hiding the extra pictures.

### 5. Offer a larger, uncropped preview for gallery pictures

**Now:** on a post's page, gallery pictures are 512-pixel previews cropped to a square
(`img.gallery-thumbnail`). The full picture only appears after a click.

**Request:** an uncropped preview at a larger size (for example 1024 pixels on the long
side), or a `srcset` that lists both. Tall and wide pictures would then show in their own
shape without loading the original.

### 6. Let a display choice be changed from the page

**Now:** Additional CSS can offer options (theme colours, how large pictures are), but the
only way to change one is to edit the text in the settings page and save.

**Request:** either of these would do it:

- a few user-chosen values that PieFed writes onto the `html` element as `data-` attributes
  (for example a free-text "style options" field), which a stylesheet can react to; or
- built-in settings for media size in the feed (full, medium, cropped, small, hidden).

### 7. Remember read posts on the account

**Now:** a stylesheet can only grey out a post you have opened by using the browser's
visited-link colour, which is per browser and is lost when history is cleared.

**Request:** a class such as `read` on feed posts the signed-in user has opened, so read
posts look the same on every device.

### 8. Make the emoji reaction picker lighter

**Now:** every time the picker opens, the page downloads its whole contents again. On one
site that was 381 KB and about two seconds, holding roughly 32,000 elements, of which
about 15,700 are custom-emoji pictures that all start loading at once.

**Request:**

- load the custom emoji only when the "custom" tab is opened;
- add `loading="lazy"` to the custom-emoji pictures;
- keep the picker's contents after the first open instead of fetching them again. The
  list is requested from a separate address for each post (`/post/<id>/emoji_list`) although
  the reply is the same for every post, and it is sent with
  `Cache-Control: no-store, no-cache`, so the browser may not reuse it. One shared address
  with a cache lifetime would let the browser keep it. Measured over four opens: 381 KB
  compressed (3.9 MB unpacked), 0.6 to 1.3 seconds waiting for the server and about
  0.4 seconds downloading;
- mark the button that opened the picker (for example with `aria-expanded="true"`), so a
  theme can place the picker next to it.

