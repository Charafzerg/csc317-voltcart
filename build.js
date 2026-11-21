// compiles the pug templates in /views into plain html files in /public
// run with: npm run build
const pug = require('pug');
const fs = require('fs');
const path = require('path');
const { products, categories } = require('./data/products');
const { team, faqs } = require('./data/site');

const PER_PAGE = 8;
const bySlug = slug => products.find(p => p.slug === slug);

// fake cart used on cart / checkout / confirmation
const cartItems = [bySlug('airwave-wireless-earbuds'), bySlug('powerbank-20-000-mah')];
const subtotal = cartItems.reduce((sum, p) => sum + p.price, 0);
const tax = subtotal * 0.08625; // SF sales tax
const totals = {
  subtotal: subtotal.toFixed(2),
  tax: tax.toFixed(2),
  total: (subtotal + tax).toFixed(2)
};

function render(view, outFile, locals) {
  // base = how many folders deep the page is, so links work from any folder
  const depth = outFile.split('/').length - 1;
  const base = '../'.repeat(depth);
  const html = pug.renderFile(path.join(__dirname, 'views/pages', view + '.pug'), {
    pretty: true,
    base,
    categories,
    ...locals
  });
  const dest = path.join(__dirname, 'public', outFile);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
  console.log('built', outFile);
}

// home
render('home', 'index.html', {
  title: 'Home', active: 'home',
  featured: ['airwave-wireless-earbuds', 'fitpulse-smartwatch', 'mechtype-rgb-keyboard', 'powerbank-20-000-mah'].map(bySlug)
});

// shop pages: shop/index.html, shop/page-2.html, shop/page-3.html
const pages = Math.ceil(products.length / PER_PAGE);
for (let page = 1; page <= pages; page++) {
  const start = (page - 1) * PER_PAGE;
  const file = page === 1 ? 'shop/index.html' : 'shop/page-' + page + '.html';
  render('shop', file, {
    title: 'Shop', active: 'shop', heading: 'All Products',
    items: products.slice(start, start + PER_PAGE),
    from: start + 1, to: Math.min(start + PER_PAGE, products.length), total: products.length,
    page, pages,
    pageLink: n => (n === 1 ? 'index.html' : 'page-' + n + '.html')
  });
}

// one page per category: shop/category/audio.html etc
categories.forEach(c => {
  const items = products.filter(p => p.category === c.slug);
  render('shop', 'shop/category/' + c.slug + '.html', {
    title: c.name, active: 'shop', heading: c.name, currentCategory: c,
    items, from: 1, to: items.length, total: items.length, page: 1, pages: 1
  });
});

// product details pages: products/<slug>.html
products.forEach(p => {
  let related = products.filter(r => r.category === p.category && r.slug !== p.slug);
  // fill up to 4 with other products if the category is small
  products.forEach(r => {
    if (related.length < 4 && r.slug !== p.slug && !related.includes(r)) related.push(r);
  });
  render('product', 'products/' + p.slug + '.html', {
    title: p.name, active: 'shop', p, related: related.slice(0, 4)
  });
});

render('deals', 'deals.html', { title: 'Deals', active: 'deals', items: products.filter(p => p.oldPrice) });

const query = 'charger';
render('search', 'search.html', {
  title: 'Search Results', query,
  results: products.filter(p => p.category === 'charging')
});

render('cart', 'cart.html', { title: 'Your Cart', cartItems, totals });
render('checkout', 'checkout.html', { title: 'Checkout', cartItems, totals });
render('order-confirmation', 'order-confirmation.html', { title: 'Order Confirmed', cartItems, totals, loggedIn: true });

render('login', 'account/login.html', { title: 'Login / Register' });
render('profile', 'account/profile.html', {
  title: 'My Profile', loggedIn: true,
  wishlist: ['studiomax-over-ear-headphones', 'fitpulse-smartwatch', '1tb-portable-ssd', 'propad-wireless-game-controller'].map(bySlug)
});

render('about', 'about.html', { title: 'About Us', active: 'about', team });
render('faq', 'faq.html', { title: 'FAQ', active: 'faq', faqs });
