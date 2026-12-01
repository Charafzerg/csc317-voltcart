# VoltCart - CSC 317 Term Project

VoltCart is an online store for affordable tech gadgets (earbuds, chargers, keyboards, smart home stuff and more).

## Part 2 - HTML/CSS with Pug templates

- `views/` - Pug templates (layout, header/footer partials, mixins, and one template per page)
- `data/` - product list (24 products) and site text used by the templates
- `build.js` - compiles the Pug templates into plain HTML inside `public/`
- `public/` - the finished site (HTML, CSS, images)

```
public/
  index.html                 home / storefront
  deals.html, search.html, cart.html, checkout.html, order-confirmation.html, about.html, faq.html
  shop/index.html, page-2.html, page-3.html     all products (8 per page)
  shop/category/<category>.html                 products filtered by category
  products/<product-name>.html                  one page per product (24)
  account/login.html, account/profile.html
  css/style.css
  images/products, images/team, images/banners
```

## Run it

```
npm install
npm run build    # pug -> public/*.html
npm start        # http://localhost:3000
```

You can also just open `public/index.html` in the browser, all links are relative.
The only "JS-like" parts (mobile menu, product tabs, FAQ accordion) are done with plain HTML/CSS.

## Team

- Elmahdi Zergoune - Pug templates, page structure
- Abdul Samee Khan - Design sketches, CSS
