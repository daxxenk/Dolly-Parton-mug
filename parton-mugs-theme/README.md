# Parton Mugs — "Porch Light" Shopify theme

A cozy cream, country-style Shopify theme for a single-product shop. It has a **product page** (also used as the home page) and a **contact page**, and it is set up for **pre-orders**.

![Product page](preview-product-page.png)
![Contact page](preview-contact-page.png)

## Install

1. Download `parton-mugs-theme.zip` from the top of this repository.
2. In Shopify admin, go to **Online Store → Themes → Add theme → Upload zip file** and pick the zip.
3. Click **Customize** to preview it, then **Publish** when you're happy.

## One-time setup in Shopify admin

1. **Add your product:** go to **Products → Add product**, add the photos, price and description. The home page shows your first product automatically. To choose a specific one, open **Customize → Home page → Product → Product to feature**.
2. **Create the contact page:** go to **Online Store → Pages → Add page**, title it `Contact`, and under **Theme template** choose `contact`. Save it. The page address should be `/pages/contact`.
3. **Let customers pre-order without stock:** open your product, and under **Inventory** tick **Continue selling when out of stock**. Without this, the button will say "Sold out" while you have 0 in stock.
4. **Set your ship date:** go to **Customize → Theme settings → Pre-order** and change "Ships in 3–6 weeks" to your real date. You can also edit the button text and pre-order message there.
5. **Menu (optional):** the header shows "Shop the Mug" and "Contact" automatically. To change them, edit **Online Store → Navigation → Main menu**.

## How pre-orders work in this theme

- The buy button says **Pre-order now**, and a "Pre-order · Ships …" notice shows under the price.
- Each order is saved with a **Pre-order: <your ship date>** note, so you can see it on the order in Shopify admin and on the customer's receipt.
- Customers pay the full price at checkout.
- The cart page shows the ship date too, and its button says **Complete pre-order**.
- When your mugs are in stock, untick **Pre-order mode** in **Theme settings → Pre-order**. The site switches back to a normal "Add to cart" shop.

## Things to edit in the theme editor

Everything below is editable in **Customize** without touching any code:

- Announcement bar messages
- Logo (the Parton Mugs logo is built in; you can upload a different one under **Theme settings → Logo**)
- Colors, and the gingham background texture on/off
- Product page details: the feature icons, the Details/Care/Shipping tabs, and the "ships in 1–3 days" note
- The book-spine story section (titles, colors, tilt)
- The cozy photo section, reviews, FAQ, and footer text
- Contact email, hours, and location shown on the contact page

> ⚠️ The three reviews are **sample text** — replace them with real customer reviews before going live. Also check the facts in the feature icons and FAQ (16 oz size, care instructions, ship date) and change any that don't match your mug.
