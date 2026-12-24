 NEC India – Corporate Website

A modern, multi-page corporate website inspired by the official NEC India website. This project focuses on recreating a professional enterprise web experience with interactive navigation, responsive layouts, dedicated business sections, and individual press release pages.

 🚀 Project Overview

The objective of this project was to develop an NEC-inspired corporate website with a structured layout, professional user interface, and functional internal navigation.

The website includes a homepage, business sections, industry pages, solution pages, and individual press release detail pages.

✨ Key Features

 1. Homepage
- Corporate-style header and navigation menu.
- Interactive hero carousel.
- Three featured slides:
  - Streamlining
  - Blog
  - Aviation
- Updated visual assets and image overlays.
- Business overview sections.
- Latest news and press release section.

 2. Business & Information Pages
- Solutions page.
- Industries page.
- Smart Manufacturing page.
- Excellence Center Unit page.
- Blog page.
- Aviation page.
- Products section.

 3. Individual Press Release Pages

Implemented separate article detail pages with dedicated internal routes.

| Article | Route |
|---|---|
| NEC India and WingArc1st Expand Strategic Partnership | `/press/20260922` |
| NEC Corporation India Appoints Ichiro Kurihara as President and CEO | `/press/20260428` |
| NEC Corporation India Unveils Advanced Smart City Tech Products | `/press/20240213` |
| NEC India Strengthens Smart Manufacturing Portfolio With Integrated Industrial AI Practices | `/press/smart-manufacturing-ai` |

Each news headline navigates to its corresponding article page.

🛠️ Technology Stack

- React – Component-based frontend development.
- React Router – Internal navigation and routing.
- CSS – Styling, layouts, and visual customization.
- Google AI Studio – AI-assisted development.
- Visual Studio Code – Code editing and project development.

 📂 Project Structure

```text
NEC-India-Website/
│
├── public/
│   └── assets/
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── HeroCarousel.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Solutions.jsx
│   │   ├── Industries.jsx
│   │   ├── Manufacturing.jsx
│   │   ├── ExcellenceCenterUnit.jsx
│   │   ├── Blog.jsx
│   │   └── Press/
│   │       ├── PressRelease20260922.jsx
│   │       ├── PressRelease20260428.jsx
│   │       ├── PressRelease20240213.jsx
│   │       └── PressReleaseSmartManufacturing.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
└── README.md
```

Note: This is a representative structure. Adjust filenames and folders to match the actual repository.*

 ⚙️ Installation & Setup

 Prerequisites
- Node.js
- npm
- Git

 Step 1: Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

 Step 2: Navigate to the project

```bash
cd NEC-India-Website
```

 Step 3: Install dependencies

```bash
npm install
```

 Step 4: Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the website.

🔗 Reference Website

Official NEC India website:

https://group.nec/in/en/

This project was developed as an independent, NEC-inspired frontend implementation for learning and development purposes. It is not an official NEC product or affiliated website.

 🎯 Learning Outcomes

- Understanding multi-page React application architecture.
- Implementing client-side routing using React Router.
- Building reusable UI components.
- Developing interactive hero carousels.
- Creating dedicated article detail pages.
- Managing internal navigation between multiple pages.
- Improving corporate website design and user experience.
- Using AI-assisted development tools in frontend workflows.

 👩‍💻 Project Status

Completed

---

Developed as a corporate website frontend development project.
