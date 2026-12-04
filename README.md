# Arya Learning

**Arya Learning** is a lightweight, offline-first educational platform for **Classes 8–12** supporting **CBSE** and **RBSE** boards separately, with pure **English / Hindi** bilingual switching, interactive HTML5 Virtual Labs, an AI Tutor, Exam & PYQ Library, Teacher Dashboard, and Admin Content Completeness CMS.

## Features

- **Bilingual UI & Study Content (`English | हिंदी`)**: Clean language switching with chapter-wise notes, definitions, formulas, solved examples, comparison tables, Q&A, 10+ MCQs, and practice questions.
- **CBSE Class 9 Complete Curriculum (77 Chapters)**:
  - Science (12 chapters)
  - Mathematics (12 chapters)
  - Social Science (20 chapters)
  - English — Beehive & Moments (17 chapters)
  - Hindi — Kshitij-1 & Kritika-1 (16 chapters)
- **Interactive Virtual Labs**: 11 original HTML5 Canvas simulations (Ohm's Law, Circuit Builder, Projectile Motion, Optics/Refraction, Pendulum, pH Scale, States of Matter, Equation Balancer, Cell Explorer, Quadratic Grapher, Water Cycle) with adaptive quality modes for 4 GB RAM Android devices.
- **Exams, PYQs & AI Tutor**: Official board syllabus/paper portal references, sample mock tests, and local/Gemini-powered AI Tutor.
- **Role-Based Dashboards**: Separate Student, Teacher, and Admin CMS workspaces with IndexedDB offline persistence (`src/services/offlineStore.ts`) and PWA Service Worker (`public/sw.js`).
- **Mobile & Desktop Ready**: Responsive mobile pill navigation + desktop dark sidebar, plus `capacitor.config.json` for Android packaging.

## Tech Stack

- **React 18** + **TypeScript** + **Vite 6** + **Tailwind CSS 3** + **Lucide Icons**
- **IndexedDB** (`idbGet` / `idbSet`) + **Service Worker** offline caching

## Getting Started

```bash
npm install
npm run typecheck
npm run build
npm run dev
```
