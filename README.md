# Recurring Deposit (RD) Management System - Frontend

A modern, responsive, and secure web application for managing Recurring Deposits (RD). Built using **React.js (v19)**, bundled with **Vite**, styled using **React Bootstrap**, and integrated with global authentication handling.

## 🚀 Features

- **Secure Authentication**: Includes an integrated Login interface utilizing custom React Context wrapper (`UserProvider`) for state management.
- **Dynamic Routing**: Managed cleanly with `react-router-dom` separating public and authorized spaces.
- **Client Dashboard**: Interactive dashboard overview for managing deposits and user metrics.
- **Responsive Layout**: Designed mobile-first using modern `react-bootstrap` UI components.
- **Blazing Fast Bundling**: Powered by Vite for near-instantaneous Hot Module Replacement (HMR) during development.

---

## 🛠️ Tech Stack

- **Framework:** React 19
- **Build Tool / Bundler:** Vite 8
- **Routing:** React Router DOM 7
- **Styling UI:** React Bootstrap (integrated with Bootstrap styles)
- **HTTP Client:** Axios (configured for REST API integration)
- **Linting:** ESLint 10

---

## 📁 Project Structure

Below is an overview of the core frontend workspace:

```text
boots/
├── public/                 # Static assets (favicons, SVGs)
├── src/
│   ├── assets/             # Images and design vectors
│   ├── AuthContext.jsx     # UserContext and Authentication Provider state
│   ├── Login.jsx           # User authentication form page
│   ├── Dash.jsx            # Core user account management dashboard
│   ├── App.jsx             # Main Application hub and client-side routing config
│   └── main.jsx            # Entry point rendering the React virtual DOM
├── index.html              # HTML shell file
├── package.json            # Manifest file for scripts and node dependencies
└── vite.config.js          # Core Vite configurations# rd-management-system
RD Management System developed using React.js with authentication, user management and responsive UI.
