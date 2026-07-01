# Advisor Availability

Listings page that displays a collection of advisors with real-time call and chat availability. Availability refreshes automatically every 30 seconds via polling.

## Prerequisites

- **Node.js** `>=22.0.0` (tested on `22.15.0`)
- **npm** `>=10.0.0` (tested on `10.9.2`)

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Build for production |
| `npm start` | Start production server (requires build first) |
| `npm run lint` | Run ESLint |

## Tech stack

- **Next.js 16** — App Router, React Server Components
- **React 19** — client components with hooks
- **TypeScript** — strict mode
- **Tailwind CSS v4** — CSS-first configuration via `@theme`
- **lucide-react** — icon set

## API & mock data

The app fetches advisors from:

```
https://mp30dcc6efca114e1b21.free.beeceptor.com/advisor-listings
https://mp30dcc6efca114e1b21.free.beeceptor.com/advisor-availability?id={id}
```

If the API is unavailable, `fetchAdvisors` falls back to the mock data defined in `src/utils/mock.ts`. Once the real URL is working, comment out the fallback line in `src/utils/api.ts`:

```ts
// src/utils/api.ts
} catch {
  return MOCK_ADVISORS // comment this line when the real API URL is available
}
```

## Features

- Fetches advisors from the provided mock API
- Displays avatar, name, price per minute, and action buttons
- `CALL NOW` / `CALL LATER` and `CHAT NOW` / `CHAT LATER` buttons reflect live availability
- Polls availability endpoint every 30 seconds per advisor
- Loading skeleton while fetching
- Error state with retry option
