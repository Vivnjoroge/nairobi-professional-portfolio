# Nuru Studio

Responsive portfolio and booking app for Wanjiru, a Nairobi wedding and events photographer.

## Setup

```bash
npm install
cp server/.env.example server/.env
cp client/.env.example client/.env
npm run dev
```

Open `http://localhost:5173`. The API runs at `http://localhost:5000`.

Set `ADMIN_PASSWORD` and a strong `JWT_SECRET` in `server/.env`. Set `VITE_WHATSAPP_NUMBER` and `VITE_MPESA_TILL` in `client/.env`. A first-run placeholder password is not used when `ADMIN_PASSWORD` is supplied.

## Scripts

- `npm run dev` — runs Vite and Express together
- `npm run build` — builds the React client
- `npm start` — starts the Express server

## Structure

`client/` contains React routes, components, i18n and CSS. `server/routes/` contains the REST API and `server/data/` contains JSON content. Repository reads/writes are isolated in `server/repository.js` for later database replacement.

## Content and environment

- Edit projects, services and booked dates in `server/data/*.json`.
- Change WhatsApp number through `VITE_WHATSAPP_NUMBER`.
- Change M-Pesa Till through `VITE_MPESA_TILL`.
- Replace placeholder portrait, gallery and hero media in the page components; LazyImage supports real image URLs.
- The included CV PDF is a minimal placeholder and should be replaced with a real CV.

## API

| Method | Route | Auth | Purpose |
|---|---|---|---|
| GET | `/api/projects?category=` | No | List/filter projects |
| GET | `/api/projects/:slug` | No | Project detail |
| GET | `/api/services` | No | Packages |
| GET | `/api/availability?month=YYYY-MM` | No | Month booked dates |
| POST | `/api/enquiries` | No | Create enquiry, rate limited |
| POST | `/api/admin/login` | No | Obtain JWT |
| GET | `/api/admin/enquiries` | JWT | List enquiries |
| PATCH | `/api/admin/enquiries/:id` | JWT | Update status |
| POST/PUT/DELETE | `/api/admin/projects(/:id)` | JWT | Manage projects |
| PUT | `/api/admin/availability` | JWT | Replace booked dates |

## Deployment

Build the static client with `npm run build`. Deploy `client/dist` to Netlify, Vercel or Cloudflare Pages. Deploy `server/` to Render or another Node host and set the environment variables. Configure the host or reverse proxy so `/api` reaches the Node service. The UI assumes the API is available under `/api` in production.

## Assumptions

Sample Kenyan projects, copy, prices and contact values are placeholders. Real photography assets and the CV should replace the supplied placeholders before launch.
# nairobi-professional-portfolio
