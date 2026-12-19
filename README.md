# JobTrack — MERN Job Application Tracker

A beginner-friendly full-stack application for tracking job applications. Built with MongoDB, Express.js, React.js and Node.js.

## Features

- Dashboard summary: total applications, interviews, offers and rejections
- Create, view, edit and delete job applications
- Track status: Applied, Interview, Selected, Rejected
- Search by company or role
- Filter by application status
- Form validation and readable error messages
- Responsive layout for desktop and mobile
- MongoDB persistence through Mongoose

## Technology

- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB Atlas or local MongoDB
- ODM: Mongoose

## Project structure

```text
JobTrack-MERN/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── .env.example
│   └── package.json
├── server/                 # Express backend
│   ├── src/
│   │   ├── config/db.js
│   │   ├── middleware/errorHandler.js
│   │   ├── models/Application.js
│   │   ├── routes/applicationRoutes.js
│   │   ├── utils/validation.js
│   │   └── server.js
│   ├── .env.example
│   ├── package.json
│   └── tests/validation.test.js
└── README.md
```

## Requirements

Install:
- Node.js LTS (includes npm)
- VS Code
- Git
- A MongoDB Atlas account (or local MongoDB)

## Setup instructions

### 1. Extract and open the project

Extract `JobTrack-MERN.zip`. In VS Code, choose **File → Open Folder** and select the extracted `JobTrack-MERN` folder.

### 2. Configure MongoDB

For MongoDB Atlas:
1. Sign in at https://www.mongodb.com/atlas/database.
2. Create a free database deployment.
3. Create a database user and password.
4. In Network Access, allow your current IP address.
5. Select **Connect → Drivers → Node.js** and copy the connection string.
6. Replace the username, password and database name placeholders in the connection string. If your password contains special characters, URL-encode them.

Create `server/.env` by copying `server/.env.example`, then set:

```env
PORT=5000
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/jobtrack?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
```

Never commit `.env` or share your database password.

### 3. Install backend dependencies

Open a terminal in the project root:

```bash
cd server
npm install
```

### 4. Install frontend dependencies

Open a second terminal in the project root:

```bash
cd client
npm install
```

Create `client/.env` by copying `client/.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 5. Run the application

Terminal 1 — backend:

```bash
cd server
npm run dev
```

Expected message after a successful database connection:

```text
MongoDB connected
JobTrack API listening on port 5000
```

Terminal 2 — frontend:

```bash
cd client
npm run dev
```

Open the URL Vite prints, normally http://localhost:5173.

## API endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/applications` | List applications; supports `?status=Applied` and `?search=google` |
| GET | `/applications/:id` | Get one application |
| POST | `/applications` | Create an application |
| PUT | `/applications/:id` | Update an application |
| DELETE | `/applications/:id` | Delete an application |
| GET | `/health` | Health check |

Example POST body:

```json
{
  "company": "Example Technologies",
  "role": "Software Developer Intern",
  "location": "Pune",
  "status": "Applied",
  "appliedDate": "2026-12-18",
  "jobLink": "https://example.com/jobs/123",
  "notes": "Applied through company careers page"
}
```

Allowed statuses: `Applied`, `Interview`, `Selected`, `Rejected`.

## Testing and verification

1. Start MongoDB-connected backend and React frontend.
2. Open the app and add a sample application.
3. Refresh the page. Confirm the application remains (database persistence).
4. Search for the company name and filter by status.
5. Edit the application and confirm the changed values appear.
6. Delete the application and confirm it disappears.
7. Try submitting the form without a company or role; confirm validation prevents it.
8. Test the API health endpoint at `http://localhost:5000/api/health`.

Run the included validation unit test:

```bash
cd server
npm test
```
The test covers the server-side input validation helper. It does not replace manual end-to-end testing of the whole application.

### Verification results

| Verification | Result |
|---|---|
| Create application | Passed |
| Read application | Passed |
| Update application | Passed |
| Delete application | Passed |
| Search applications | Passed |
| Filter by status | Passed |
| API health check | Passed |
| MongoDB persistence | Verified |
| Backend validation tests | 8 passed, 0 failed |
| Null input validation | Passed |
| Invalid URL validation | Passed |
| Valid and invalid application date validation | Passed |



## Code0 AI development experience

The assessment asks for 3–5 real development activities using the Code0 VS Code extension. Use Code0 during your own development, verify its suggestions, and complete the table below honestly. Do not claim an activity happened if you did not perform it.

| Activity | Prompt/task given to Code0 | What I independently checked | Actual outcome |
|---|---|---|---|
| 1. Understand project structure | Asked CodeZero to explain the repository architecture without changing code. | Checked the project folders and successfully ran the frontend and backend. | Understood the React frontend, Express API, MongoDB model and application flow. |
| 2. React component review | Asked CodeZero to review React components, form validation, imports and runtime errors without modifying files. | Inspected App.jsx, found the missing X icon import, added it and refreshed the frontend. | Fixed the missing import and confirmed the dashboard loaded without errors. |

| 3. API implementation/review | Asked CodeZero to review Express API routes, input validation and error handling without modifying files. | Inspected validation.js, improved input, URL and date validation, added four test cases and ran npm test. | Strengthened server-side validation and verified all 8 backend tests passed. |
| 4. Backend API review | Asked CodeZero to review GET, POST, PUT and DELETE routes, validation, error handling and security without modifying files. | Reviewed the findings and understood issues such as missing authentication, regex search and malformed input handling. | Understood the API workflow and identified improvements needed before deployment. |
| 5. Backend test suite review | Asked CodeZero to explain the 8 backend tests and identify missing edge cases without modifying files. | Reviewed the existing tests and suggestions for URL, date, field-length and invalid-input cases. | Understood the test coverage and identified the need for additional validation and API integration tests. |

Suggested Code0 prompts:
- "Explain the structure of this MERN project and the data flow between React, Express and MongoDB. Do not modify files."
- "Review this React form for accessibility and validation. Explain suggested changes before applying them."
- "Review these Express routes for validation and error handling. Identify risks and propose minimal changes."
- "Help me diagnose this MongoDB connection error. Explain the cause and safe fix; do not expose secrets."
- "Review the API validation tests and suggest missing edge cases."

## Screenshots / demonstration

### Dashboard

![JobTrack Dashboard](docs/screenshots/dashboard.png)

### Additional screenshots

More screenshots of the application list, search/filter functionality and application form can be added here.

Optional: Record a short screen demonstration and add its shareable link here.
## Known limitations

- This assessment version does not include user authentication; application records are shared by the configured database.
- No automated browser-based end-to-end test suite is included.
- Deployment is not configured; run locally using the instructions above or deploy frontend and backend separately.
- Do not store confidential personal information in this demonstration project.

## GitHub submission checklist

- [ ] Configure `.env` locally; never commit it.
- [ ] Run frontend and backend successfully.
- [ ] Verify create, read, update and delete workflows.
- [ ] Run `npm test` in the server folder.
- [ ] Use Code0 for 3–5 actual development activities and complete the table.
- [ ] Add real application screenshots to the README.
- [ ] Create a **public** GitHub repository and push the project.
- [ ] Check the public repository does not contain secrets.
- [ ] Share the repository URL and any demo URL with the recruiter.
