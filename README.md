# Muhammad Portfolio – COMP229 Assignment 3 (MERN)

React (Vite) frontend + Express/MongoDB backend with JWT authentication and Admin/User roles.

## Setup
1. `npm run install-all`
2. Copy `.env.example` to `.env` and fill in `MONGO_URI` and `JWT_SECRET`.
3. `npm run seed`  -> creates the hardcoded admin + sample project/education data
   - Admin login: `admin@portfolio.com` / `Admin12345`
4. `npm run dev`   -> API on http://localhost:5000, site on http://localhost:5173

## Roles
- **Admin**: full CRUD on Projects, Education, Contacts, Users (Admin Dashboard `/admin`).
- **User** (self sign-up): can sign in and view Projects/Education; no create/edit/delete.
- Visitors can read Projects/Education and submit the Contact form.

## API
| Method | URL | Access |
|---|---|---|
| POST | /api/auth/signup | public |
| POST | /api/auth/signin | public |
| GET | /api/auth/signout | public |
| GET | /api/auth/protected, /api/auth/admin | signed in / admin |
| GET | /api/projects, /api/qualifications (+/:id) | public |
| POST/PUT/DELETE | /api/projects, /api/qualifications | admin |
| POST | /api/contacts | public |
| GET | /api/contacts | signed in |
| PUT/DELETE | /api/contacts | admin |
| GET/PUT/DELETE | /api/users | admin |
