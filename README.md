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

## Note

The project belongs to the company and works with an internal ERP, so the code is not published and the app cannot run outside the company network. This page contains no customer data, access keys or internal addresses.
