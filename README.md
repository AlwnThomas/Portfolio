# Alwin Thomas Portfolio

A redesigned React/Vite portfolio focused on data systems, analytics, and applied AI.

The hero landing page is the main visual feature of the site. It uses a 2D WebGL data pipeline field built with Three.js and React Three Fiber. The rest of the site is intentionally minimal, professional, and content-led.

## Stack

- React
- Vite
- Three.js
- React Three Fiber
- Framer Motion

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL shown in your terminal, usually:

```text
http://localhost:5173/
```

## Build for production

```bash
npm run build
```

## Main files

```text
src/App.jsx                         Main page structure
src/styles.css                      Full visual design system and layout
src/data/portfolio.js               Portfolio content, navigation, skills, projects
src/components/DataPipelineField.jsx 2D WebGL hero visual
src/components/Navbar.jsx           Top navigation
src/components/SectionHeader.jsx    Reusable section heading
```

## Editing content

Most text, skills, projects, and experience cards are controlled from:

```text
src/data/portfolio.js
```

Hero wording and section layout are controlled from:

```text
src/App.jsx
```

The 2D WebGL hero design is controlled from:

```text
src/components/DataPipelineField.jsx
```

The colour palette and spacing system are controlled from:

```text
src/styles.css
```
