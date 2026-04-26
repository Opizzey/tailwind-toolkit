# TailwindCSS in React — Beginner's Toolkit
### Moringa AI Capstone Project — Dennis Opiyo Ochieng

---

## 🚀 Project Overview

A beginner-friendly toolkit for getting started with 
TailwindCSS inside a React project built with Vite.
This project was built as part of the Moringa AI 
Capstone Program using AI as a learning partner 
throughout the entire process.

The minimal working example is a responsive Profile 
Card component built entirely with TailwindCSS 
utility classes — no custom CSS written.

---

## 🖥️ Live Preview

Clone the repo and run locally — instructions below.

---

## 🛠️ Tech Stack

- React 18
- TailwindCSS v3
- Vite
- JavaScript (ES6+)

---

## ⚙️ System Requirements

- Node.js v18 or above
- npm (comes with Node.js)
- VS Code (recommended)
- A modern browser

---

## 📦 Installation & Setup

Follow these steps exactly to run this project 
on your machine:

### Step 1 — Clone the repository
```bash
git clone https://github.com/Opizzey/tailwind-toolkit.git
```

### Step 2 — Navigate into the project
```bash
cd tailwind-toolkit
```

### Step 3 — Install dependencies
```bash
npm install
```

### Step 4 — Start the development server
```bash
npm run dev
```

### Step 5 — Open in browser
http://localhost:5173/

You should see the Profile Card component rendered 
on screen.

---

## 🧩 What You Will See

A centered white card on a gray background showing:

- A circular indigo avatar with the letter D
- Name: Dennis Opiyo
- Role: Front-End Developer
- Bio text in muted gray
- Three skill tags: React, TailwindCSS, JavaScript
- A full width indigo button with a hover effect

---

## 📁 Project Structure
tailwind-toolkit/
├── src/
│   ├── App.jsx
│   ├── ProfileCard.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── tailwind.config.js
├── vite.config.js
├── package.json
└── README.md

---

## 🧠 AI Prompts Used

This project was built using AI as a learning partner.
Six structured prompts were used following the 
Moringa curriculum learning framework:

1. Conceptual Understanding — mental model shift 
   from regular CSS to Tailwind
2. Structured Setup — step by step Vite + Tailwind 
   installation
3. Debugging — fixing the Tailwind v4 init error
4. Component Building — building and understanding 
   the Profile Card
5. Advanced Features — responsive design with 
   Tailwind prefixes
6. Testing Mindset — what to check and verify 
   in a React component

Full prompt journal is documented in notes.md

---

## 🐛 Common Issues & Fixes

### Error — npx tailwindcss init -p fails
**Cause:** Tailwind v4 incompatible with init command
**Fix:**
```bash
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
```

### Error — Tailwind classes not applying
**Cause 1:** content array empty in tailwind.config.js
**Fix:** Add paths to content array

**Cause 2:** Missing directives in index.css
**Fix:** Add three @tailwind directives to index.css

### Error — git push fails with refspec error
**Cause:** Local branch named master not main
**Fix:**
```bash
git push -u origin master
```

---

## 📚 References

- TailwindCSS Docs: https://tailwindcss.com/docs
- Vite Docs: https://vitejs.dev/guide
- Tailwind Responsive Design: 
  https://tailwindcss.com/docs/responsive-design
- Moringa AI Program: 
  https://ai.moringaschool.com

---

## 👤 Author

**Dennis Opiyo Ochieng**
Front-End Developer | Nairobi, Kenya
GitHub: https://github.com/Opizzey
LinkedIn: https://linkedin.com/in/dennis-opiyo-8725b8146