# Candidate Registration (Node.js + Express + SQLite)

Requires Node.js 22.13 or newer.

## Run
    npm install
    ADMIN_KEY=change-me npm start

Windows PowerShell:

    $env:ADMIN_KEY="change-me"; npm start

Open http://localhost:3000 for the registration form.

## API
| Method | URL | Access |
|---|---|---|
| POST | /api/candidates | public |
| GET | /api/candidates | admin |
| GET | /api/candidates/:registrationNo | admin |
| DELETE | /api/candidates/:registrationNo | admin |

Admin routes need the header `x-admin-key`.

## Test
    curl -X POST http://localhost:3000/api/candidates -H "Content-Type: application/json" -d '{"fullName":"Asha Kumar","email":"asha@example.com","phone":"9876543210","dob":"2002-05-14","qualification":"B.Tech","position":"Node.js Developer"}'

    curl http://localhost:3000/api/candidates -H "x-admin-key: change-me"
