# Ledger — Employee Management System

A responsive Employee Management System built with vanilla HTML, CSS, and JavaScript. Register, search, filter, and manage employee records through a clean, table-driven interface, with data persisted in the browser via Local Storage.

## Overview

Ledger lets an admin register new employees through a validated form, view them in a searchable/filterable table, and remove records — all without a backend or page reloads. Data is kept in a single JavaScript array and re-rendered on every change, and persisted to `localStorage` so records survive a page refresh.

## Technologies Used

- HTML5 (semantic elements: `header`, `main`, `section`, `article`, `nav`, `footer`, `table`)
- CSS3 (Custom Properties, Flexbox, CSS Grid, Media Queries)
- Vanilla JavaScript (DOM APIs, array methods, event delegation)
- Google Fonts (Fraunces, Inter, JetBrains Mono)
- Browser `localStorage` for persistence

## Features

- Employee registration form with field-level validation (name, email format, department, position, salary)
- Dynamic table rendering from a JavaScript array — no hardcoded rows
- Delete employee records
- Live search by name or department
- Department filter dropdown, combinable with search
- Result counter that updates with search/filter
- Data persists across page refreshes (Local Storage)
- Fully responsive: single-column layout on tablet/mobile, sticky form on desktop
- XSS-safe rendering (user input is escaped before insertion into the DOM)

## Folder Structure

```
Employee-Management-System/
│
├── index.html      # Page structure and semantic layout
├── style.css       # Design system, layout, responsiveness
├── script.js       # State, rendering, CRUD, search/filter, storage
├── README.md
│
├── images/          # (reserved for future assets, e.g. profile photos)
└── data/            # (reserved for exported/imported employee data)
```

## Installation & Setup

No build step or dependencies required.

1. Clone or download this repository.
2. Open `index.html` directly in a browser, **or** serve it locally:
   ```bash
   npx serve .
   ```
3. The app loads with 3 sample employees the first time; after that, it loads whatever you've saved.

## Screenshots

_Add desktop and mobile screenshots here before final submission (Phase 4 deliverable)._

## Future Improvements

- Edit employee details in place
- Employee profile photo upload
- Sort by name or salary
- Export/import employee data as CSV/JSON
- Pagination for large record sets
- Dashboard summary cards (total employees, avg. salary, department breakdown)
- Live deployment via GitHub Pages

## Author

Anurag — B.Tech Computer Science, GLA University, Mathura
