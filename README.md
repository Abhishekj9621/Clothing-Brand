# Anarkali Luxe — Shopify Theme

A premium, Online Store 2.0 Shopify theme for women's ethnic fashion brands (Anarkali kurtas, Indian wear). Editorial aesthetic, fully customizable through the Theme Editor, mobile-first, and conversion-focused.

## Highlights
- **Online Store 2.0** — JSON templates, section groups, fully drag-and-drop customizable.
- **Modular sections** — Hero, featured collections, product carousels, editorial, lookbook, testimonials, Instagram feed, newsletter, rich text, image+text, featured product.
- **Premium product page** — Multi-image gallery + thumbnails, variant swatches, accordion, trust badges, sticky mobile add-to-cart, structured data for SEO, related products.
- **Full collection page** — Filters (incl. price range), sort, configurable grid columns, mobile filter drawer.
- **Cart drawer** with free-shipping progress bar + dedicated cart page.
- **Quick view + size guide** modals.
- **Wishlist** (UI-only via localStorage).
- **AJAX cart** updates with section rendering API.
- **Customer accounts** — login, register, account dashboard, orders, addresses, password reset, account activation.
- **Editorial typography** — Cormorant Garamond + Inter (configurable in settings).
- **Brown/beige/olive/maroon palette** by default; every color tunable in settings.

## Installation

1. **Compress the theme:** if you received this as a folder, zip the contents (don't include the parent folder — the zip should contain `assets/`, `config/`, `layout/`, etc. at its root). If you received a `.zip` already, skip this step.
2. In your Shopify admin, go to **Online Store → Themes**.
3. Scroll to the **Theme library** section and click **Add theme → Upload zip file**.
4. Upload `anarkali-luxe.zip`.
5. Once uploaded, click **Customize** to open the Theme Editor.

## First-time setup

1. **Menus** — Make sure you have a `main-menu` and `footer` menu in **Online Store → Navigation**. The header and footer reference these by handle.
2. **Collections** — Create a few collections (e.g. *Anarkali*, *Festive*, *Wedding Guest*, *New Arrivals*, *Bestsellers*) and assign products.
3. **Theme settings** — In the editor, open **Theme settings** to tune:
   - Colors (palette, accent, surface, text, button)
   - Typography (heading + body fonts, base size, scale)
   - Layout (page width, section spacing, border radius, grid gap)
   - Buttons (style, uppercase)
   - Product cards (image ratio, hover swap, swatches, quick add)
   - Currency / cart
4. **Homepage** — Open the **Home page** template and rearrange sections, swap images, and update copy.
5. **Product page** — Edit the **Default product** template to add/remove accordion items, toggle trust badges, and configure the gallery.
6. **Hero image** — Upload a hero image (recommended: 2400×1500 desktop, 1200×1500 mobile).

## Folder structure

```
.
├── assets/         # CSS, JS
├── config/         # settings_schema.json, settings_data.json
├── layout/         # theme.liquid
├── locales/        # en.default.json
├── sections/       # all sections + section groups
├── snippets/       # reusable Liquid (icon, product-card, drawers, etc.)
└── templates/      # JSON templates (incl. customers/)
```

## Customization tips

- **Colors:** Theme settings → Colors. The whole theme uses CSS variables defined in `layout/theme.liquid` from your settings — change once, applies everywhere.
- **Fonts:** Settings → Typography. Add the Google Font you want to `layout/theme.liquid` `<link>` tag if it's not already loaded.
- **Free-shipping threshold:** Theme settings → Cart → Free shipping threshold (default ₹1999).
- **Add a new section to the home page:** In the Theme Editor, open Home, click *Add section*, pick from the list.
- **Mega menu:** Edit the `Header` section blocks. Each *Mega menu* block must have its `parent_link` field match a top-level menu item title exactly.

## Browser support

Modern evergreen browsers (Chrome, Safari, Firefox, Edge — last 2 versions). iOS Safari 14+ and Chrome Android 90+.

## Credits

Theme: Anarkali Luxe · Designed for handcrafted Indian wear brands.
