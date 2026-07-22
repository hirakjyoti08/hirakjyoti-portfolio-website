# Portfolio Website

Personal portfolio site of Hirakjyoti Talukdar  
🌐 **Live:** https://hirakjyoti-talukdar.vercel.app/

## Tech Stack (Website)

| Category | Technologies |
|----------|--------------|
| **Framework** | React 19, Vite 8 |
| **Styling** | TailwindCSS 4, Framer Motion 12 |
| **Routing** | React Router 7 |
| **Icons** | Lucide React |
| **Forms** | React Hook Form + Zod |
| **PDF** | @react-pdf/renderer |
| **Email** | emailjs-com |
| **Linting** | Oxlint |
| **Package Manager** | npm |

## Project Structure

```
portfolio/
├── public/                 # Static assets (favicon, resume.pdf, images)
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── home/           # Home page sections
│   │   ├── layout/         # Navbar, Footer, Layout wrapper
│   │   ├── projects/       # Project cards, modals
│   │   └── ui/             # Button, Card, Badge, Input, ThemeToggle
│   ├── context/            # React Context (Theme, Project, Modal)
│   ├── data/               # Static data (projects, resume, skills, social)
│   ├── hooks/              # Custom hooks (useMediaQuery)
│   ├── pages/              # Route pages (Home, Projects, Resume, Contact)
│   ├── utils/              # Helpers (animations, formatters)
│   ├── App.jsx             # Root component + routing
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles (Tailwind)
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Production build
npm run build

# Lint
npm run lint

# Preview production build
npm run preview
```

**Requirements:** Node.js 18+, npm 9+

## License

MIT