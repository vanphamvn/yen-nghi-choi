# Opening the menu page

Do this only after the owner has confirmed drinks and prices, and they are in `thuc-don/drinks.js`.
All five changes go in one commit. `tests/thuc-don.test.mjs` fails if only some are made, or if the menu is still empty.

**1. `thuc-don/index.html`: delete this line**

```html
<meta name="robots" content="noindex, nofollow">
```

**2. `index.html`: add as the first link inside `<div class="more">`**

```html
          <a class="letter" href="/thuc-don/">Thực đơn</a>
```

**3. `sitemap.xml`: add after the `/soon/` line**

```xml
  <url><loc>https://yencafeday.com/thuc-don/</loc></url>
```

**4. `robots.txt`: add after `Allow: /ve-mai/`, in the Googlebot block**

```text
Allow: /thuc-don/
```

**5. `vercel.json`: in the rule that sends `X-Robots-Tag`, add `thuc-don` to the open pages**

```text
from: "source": "/((?!(?:choi|soon|doc-gi|
to:   "source": "/((?!(?:choi|soon|thuc-don|doc-gi|
```

Netlify needs no change: that copy stays out of Google.

**Check before pushing**

```bash
node --test tests/thuc-don.test.mjs tests/search-pages.test.mjs tests/homepage-open.test.mjs
```

```bash
node_modules/.bin/playwright test -c playwright.thuc-don.config.mjs
```

After deploying, open https://yencafeday.com/thuc-don/ and check the prices against the owner's list.
