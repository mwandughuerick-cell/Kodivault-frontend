# KodiVault Frontend

KodiVault is a modern React frontend demo for a blockchain-based rent deposit escrow workflow. The frontend now starts with empty backend-friendly state so your API team can integrate without stripping out seeded demo records first.

## Tech Stack

- React + Vite
- Plain JavaScript
- Tailwind CSS
- React Router

## Features

- Login and registration flows
- Tenant dashboard for lease visibility, deposit locking, and transaction history
- Landlord dashboard for pending release approvals and transaction review
- Admin dashboard for platform oversight and integration readiness
- Shared navbar, cards, status badges, and toast notifications
- Service layer ready to be swapped with real backend API calls
- Local persistence with `localStorage`

## Project Structure

```text
src/
  components/
  context/
  data/
  pages/
  utils/
```

## Run Locally

1. Install Node.js 18 or newer.
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open the local URL shown by Vite in your browser.

## Current Behavior

- The app no longer ships with seeded demo users, leases, or transactions.
- Register a user first, then log in with that account.
- Lease and transaction panels intentionally start empty until connected to backend data.

## Integration Notes

- Service functions live in [`src/utils/appService.js`](/c:/Users/Joel Erick/Desktop/Kodivault/src/utils/appService.js).
- Shared application state lives in [`src/context/AppContext.jsx`](/c:/Users/Joel Erick/Desktop/Kodivault/src/context/AppContext.jsx).
- Page-level UI is organized under [`src/pages`](/c:/Users/Joel Erick/Desktop/Kodivault/src/pages).
- Role mapping lives in [`src/utils/roles.js`](/c:/Users/Joel Erick/Desktop/Kodivault/src/utils/roles.js).

These areas are structured so real API calls can replace the local service functions with minimal UI changes.
