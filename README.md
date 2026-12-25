# React Auth UI Demo 🔐

Ek modern, futuristic HUD-style React authentication UI project (Frontend-Only Demo) jisme Create Account, Sign In, Forgot Password, aur LocalStorage-based session management shamil hai.

> ⚠️ **Disclaimer:** Ye ek frontend-only mock authentication project hai. Isme koi real backend ya password vault nahi hai. Saara data browser ke `localStorage` me store hota hai (demo purpose ke liye). Production me kabhi bhi client-side pe real credentials store na karein.

---

## ✨ Features

- 🎨 **Dark Futuristic HUD UI** — Glassmorphism cards, neon lime & electric blue accents
- 🔄 **Default View: Create Account** — Smooth toggle to Sign In
- 🔑 **Forgot Password / Reset Flow** — Mock reset link simulation
- 👁️ **Show/Hide Password Toggle** — With Caps Lock warning
- 📊 **Password Strength Meter** — Length, uppercase, number, symbol checks
- 🛡️ **Inline Validation** — Email format, confirm password match
- ⏳ **Loading States** — Double-click lock while submitting
- 🚦 **Rate Limit Cooldown** — 5 failed attempts ke baad 30-second lock
- 📱 **Responsive Design** — Mobile hamburger menu, sticky glass navbar
- 💾 **LocalStorage Persistence** — Demo user & session save rehta hai
- 🧭 **Protected View Guard** — Signed out hone par Auth screen, sign-in ke baad intended section preserve

---

## 🛠️ Tech Stack

| Technology | Usage |
|------------|-------|
| **React (Vite)** | UI Components & State |
| **React Context API** | Global Auth State (`AuthContext`) |
| **React Router** | View navigation & guards |
| **Pure CSS** | Custom HUD styling & animations |
| **LocalStorage** | Mock account & session storage |
| **Custom Hooks** | `useLocalStorage`, `useAuth` |

---

## 📁 Folder Structure

```text
react-auth-ui-demo/
├── public/
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── AuthCard.jsx
│   │   │   ├── AuthGuard.jsx
│   │   │   ├── AuthScreen.jsx
│   │   │   ├── AuthScreen.css
│   │   │   ├── CreateAccountForm.jsx
│   │   │   ├── ForgotPasswordForm.jsx
│   │   │   ├── PasswordMeter.jsx
│   │   │   ├── SignInForm.jsx
│   │   │   └── forms.css
│   │   ├── Footer.jsx
│   │   ├── Footer.css
│   │   ├── Navbar.jsx
│   │   └── Navbar.css
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── pages/
│   │   ├── DemoSession.jsx
│   │   ├── Home.jsx
│   │   └── Home.css
│   ├── services/
│   │   └── mockAuthService.js
│   ├── utils/
│   │   ├── passwordStrength.js
│   │   └── validators.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── vite.config.js

---

## 🧠 What I Learned & How I Developed It

Building this project helped me understand the complete lifecycle of a frontend authentication UI without relying on a backend. Here is a breakdown of the development journey:

### 1. Core React & State Management
- **Context API:** Implemented `AuthContext` to manage global session state and avoid prop drilling.
- **Custom Hooks:** Built reusable hooks (`useLocalStorage`, `useAuth`) to keep components clean and modular.
- **Protected Views:** Implemented `AuthGuard` logic to control access based on authentication state.

### 2. Form Handling & Validation
- **Custom Validation:** Wrote validation logic from scratch for email format, password length, and confirm-password matching.
- **Real-Time UX:** Added touched-field detection, inline error messages, and disabled submit buttons until the form is valid.
- **Password Meter:** Dynamically calculated password strength based on length, uppercase, numbers, and symbols.

### 3. Browser Storage & Mock Service
- **LocalStorage Integration:** Used localStorage to persist demo user accounts and active sessions across page refreshes.
- **Mock Service Layer:** Created `mockAuthService.js` to simulate API latency, offline errors, and rate-limit cooldowns.
- **Security Awareness:** Learned why client-side storage is insecure and documented it clearly.

### 4. UX, Accessibility & Styling
- **Accessibility:** Added Caps Lock warnings, proper autocomplete attributes (`new-password` vs `current-password`), and keyboard navigation (Escape to close).
- **HUD Aesthetic:** Built a dark futuristic UI using glassmorphism (`backdrop-filter: blur`), custom CSS variables, and neon accents (`#d4ff24`, `#1558c9`).
- **Responsiveness:** Made the UI fully responsive with a sticky glass navbar and mobile-friendly layouts.

### 5. Project Setup & Tooling
- **Vite Config:** Learned how `vite.config.js`, `package.json` scripts, and `package-lock.json` work together.
- **Environment Hygiene:** Followed `.env` vs `.gitignore` best practices and created `.env.example` for safe sharing.
- **Debugging:** Solved path space issues, broken imports, and JSX syntax errors during development.

---

## 🤝 Feedback & Contact

If you find any bugs, mistakes, or have suggestions for improvements or additional features, please feel free to reach out! I will continue to improve this project.

- **GitHub:** [@Narayansethi2026](https://github.com/Narayansethi2026)
- **Email:**narayansethi154@gmail.com**

---

## 📜 License

This project is free for educational and demo purposes. Feel free to use, modify, and share it.

⭐ **If you like this project, please give it a Star!**
