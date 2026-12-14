# Authentication UI
A three-page frontend-only authentication interface built with React, TypeScript, and Vite.
## Pages & Routes
- **Login** (`/login`) — Email and password inputs with show/hide toggle, Remember me checkbox, Forgot password link, demo login feedback, and Google login UI button.
- **Signup** (`/signup`) — Full name, email, password, and repeat password inputs with validation, Terms of Service & Privacy Policy checkbox, demo signup feedback, and Google signup UI button.
- **Forgot Password** (`/forgot-password`) — Back navigation, email input with validation, and simulated reset-link confirmation.
## Tech Stack
- React 19
- React Router (`react-router-dom`)
- TypeScript
- Vite
## Getting Started
```bash
npm install
npm run dev
```
Open `http://localhost:3000/login` in your browser.
## Build
```bash
npm run build
```
## Notes
- This is a frontend-only UI project with hardcoded/demo validation and simulated success messages. No backend, database, or real authentication provider is connected.
- 
