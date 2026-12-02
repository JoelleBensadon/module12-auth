# Module 12 - Authentication Flow

A Student Portal built using React, TypeScript, and Flask.

## Features

- Login and logout
- JWT authentication
- AuthContext
- Protected routes
- Persistent login sessions
- Student and admin roles
- Role-based dashboards
- Server-side authorization

## Technologies

- React
- TypeScript
- Vite
- React Router
- Flask
- Flask-JWT-Extended

## Demo Accounts

Student:
- Username: student
- Password: password

Admin:
- Username: admin
- Password: password

These accounts are for demonstration purposes only.

## Run Front End

npm install
npm run dev

## Run Back End

cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py

## Environment Variable

VITE_API_URL=http://127.0.0.1:5000

## Deployment

Front end: Vercel
Back end: Render

## Deployment

Front end: https://module12-auth.vercel.app/
Back end: https://module12-auth-api.onrender.com/