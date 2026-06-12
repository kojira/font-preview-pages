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

## Example URLs

```text
preview.html?text=%E3%81%93%E3%82%93%E3%81%AB%E3%81%A1%E3%81%AF&font=Hiragino+Maru+Gothic+Pro&size=88&weight=400&color=%23111827&bg=%23f8fafc&align=center&lineHeight=1.2&letterSpacing=0
```

```text
preview.html?text=%E6%98%A5%E3%81%AE%E6%B5%B7%0A%E3%81%B2%E3%81%AD%E3%82%82%E3%81%99%E3%81%AE%E3%81%9F%E3%82%8A&font=Yu+Mincho&size=76&weight=500&color=%23252525&bg=%23fff7ed&align=left&lineHeight=1.45&letterSpacing=0.03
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
