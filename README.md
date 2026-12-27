# Nikshay Singh | Portfolio

Personal portfolio website built with React and Vite. It showcases my projects, skills, experience, education and leadership work, with a dark and light theme and a responsive layout.

**Live site:** https://nikshay-portfolio.vercel.app/ <!-- TODO: paste your Vercel link -->

<!-- TODO: add a screenshot of the site, for example public/preview.png, then uncomment the line below -->
<!-- ![Portfolio preview](public/preview.png) -->

## Features

- Dark theme by default, with a light theme toggle (choice is remembered)
- Fully responsive layout for desktop, tablet and mobile
- Sections: Hero, About, Projects, Skills, Experience, Education, Beyond code and Contact
- Project cards with screenshots, tech tags and GitHub / live demo links
- Skills grouped by category, with technology logos
- Image slots that show a placeholder until the image file is added
- Smooth scrolling and scroll-reveal animations (respects reduced-motion settings)
- Downloadable resume and one-click "Copy email" button

## Tech stack

- [React](https://react.dev/) with [Vite](https://vite.dev/)
- Plain CSS (no UI library), with CSS variables for theming
- Google Fonts: Fraunces, DM Sans and JetBrains Mono
- Technology logos from [Simple Icons](https://simpleicons.org/)
- Hosted on [Vercel](https://vercel.com/)

## Getting started

You need [Node.js](https://nodejs.org/) installed (LTS version recommended).

```bash
# Clone the repository
git clone https://github.com/Nikshay8/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open http://localhost:5173 in your browser.

To create a production build:

```bash
npm run build
npm run preview
```

## Project structure

```
portfolio/
├── public/                  # Images and files served as-is
│   ├── me.jpeg              # Profile photo
│   ├── codeloop.png         # Project screenshots
│   ├── medicare.png
│   ├── citizens-voice.png
│   ├── ieee.jpg             # Leadership photos
│   ├── ecotech.jpg
│   ├── parivartan.jpg
│   └── Nikshay_Singh_Resume_2026.pdf
├── src/
│   ├── App.jsx              # All content and page layout
│   ├── App.css              # All styling and theme colours
│   ├── index.css            # Empty (styles live in App.css)
│   └── main.jsx
├── index.html
└── package.json
```

## Customizing the content

All text, links and image paths are stored in plain objects at the top of `src/App.jsx` (`me`, `projects`, `skills`, `experience`, `education`, `leadership`). Edit those and the page updates automatically.

- **Images:** drop the file into `public/` using the same name that is written in `App.jsx`. If the file does not exist, a dashed placeholder is shown instead.
- **Colours:** change the CSS variables at the top of `src/App.css` (`--bg`, `--panel`, `--ink`, `--accent` and so on). There is one block for dark mode and one for light mode.
- **Resume:** replace the PDF in `public/` and keep the file name in sync with `me.resume`.

## Deployment

The site is deployed on Vercel. Every push to the `main` branch triggers a new deployment automatically.

Vercel settings for this project:

| Setting | Value |
|---|---|
| Framework preset | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |

File names are case-sensitive on Vercel, so make sure the names in `public/` match the names in `App.jsx` exactly.

## Contact

- Email: singhnikshay888@gmail.com
- LinkedIn: [nikshay-singh-b4425522a](https://linkedin.com/in/nikshay-singh-b4425522a)
- GitHub: [@Nikshay8](https://github.com/Nikshay8)
