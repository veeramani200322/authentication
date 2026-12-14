# Welcome — Authentication UI
A clean, responsive three-page frontend authentication interface built with React, TypeScript, and Vite.
## Tech Stack
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Custom_Themes-1572B6?style=for-the-badge&logo=css3&logoColor=white)
## Pages & Routes
| Page | Route | Theme | Features |
| :--- | :--- | :--- | :--- |
| **Login** | `/login` | Forest & Mint | Email, password with show/hide toggle, Remember me, Forgot password link, demo login feedback, Google UI button |
| **Signup** | `/signup` | Plum & Orange | Name, email, password & repeat password with show/hide, Terms & Privacy checkbox, validation, Google UI button |
| **Forgot Password** | `/forgot-password` | Forest & Mint | Back navigation, email validation, simulated reset-link confirmation |
## Getting Started
```bash
# Install dependencies
npm install
# Start development server (http://localhost:3000)
npm run dev
# Build for production
npm run build
```
## Project Structure
```text
frontend-/
├── public/images/       # Landscape illustrations (forest, sunset, ocean)
├── src/
│   ├── components/      # Shared UI components (AuthLayout, AuthInput, PasswordInput, etc.)
│   ├── pages/           # Login, Signup, and ForgotPassword pages
│   ├── styles/          # Global and page-specific stylesheets
│   ├── utils/           # Form validation helpers
│   ├── App.tsx          # Route configuration
│   └── main.tsx         # Application entry point
├── index.html
├── package.json
└── vite.config.ts
```
> **Note:** This is a frontend-only UI project using demo/simulated form feedback with no backend or real authentication connected.
> 
