# Customer Support Zone

A small React app for managing customer support tickets. Tickets loaded from `public/ticketsData.json` can be moved into "In-progress" and then marked as resolved.

## Tech Stack

- React 19 + Vite
- Tailwind CSS 4 + DaisyUI
- React Toastify

## Getting Started

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173).

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Build for production     |
| `npm run preview` | Preview the build        |
| `npm run lint`    | Run ESLint               |

## Project Structure

```
src/
├── components/   # Navbar, Main, TicketCard, Footer
├── assets/       # Images and icons
├── App.jsx
└── main.jsx
```
