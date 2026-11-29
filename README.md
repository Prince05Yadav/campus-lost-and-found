# Campus Lost & Found Portal

A frontend-only web app where students report lost or found items, search the list, and mark items as returned. Built with **HTML, CSS and vanilla JavaScript**. Data is saved in the browser (`localStorage`).

**Live demo:** https://prince05yadav.github.io/campus-lost-and-found/

## Features
- Report a lost or found item with form validation
- Item cards with type, category, place, date and contact
- Live search, category filter, Lost/Found filter
- Mark as returned (with confirmation popup)
- Responsive layout, keyboard accessible

## Modules
| Student | Module | Files |
|---|---|---|
| 1 | Report form and validation | `js/form.js` |
| 2 | Item cards (components, props, lists) | `js/cards.js` |
| 3 | Search, filter, mark as returned | `js/filter.js` |
| 4 | Navbar, layout, popups, summary | `index.html`, `css/style.css`, `js/ui.js` |

Shared data store: `js/data.js`. Entry point: `js/app.js`.

## Run locally
1. Clone: `git clone https://github.com/Prince05Yadav/campus-lost-and-found.git`
2. Open `index.html` in a browser (or use the VS Code *Live Server* extension).

## Team
- Prince Yadav
- Aayushi Kashyap
- Shashank Kumar Verma
- Anwesha Kumari Rajput
