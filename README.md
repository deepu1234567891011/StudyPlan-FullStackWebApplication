# StudyPlanner - Full Stack Web Application

StudyPlanner is a full-stack web application that helps students plan, organize, and track their study tasks in one place. Users can create an account, log in securely, and manage their personal study plans.

## Features

- User registration and login
- Secure authentication using JWT tokens
- Create, view, update, and delete study tasks
- Personal dashboard for each user
- REST API built with Django REST Framework
- Responsive frontend built with React
- MySQL database for storing user and task data

## Technologies Used

### Frontend
- React
- Vite
- Axios
- React Router

### Backend
- Python
- Django
- Django REST Framework
- Simple JWT
- django-cors-headers
- PyMySQL

### Database
- MySQL

## Project Structure

```text
StudyPlan-FullStackWebApplication/
|
|-- backend/
|   |-- manage.py
|   |-- requirements.txt
|   |-- studyplanner/
|   |   |-- settings.py
|   |   |-- urls.py
|   |   |-- wsgi.py
|   |-- planner/
|       |-- models.py
|       |-- views.py
|       |-- serializers.py
|       |-- urls.py
|
|-- studyplanner-frontend/
|   |-- package.json
|   |-- vite.config.js
|   |-- src/
|       |-- api.js
|       |-- App.jsx
|       |-- main.jsx
|       |-- pages/
|
|-- README.md
```

## Prerequisites

Install the following before running the project:

- Python 3.10 or above
- Node.js and npm
- MySQL Server
- Git

## Step 1: Clone the Repository

```bash
git clone https://github.com/deepu9347/StudyPlan-FullStackWebApplication.git
cd StudyPlan-FullStackWebApplication
```

## Step 2: Create the MySQL Database

Open MySQL and run:

```sql
CREATE DATABASE studyplanner_db;
```

## Step 3: Set Up the Backend

Open a terminal and run:

```bash
cd backend
python -m venv venv
```

Activate the virtual environment:

**Windows (PowerShell):**
```powershell
venv\Scripts\activate
```

**Mac / Linux:**
```bash
source venv/bin/activate
```

Install the required packages:

```bash
pip install -r requirements.txt
```

## Step 4: Set the Database Password

The database password is read from an environment variable.

**Windows (PowerShell):**
```powershell
$env:DB_PASSWORD="your_mysql_password"
```

**Mac / Linux:**
```bash
export DB_PASSWORD="your_mysql_password"
```

## Step 5: Run Database Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

## Step 6: Start the Backend Server

```bash
python manage.py runserver
```

The backend will run at:

```text
http://127.0.0.1:8000/
```

## Step 7: Set Up the Frontend

Open a new terminal and run:

```bash
cd studyplanner-frontend
npm install
```

## Step 8: Start the Frontend Server

```bash
npm run dev
```

The frontend will run at:

```text
http://localhost:5173/
```

## Step 9: Use the Application

1. Open `http://localhost:5173/` in your browser.
2. Register a new account.
3. Log in with your username and password.
4. Add your study tasks from the dashboard.
5. Edit or delete tasks whenever needed.

## API Overview

All API endpoints start with:

```text
http://127.0.0.1:8000/api/
```

Protected endpoints require a JWT access token in the request header:

```text
Authorization: Bearer <access_token>
```

The frontend automatically sends this token using an Axios interceptor in `src/api.js`.

## How It Works

1. The React frontend sends requests to the Django backend using Axios.
2. During development, Vite proxies `/api` requests to `http://127.0.0.1:8000`.
3. Django REST Framework processes the request and returns JSON responses.
4. Simple JWT verifies the user for protected routes.
5. Data is stored in the MySQL database.

## Future Enhancements

- Email reminders for upcoming study tasks
- Calendar view
- Study progress charts
- Dark mode
- Deployment to a cloud platform

## Author

**Deepika**
GitHub: https://github.com/deepu9347
