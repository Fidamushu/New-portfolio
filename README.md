# 🌸 Fida Fathima T — Premium Full Stack Portfolio

A beautiful, production-ready portfolio website built with **React.js** (Frontend) and **Node.js + Express.js** (Backend), featuring a luxury baby pink aesthetic, smooth animations, and full functionality.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn

### 1. Start the Backend Server
```bash
cd server
npm start
```
Server runs on: http://localhost:5000

### 2. Start the Frontend (Open a NEW terminal)
```bash
cd client
npm start
```
App opens at: http://localhost:3000

---

## 📁 Project Structure

```
New-portfolio/
├── client/                 # React.js Frontend
│   ├── public/
│   │   ├── index.html
│   │   └── profile.png     # Profile photo
│   └── src/
│       ├── components/
│       │   ├── Navbar.js/.css
│       │   ├── Hero.js/.css
│       │   ├── About.js/.css
│       │   ├── Skills.js/.css
│       │   ├── Services.js/.css
│       │   ├── Projects.js/.css
│       │   ├── Education.js/.css
│       │   ├── Achievements.js/.css
│       │   ├── Testimonials.js/.css
│       │   ├── Contact.js/.css
│       │   ├── Footer.js/.css
│       │   └── Loader.js/.css
│       ├── App.js
│       ├── App.css
│       └── index.js
└── server/                 # Node.js + Express.js Backend
    ├── index.js
    ├── .env
    └── package.json
```

---

## 🎨 Features

### Frontend
- ✅ **React.js** with React Router
- ✅ **Framer Motion** animations (fade-in, slide-up, scroll-reveal)
- ✅ **Typing animation** in Hero section
- ✅ **CountUp animation** for achievement statistics
- ✅ **Testimonials carousel** with slide transitions
- ✅ **Skills progress bars** with tab categories
- ✅ **Project cards** with working Live Demo & GitHub links
- ✅ **Mobile hamburger menu**
- ✅ **Glassmorphism cards** throughout
- ✅ **Loading screen** with brand animation
- ✅ **100% Responsive** (320px to 2560px)

### Backend
- ✅ **Express.js** REST API
- ✅ **Contact form** with server-side validation
- ✅ **Input sanitization** with express-validator
- ✅ **Nodemailer** email integration (optional)
- ✅ **CORS** configured

---

## 📫 Contact Form Setup (Email)

To enable actual email sending, update `server/.env`:
```env
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_app_password
```
> Use Gmail App Password (not your main password). Enable 2FA → Generate App Password.

---

## 🌐 Projects (Live Links)

| Project | Live Demo |
|---------|-----------|
| E-Commerce Website | https://online-by-fida.netlify.app/ |
| Tasty Royal Hotel | https://tasteroyalbyfida.netlify.app/ |
| Dry Fruits Shop | https://dryfruitsby-fida.netlify.app/ |
| Blossom Bakery | https://blossom-bakery-by-fida.netlify.app/ |
| Profile Page | https://profile-by-fida.netlify.app/ |
| Quiz Page | https://quiz-by-fida.netlify.app/ |
| Todo List | https://quiz-by-fida.netlify.app/ |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, Framer Motion, React Router |
| Styling | Vanilla CSS, Glassmorphism |
| Backend | Node.js, Express.js |
| Validation | express-validator |
| Email | Nodemailer |
| Icons | React Icons |
| Animations | Framer Motion, TypeAnimation |
| Counters | react-countup |

---

## 💅 Color Palette

| Role | Color |
|------|-------|
| Primary | `#FFB6C1` Baby Pink |
| Accent | `#FF69B4` Hot Pink |
| Background | `#FFF5F7` Blush White |
| Text | `#2D2D2D` Dark Grey |
| Cards | `rgba(255,255,255,0.85)` Glass White |

---

Built with 🩷 by **Fida Fathima T** — Full Stack Developer
