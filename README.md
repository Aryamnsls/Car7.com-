🚗 Car7.com – Car Website

Car7.com is a modern car platform built using React.js, Firebase, and LLM integration, featuring secure authentication & authorization, dynamic content, and scalable architecture.

🧱 Project Structure
Car7.com-
│
├── public/
│   ├── index.html
│   ├── favicon.ico
│
├── src/
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── Loader.jsx
│   │   ├── car/
│   │   │   ├── CarCard.jsx
│   │   │   ├── CarList.jsx
│   │   │   └── CarDetails.jsx
│   │   ├── auth/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── ProtectedRoute.jsx
│
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Cars.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Profile.jsx
│   │   └── NotFound.jsx
│
│   ├── services/
│   │   ├── firebase.js
│   │   ├── authService.js
│   │   ├── carService.js
│   │   └── llmService.js
│
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── CarContext.jsx
│
│   ├── hooks/
│   │   ├── useAuth.js
│   │   └── useCars.js
│
│   ├── routes/
│   │   └── AppRoutes.jsx
│
│   ├── styles/
│   │   ├── global.css
│   │   └── theme.css
│
│   ├── App.jsx
│   ├── index.js
│
├── .env
├── .gitignore
├── package.json
├── README.md

⚛️ React.js (Frontend)

Component-based architecture

React Router for navigation

Context API for global state management

Custom hooks for reusable logic

Responsive UI for desktop & mobile

🔥 Firebase Integration
Firebase Services Used:

Firebase Authentication

Cloud Firestore

Firebase Hosting (optional)

firebase.js

Handles:

Firebase initialization

Exporting auth & database instances

🔐 Authentication & Authorization
Authentication

Email & Password login

Firebase Auth handles:

User sign-up

Login

Logout

Session persistence

Authorization

Role-based access control (RBAC)

Protected routes using ProtectedRoute.jsx

Example roles:

user

admin

if (user.role !== "admin") {
  return <Navigate to="/" />;
}

🤖 LLM (AI Integration)
Use Cases:

Car recommendations

Chat-based car assistant

User query understanding

Smart search & filtering

llmService.js

Connects to LLM API (OpenAI / Gemini / Azure OpenAI)

Sends user prompts

Returns AI-generated responses

Example:

getCarRecommendation(userPreferences)

🧠 Context API
AuthContext

Stores authenticated user

Provides login/logout methods

Used across entire app

CarContext

Manages car listings

Handles filters & selections

🔄 Routing

Centralized routing using AppRoutes.jsx

Protected routes for dashboard & admin pages

404 handling with NotFound.jsx

🌐 Environment Variables

.env

REACT_APP_FIREBASE_API_KEY=
REACT_APP_FIREBASE_AUTH_DOMAIN=
REACT_APP_FIREBASE_PROJECT_ID=
REACT_APP_LLM_API_KEY=

🚀 Features

Secure login & signup

Role-based access

Car listing & details

AI-powered recommendations

Mobile-friendly UI

Scalable architecture

🛠️ Tech Stack

Frontend: React.js

Backend: Firebase

Database: Firestore

Auth: Firebase Authentication

AI: LLM (OpenAI / Gemini / Azure)

Deployment: Netlify / Firebase Hosting
