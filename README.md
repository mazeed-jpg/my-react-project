# Jobify — React starter project

A beginner-friendly React + Vite frontend for a jobs and services marketplace.

## Run it

1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Open the terminal and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Features in this starter

- Browse job listings and service requests.
- Search by title, skill, description or location.
- Filter local and remote opportunities.
- Post a new opportunity.
- Send an acceptance request.
- The poster can approve or decline a request from Dashboard.
- A seeker sees the poster's phone number only after approval.
- No in-app chat.
- Jobs, requests and profile details are saved in browser localStorage.

## Important demo limitation

This is a frontend prototype. `localStorage` only saves data in the current browser on the current device. It does not let different people on different devices share posts or approve requests. The sample listings also use example phone numbers.

Before launching publicly, connect a backend and database (for example Supabase or Firebase), add sign-in, verify phone numbers, validate listings, and add reporting/blocking and privacy controls. Do not use real personal contact details in the demo.

## Folder map

- `src/components`: reusable interface pieces.
- `src/pages`: each website page.
- `src/data`: starter sample listings.
- `src/css`: styles.
- `src/App.jsx`: app state, routes and localStorage.
