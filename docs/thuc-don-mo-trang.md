# Opening the menu page

Do this only when all three are true:

- `thuc-don/drinks.js` holds the drinks, prices and six answers the owner confirmed (`docs/thuc-don-can-dien.md`). Leave out a drink the owner did not answer about. `EXTRAS` must name the topping group exactly as written in the list, or be `[]` when toppings are not sold alone.
- The owner has seen and approved the final wording, the six answers included.
- The owner has said to open the page.

`node --test tests/thuc-don.test.mjs` prints what is still missing. The page itself shows no drinks and no answers until nothing is.
All five changes below go in one commit. The test fails if only some are made, or if anything is still missing.

The same rule holds after opening: one drink with `price: null` or `sold: null` closes the whole list, and the test fails. Add a new drink only once its price is confirmed.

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
from: "source": "/((?!(?:choi|goi-nuoc|nha-co-con|soon|doc-gi|
to:   "source": "/((?!(?:choi|goi-nuoc|nha-co-con|soon|thuc-don|doc-gi|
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
