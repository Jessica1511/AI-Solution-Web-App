# AI Solutions Web Application

A full-stack AI Solutions website with a static frontend, an Express/MongoDB backend, admin dashboard, enquiry tracking, registration management, gallery/portfolio/event content, email reply support, and a secure AI chat widget.

## Project Structure

- `ai-solutions-updated/backend/`
  - Express server and API routes
  - MongoDB models with Mongoose
  - JWT admin authentication
  - Gmail-based email sending for enquiry replies
  - Google Gemini chat proxy
  - Seed script to generate initial admin account and sample data
- `ai-solutions-updated/frontend/`
  - Single-page HTML app with embedded CSS and JavaScript
  - Public landing site pages, contact form, event/portfolio/gallery sections
  - Admin dashboard for managing enquiries, services, events, portfolio, gallery, registrations, and analytics

## Key Features

- Public-facing landing page for the AI Solutions site
- Contact form posts enquiries to `/api/enquiries`
- Registration form posts event/program sign-ups to `/api/registrations`
- Admin login with JWT authentication
- Admin section for viewing and managing:
  - enquiries
  - services
  - events
  - portfolio items
  - gallery images
  - registrations
  - analytics and stats
- Email reply workflow for enquiries via `sendEmail.js`
- Chatbot widget using Google Gemini via server-side forwarding
- Static frontend hosted by backend Express app

## Stack

- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- Nodemailer (Gmail SMTP)
- Plain HTML/CSS/JavaScript frontend

## Prerequisites

- Node.js v18 or later
- MongoDB running locally or remotely
- Gmail account credentials to send email (or SMTP-compatible account)
- Google Gemini API key for chat support

## Backend Setup

1. Open a terminal and change into the backend folder:

```bash
cd ai-solutions-updated/backend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in `ai-solutions-updated/backend/` with the following values:

```env
PORT=5001
MONGO_URI=mongodb://localhost:27017/ai-solutions
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash
EMAIL_USER=your.email@gmail.com
EMAIL_PASS=your_email_app_password
```

> `GEMINI_MODEL` is optional. If omitted, the app defaults to `gemini-2.5-flash`.

4. Seed the database with sample content and create the initial admin user:

```bash
npm run seed
```

The seed script creates an admin user with:

- username: `admin`
- password: `Admin@12345`

## Running the App

Start the backend server:

```bash
npm run dev
```

or for production mode:

```bash
npm start
```

Then open the app in your browser:

- Public site: `http://localhost:5001/`
- API base: `http://localhost:5001/api`

## API Endpoints

### Authentication

- `POST /api/auth/login`
  - Body: `{ username, password }`
- `POST /api/auth/register`
  - Body: `{ username, email, password }`
- `GET /api/auth/me`
  - Requires `Authorization: Bearer <token>`

### Chat

- `POST /api/chat`
  - Body: `{ messages, system? }`
  - Public route that proxies requests to Google Gemini

### Enquiries

- `POST /api/enquiries`
  - Public submission endpoint
- `GET /api/enquiries`
  - Admin only
- `GET /api/enquiries/:id`
  - Admin only
- `PATCH /api/enquiries/:id/status`
  - Admin only
- `POST /api/enquiries/:id/reply`
  - Admin only, sends email reply
- `DELETE /api/enquiries/:id`
  - Admin only

### Services

- `GET /api/services/public`
  - Public active services
- `GET /api/services`
  - Admin all services
- `GET /api/services/:id`
  - Admin only
- `POST /api/services`
  - Admin only
- `PUT /api/services/:id`
  - Admin only
- `DELETE /api/services/:id`
  - Admin only

### Events

- `GET /api/events/public`
  - Public events
- `GET /api/events`
  - Admin only
- `GET /api/events/:id`
  - Admin only
- `POST /api/events`
  - Admin only
- `PUT /api/events/:id`
  - Admin only
- `DELETE /api/events/:id`
  - Admin only

### Gallery

- `GET /api/gallery/public`
  - Public gallery images
- `GET /api/gallery`
  - Admin only
- `GET /api/gallery/:id`
  - Admin only
- `POST /api/gallery`
  - Admin only
- `PUT /api/gallery/:id`
  - Admin only
- `DELETE /api/gallery/:id`
  - Admin only

### Portfolio

- `GET /api/portfolio/public`
  - Public active portfolio items
- `GET /api/portfolio`
  - Admin only
- `GET /api/portfolio/:id`
  - Admin only
- `POST /api/portfolio`
  - Admin only
- `PUT /api/portfolio/:id`
  - Admin only
- `DELETE /api/portfolio/:id`
  - Admin only

### Registrations

- `POST /api/registrations`
  - Public submission endpoint
- `GET /api/registrations`
  - Admin only
- `GET /api/registrations/:id`
  - Admin only
- `PUT /api/registrations/:id`
  - Admin only
- `DELETE /api/registrations/:id`
  - Admin only

### Analytics / Stats

- `GET /api/stats`
  - Admin only
  - Returns enquiry totals, monthly trends, top countries, and recent enquiry list

## Data Models

- `Admin`
- `Enquiry`
- `Service`
- `Event`
- `Gallery`
- `Portfolio`
- `Registration`

## Frontend Notes

- The frontend is a static single-page application in `ai-solutions-updated/frontend/index.html`.
- Navigation, admin dashboard, chat widget, and API calls are implemented with embedded vanilla JavaScript.
- Admin authentication state is stored in `localStorage` with keys `ai_admin_token` and `ai_admin_user`.
- The frontend uses the backend host origin to build API URLs: `window.location.origin + '/api'`.

## Important Notes

- Make sure `JWT_SECRET` is set in `.env` for JWT token verification.
- If using Gmail for email, configure an App Password or allow SMTP access for `EMAIL_USER`.
- Google Gemini chat requires a valid `GEMINI_API_KEY`.
- The backend server also serves the frontend and supports SPA fallback for non-API routes.

## Deployment

- Deploy the backend from `ai-solutions-updated/backend`
- Ensure MongoDB access and environment variables are set for production
- Bind the server port and allow traffic to the chosen host
- The frontend requires no build step and is served directly from the backend

## Quick Commands

```bash
cd ai-solutions-updated/backend
npm install
npm run seed
npm run dev
```

## Useful Links

- Public app: `http://localhost:5001/`
- API base: `http://localhost:5001/api`
- Admin login: `http://localhost:5001/#/admin` (via site navigation)

---

If you want, I can also add a `.env.example` file and a short developer guide for customizing the admin dashboard.`