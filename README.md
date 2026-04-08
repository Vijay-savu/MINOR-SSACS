# Adaptive Multi-Factor Smart Access Control System

A production-ready React admin dashboard for an IoT-based smart access control system. The application uses Firebase Authentication for admin login and Firestore real-time listeners for live monitoring of users and access logs coming from the device layer.

## Features

- Admin login with Firebase Authentication
- Real-time dashboard with live access logs
- Daily summary cards for entries, successful logins, and failed attempts
- Alert center for multiple denied attempts and high-risk nighttime access
- Access log filtering by denied attempts and today's events
- User management for adding and deleting trusted identities
- CSV export for the currently filtered log view
- Responsive UI with light and dark mode

## Tech Stack

- React + Vite
- Firebase Authentication
- Firebase Firestore
- Plain CSS with a responsive dashboard layout

## Folder Structure

```text
adaptive-smart-access-control-dashboard/
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   ├── components/
│   │   ├── AlertsPanel.jsx
│   │   ├── Layout.jsx
│   │   ├── LoadingScreen.jsx
│   │   ├── LoginForm.jsx
│   │   ├── LogsTable.jsx
│   │   ├── StatCard.jsx
│   │   ├── StatusBadge.jsx
│   │   ├── SystemStatus.jsx
│   │   ├── ThemeToggle.jsx
│   │   └── UserManagement.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── firebase/
│   │   └── config.js
│   ├── pages/
│   │   ├── DashboardPage.jsx
│   │   └── LoginPage.jsx
│   ├── services/
│   │   ├── authService.js
│   │   ├── logService.js
│   │   └── userService.js
│   └── utils/
│       ├── csv.js
│       ├── date.js
│       └── logs.js
└── README.md
```

## Firebase Setup

1. Create a Firebase project in the Firebase Console.
2. Enable **Authentication** and turn on the **Email/Password** sign-in provider.
3. Create an admin account in Firebase Authentication using your chosen email and password.
4. Create a **Firestore Database** in production mode or test mode while developing.
5. Add these collections:

### `users`

```json
{
  "userId": "EMP-101",
  "nfcId": "NFC-123456",
  "deviceId": "BLE-DEVICE-001"
}
```

### `logs`

```json
{
  "userId": "EMP-101",
  "timestamp": "2026-04-08T09:32:00.000Z",
  "status": "GRANTED",
  "reason": "Valid"
}
```

Use ISO-8601 timestamps so Firestore ordering stays correct.

6. In **Project Settings**, create a web app and copy the Firebase configuration values.
7. Copy `.env.example` to `.env` and replace the placeholder values.
8. Use Firestore rules that restrict read and write access to authenticated admins only.

Example rules:

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{document=**} {
      allow read, write: if request.auth != null;
    }

    match /logs/{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

## ESP32 / IoT Integration Note

The dashboard expects the device layer to push access events directly into the Firestore `logs` collection. Each access attempt should contain:

- `userId`
- `timestamp`
- `status`
- `reason`

This allows the admin dashboard to update instantly through Firestore listeners without polling.
