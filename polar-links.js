// Tron Labs: the ONE place to edit checkout links.
// For each product, paste its Polar Checkout Link URL
// (Polar dashboard → Products → Checkout Links → copy link).
// While a value is still PASTE_POLAR_LINK_HERE, that product shows a grey "Link not set" button
// and the browser console lists it. Prices shown on the site live in index.html (products list);
// keep them equal to the prices in Polar.
window.POLAR_LINKS = {
  'test':      'https://buy.polar.sh/polar_cl_ViaSNwFBkq71fUAEcnrahAx6zBPoCvhlfozl63QWpPC', // hidden test product (7 000 so'm), open /#test
  'yt-kit':    'https://buy.polar.sh/polar_cl_lYIsP05gPhl2BtLYdLwdaUcJkdxGXTj7qyCVY3TmLHc', // Faceless YouTube Shorts kit ($9.99)
  'sk-tg':     'PASTE_POLAR_LINK_HERE', // Telegram bot builder skill ($19)
  'sk-ig':     'PASTE_POLAR_LINK_HERE', // Instagram content planner skill ($15)
  'sk-seo':    'PASTE_POLAR_LINK_HERE', // SEO article writer skill ($17)
  'pdf-money': 'PASTE_POLAR_LINK_HERE', // Earn with ChatGPT: a 30-day plan ($9)
  'pdf-mj':    'PASTE_POLAR_LINK_HERE', // The Midjourney handbook ($12)
  'pdf-biz':   'PASTE_POLAR_LINK_HERE', // Automate your business with AI ($8)
  'pr-mkt':    'PASTE_POLAR_LINK_HERE', // 500+ marketing prompts ($10)
  'pr-img':    'PASTE_POLAR_LINK_HERE', // Image generation prompt pack ($12)
  'pr-video':  'PASTE_POLAR_LINK_HERE'  // Reels and Shorts script prompts ($7)
};

// false: Buy opens Polar's checkout page straight away (fast, works now).
// true: Buy opens the checkout on top of this page. Turn it on ONLY after adding
// shodmonkhujayev.github.io in Polar → Settings → Embedding, or buyers wait and get redirected.
window.POLAR_OVERLAY = false;

// Shown in the trust block, footer and thank-you page. Hidden until it is a real address.
window.SUPPORT_EMAIL = 'PASTE_SUPPORT_EMAIL_HERE';
