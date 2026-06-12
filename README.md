# Font Preview Pages

A small static GitHub Pages tool for previewing Japanese text with different font settings.

## Files

- `index.html` is the editor page.
- `preview.html` is the display-only page.
- `js/query.js` handles query parsing, validation, and preview URL generation.
- `styles.css` contains the shared responsive styling.

## Usage

Open `index.html`, adjust the text and style controls, then use **Open**, **Copy**, or **ポップアップで開く** to view or share the generated `preview.html` URL. The popup action opens the same generated URL in a separate resizable browser window.

Supported query parameters:

- `text`: preview text
- `font`: font family, for example `Hiragino Maru Gothic Pro`
- `size`: font size in pixels
- `weight`: numeric font weight
- `color`: text color as a hex value
- `bg`: background color as a hex value
- `align`: `left`, `center`, or `right`
- `lineHeight`: numeric line height
- `letterSpacing`: letter spacing in `em`
- `marquee`: `1` to enable marquee, `0` to keep fixed layout
- `marqueeDuration`: marquee loop duration in seconds

## Example URLs

```text
preview.html?text=%E3%81%93%E3%82%93%E3%81%AB%E3%81%A1%E3%81%AF&font=Hiragino+Maru+Gothic+Pro&size=88&weight=400&color=%23111827&bg=%23f8fafc&align=center&lineHeight=1.2&letterSpacing=0&marquee=0&marqueeDuration=12
```

```text
preview.html?text=%E9%95%B7%E3%81%84%E6%96%87%E7%AB%A0%E3%81%8C%E5%8F%B3%E3%81%8B%E3%82%89%E3%82%B9%E3%83%A9%E3%82%A4%E3%83%89%E3%82%A4%E3%83%B3%E3%81%97%E3%81%A6%E3%81%9D%E3%81%AE%E3%81%BE%E3%81%BE%E5%B7%A6%E3%81%B8%E6%B5%81%E3%82%8C%E3%81%A6%E3%81%84%E3%81%8F%E3%83%86%E3%82%B9%E3%83%88&font=Hiragino+Sans&size=96&weight=700&color=%23ffffff&bg=%230f172a&align=left&lineHeight=1.1&letterSpacing=0.02&marquee=1&marqueeDuration=10
```

```text
preview.html?text=%E6%98%A5%E3%81%AE%E6%B5%B7%0A%E3%81%B2%E3%81%AD%E3%82%82%E3%81%99%E3%81%AE%E3%81%9F%E3%82%8A&font=Yu+Mincho&size=76&weight=500&color=%23252525&bg=%23fff7ed&align=left&lineHeight=1.45&letterSpacing=0.03&marquee=0&marqueeDuration=12
```

## Local Check

Run a static server from this directory:

```sh
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000/
http://localhost:8000/preview.html
```
