# EduSphere – Institute Management System

A full-stack Institute Management System built using React and Django REST Framework.

## Features
- Secure Login & Token Authentication
- Dashboard
- Student Management
- Teacher Management
- Attendance Management
- Examination Management
- Student Results
- Fees & Payments
- CRUD Operations

## Tech Stack
**Frontend:** React, Vite, CSS  
**Backend:** Python, Django, Django REST Framework  
**Database:** SQLite

## Installation

### Backend
```bash
cd backend
python -m venv venv
```

Windows PowerShell:
```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:
```bash
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```

## Local URLs
Frontend: http://localhost:5173/

Backend: http://127.0.0.1:8000/

## Author
Sumit Saini