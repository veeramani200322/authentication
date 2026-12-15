# Welcome — Authentication UI

A clean, responsive frontend authentication interface built with React, TypeScript, and Vite.

## Tech Stack

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Custom_Themes-1572B6?style=for-the-badge&logo=css3&logoColor=white)

## Pages & Routes

| Page | Route | Theme | Features |
| :--- | :--- | :--- | :--- |
| **Login** | `/login` | Forest & Mint | Email, password with show/hide toggle, Remember me, Forgot password link, Google UI button |
| **Signup** | `/signup` | Plum & Orange | Name, email, password & repeat password with show/hide, Terms & Privacy checkbox, validation, Google UI button |
| **Forgot Password** | `/forgot-password` | Forest & Mint | Back navigation, email validation, simulated reset-link confirmation |
| **Welcome** | `/welcome` | Night Sky & Nature | Displays user name & email from login state, animated starfield, Log Out navigation |

## Getting Started

```bash
# Install dependencies
npm install

# Apple Silicon (M1/M2/M3/M4) Macs: if you hit a missing native binding error, run:
npm install @rolldown/binding-darwin-arm64 lightningcss-darwin-arm64 --no-save

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```text
frontend/
├── public/images/       # Landscape illustrations (forest, sunset, ocean)
├── src/
│   ├── components/      # Shared UI components (AuthLayout, AuthInput, PasswordInput, etc.)
│   ├── pages/           # Login, Signup, ForgotPassword, VerifyOtp, ResetPassword, Welcome
│   ├── styles/          # Global and page-specific stylesheets
│   ├── utils/           # Form validation helpers
│   ├── App.tsx          # Route configuration
│   └── main.tsx         # Application entry point
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```
