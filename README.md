# Online Doctor Appointment System

A full-stack web application that lets patients book doctor appointments online, with separate dashboards for patients, doctors, and admins. Built as a learning project to practice backend development, authentication, and database design.

## Features

- **Patient portal** — register, log in, browse doctors, book appointments, view appointment history
- **Doctor portal** — view and manage assigned appointments
- **Admin portal** — manage doctors, patients, and all appointments
- **Authentication** — secure login with JWT and hashed passwords (bcrypt)
- **Automated email reminders** — patients automatically receive a follow-up email a few days after a confirmed appointment, asking how they're doing (powered by a scheduled cron job)

## Tech stack

- **Backend:** Node.js, Express
- **Database:** MySQL
- **Frontend:** HTML, CSS, JavaScript
- **Auth:** JSON Web Tokens (JWT), bcrypt.js
- **Email:** Nodemailer
- **Scheduling:** node-cron

## Project structure

PROJECTGIT/

├── backend/

│   ├── routes/

│   │   ├── admin.js

│   │   ├── appointments.js

│   │   ├── auth.js

│   │   └── doctors.js

│   ├── db.js              # MySQL connection

│   ├── server.js          # Express app entry point

│   ├── emailService.js    # Sends reminder emails

│   ├── cronJob.js         # Schedules reminder emails

│   └── package.json

└── frontend/

├── admin/

├── doctor/

├── patient/

├── css/

├── js/

├── index.html

├── login.html

└── register.html


## Setup instructions

1. **Clone the repository**

git clone https://github.com/RohitNexus/online-doctor-appointment-system.git

cd online-doctor-appointment-system

2. **Install dependencies**

cd backend

npm install

3. **Set up environment variables**

   Create a `.env` file inside the `backend` folder with the following variables (see table below). This file is not included in the repository for security reasons.

4. **Set up the MySQL database**

   Create a MySQL database matching your `DB_NAME` value, with tables for users, doctors, and appointments matching the fields used in `backend/routes/` and `backend/db.js`.

5. **Run the server**

node server.js

6. **Open the frontend**

   Open `frontend/index.html` in your browser, or serve the `frontend` folder with a simple static server.

## Environment variables

Your `.env` file should include the following keys (values are kept private and never committed):

| Variable | Description |
|---|---|
| `DB_HOST` | MySQL host (e.g. localhost) |
| `DB_USER` | MySQL username |
| `DB_PASSWORD` | MySQL password |
| `DB_NAME` | MySQL database name |
| `JWT_SECRET` | Secret key used to sign JWT tokens |
| `PORT` | Port the server runs on |
| `EMAIL_USER` | Gmail address used to send reminder emails |
| `EMAIL_PASS` | Gmail app password (not your regular Gmail password) |

## Future improvements

- Migrate frontend to React for a more dynamic UI
- Add appointment cancellation/rescheduling
- Add SMS reminders alongside email
- Deploy live demo (e.g. on Render/Vercel)

## Author

**Rohit Palsande**
GitHub: [@RohitNexus](https://github.com/RohitNexus)
LinkedIn: [Rohit Palsande](https://www.linkedin.com/in/rohit-palsande-932a18328?utm_source=share_via&utm_content=profile&utm_medium=member_android)