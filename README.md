# B2B Portal and Order Management

> A real company project I worked on during my internship.

A portal where customers order at their own prices, and an app where staff process those orders.

## Tech stack

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS 4
- **ERP integration:** ERPNext REST API
- **Testing:** Vitest

## What I built

This was a team project. I worked on both apps.

### Customer portal

- **Product variants:** options are built from the item attributes in the ERP. Only valid combinations can be added to the cart, and the price, unit and picture follow the selected variant.
- **Product cards:** a responsive layout that reserves space for every price and option, so cards do not jump when the selection changes.
- **Repeating an order:** the server checks an old order against the current catalog, prices and units, and explains which items can no longer be added.
- **Orders page and header:** a redesigned order list, navigation and profile menu.
- **Light and dark theme:** follows the system setting and remembers the choice.

### Staff app

- **Product variants** in the order form.
- **Header** with a user menu, theme switching and full-screen mode.

### Maintenance

- Upgraded Next.js to a version with a security fix, then checked the production build, types and tests.

## Code in this repository

These are the changes from my own commits, not a complete app, so they do not run on their own.

| App | Change |
|---|---|
| Customer portal | [Header and profile menu](changes/customer-portal/01-header-and-profile-menu.patch) |
| Customer portal | [Product variants and cards](changes/customer-portal/02-product-variants.patch) |
| Customer portal | [Orders page, themes and repeating an order](changes/customer-portal/03-orders-page-themes-repeat-order.patch) |
| Customer portal | [Next.js security upgrade](changes/customer-portal/04-nextjs-security-upgrade.patch) |
| Staff app | [Product variants](changes/staff-app/01-product-variants.patch) |
| Staff app | [Header, themes and full screen](changes/staff-app/02-header-themes-fullscreen.patch) |

[`profile-menu.tsx`](src/components/shop/profile-menu.tsx) is included as a full file, because I wrote all of it.

How to read the patches: lines that start with `+` are mine. Lines that start with `-` or with a space are mostly the team's existing code, shown only for context.

I left out `package-lock.json` and a temporary test script, and replaced the company and product names. The interface texts are in Bulgarian, as in the original project.

## Note

The project belongs to the company and works with an internal ERP. The rest of the code is not published. This repository contains no customer data, access keys or internal addresses.
