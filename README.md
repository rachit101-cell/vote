<div align="center">

# 🗳️ VoteMap
### *India's Cinematic Civic-Education Platform*

**Empowering every Indian voter through immersive, AI-powered civic education.**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion)
[![Groq AI](https://img.shields.io/badge/Groq_AI-Llama_3.3_70B-F97316?style=for-the-badge)](https://groq.com)
[![ECI](https://img.shields.io/badge/ECI-Official_Sources-FF9933?style=for-the-badge)](https://www.eci.gov.in)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

<br/>

> *"Democracy is not a spectator sport. It demands an informed voter."*
> — VoteMap Mission Statement

</div>

---

## 🏆 Hackathon Submission

| Field | Details |
|---|---|
| **Project Name** | VoteMap |
| **Category** | Civic Tech / EdTech / AI for Social Good |
| **Problem Statement** | Low voter awareness, misinformation about EVMs, and poor civic engagement among India's 970 million+ registered voters |
| **Solution** | A free, politically neutral, AI-powered web platform that transforms complex election processes into immersive, interactive learning experiences |
| **Target Users** | First-time voters, rural citizens, urban youth, electoral officers conducting SVEEP programs |
| **Impact Scope** | Nationwide — supports all 28 states + 8 UTs, in alignment with ECI's SVEEP mission |

---

## 📌 The Problem

India is the world's largest democracy with **970 million+ registered voters**, yet faces:

- 📉 **Low voter turnout** in urban constituencies (below 55% in many cities)
- 😕 **Widespread misinformation** about EVMs and VVPAT machines shared on social media
- 📝 **Complex registration processes** that deter first-time voters, especially youth and migrant workers
- 🗺️ **Zero interactive civic education tools** that are free, mobile-first, and politically neutral
- 📚 **Dry, text-heavy government portals** (eci.gov.in, NVSP) that fail to engage the digital generation

**Consequence:** Millions of eligible Indians skip elections simply because they don't know how the process works.

---

## 💡 The Solution — VoteMap

VoteMap is a **production-grade, mobile-first web application** that turns civic education from a chore into a cinematic, interactive experience. It covers every stage of the Indian election process — from voter registration to result declaration — through 8 deeply integrated modules.

**Core Philosophy:**
- 🏛️ **Strict political neutrality** — zero party content, zero opinion
- 📖 **100% ECI-accurate** — all facts sourced from official ECI, NVSP, and RPA documents
- 🆓 **Free, forever** — no login, no paywall, no data collection
- 📱 **Mobile-first** — designed for India's smartphone-first population

---

## ✨ Features

### 🎬 1. Cinematic 3D Landing Hero
A **192-frame scroll-linked animation** with physics-based lerp interpolation creates a Hollywood-grade landing experience. As the user scrolls, a 3D cinematic sequence plays frame-by-frame, with **5 contextual waypoints** that introduce each module of the platform — from voter journey to myth-busting.

> **Technical:** Canvas API rendering with `object-cover` aspect ratio math, RAF animation loop, and a smooth `LERP_FACTOR: 0.08` for silky frame interpolation.

---

### 🗺️ 2. Interactive Voter Journey (8 Nodes)
A visual **rail-based journey tracker** through all 8 stages of the democratic process:

| # | Stage | Key Content |
|---|---|---|
| 1 | Eligibility Check | Age, citizenship, residency rules; pre-registration at 17.5 |
| 2 | Registration | Form 6 walkthrough, NVSP portal, BLO process |
| 3 | Electoral Roll | Verification at electoralsearch.eci.gov.in, corrections |
| 4 | Find Your Booth | Polling station locator, accessibility info |
| 5 | Election Day Prep | 12 accepted photo IDs, MCC rules, exclusion zones |
| 6 | Polling Day | Step-by-step booth experience, ink, EVM, VVPAT |
| 7 | Strong Room | Post-poll sealing, CCTV, multi-party surveillance |
| 8 | Counting Day | Round-by-round tallying, certificate of election, petitions |

Each node includes **failure scenarios with official fixes** — a unique feature that helps voters handle real-world edge cases (name not on roll, EVM malfunction, address mismatch).

---

### 🤖 3. AI Election Guide (Groq-Powered)
An always-available **AI chatbot powered by Groq's ultra-fast inference engine** running **Llama 3.3 70B** — answering any question about Indian elections in natural language. From "Can I vote with only my Aadhaar card?" to "What is the Model Code of Conduct?" — with strict system-prompt guardrails enforcing complete political neutrality.

> **Technical:** Groq REST API (OpenAI-compatible), conversation history context, live status indicator (green = ready, gold = thinking), 8 suggested starter questions, clear chat functionality. API key secured via Vite `.env` — never exposed in source code.

---

### 📅 4. Election Timeline (3-Phase)
A horizontally scrollable **glassmorphism card timeline** covering all 15 key events across 3 phases:
- **Before Election** (6 events): MCC announcement → Campaign silence
- **Polling Day** (4 events): Booths open → EVM transport
- **After Election** (5 events): Strong room → Legislature sworn in

Each card includes the exact legal/procedural **detail** (RPA sections, deposit amounts, timing rules).

---

### 🖥️ 5. EVM + VVPAT Interactive Simulator
A fully interactive **simulation of the actual voting machine process** — users experience the exact sequence: queue → ID check → ink mark → voting compartment → EVM button → VVPAT slip verification. Demystifies the technology that is most frequently misunderstood.

---

### 💡 6. Election Myth Buster (10 Myths)
A **card-flip myth-busting module** tackling the 10 most common and damaging election misinformation claims circulating on social media — with official ECI source citations for every fact:

- *"EVMs can be hacked via Bluetooth"* → Debunked with MIL-grade hardware specs
- *"NOTA transfers your vote to the winner"* → Debunked with RPA section reference
- *"Indelible ink can be removed"* → Debunked with chemical composition facts
- *"Dead voters are used to stuff ballots"* → Debunked with BLO verification process
- ...and 6 more

---

### ✅ 7. Voter Readiness Checklist
An **8-item interactive checklist** across 4 phases (Eligibility → Registration → Electoral Roll → Polling Day) with a live **readiness score ring** that tracks completion. Designed to be shared by SVEEP volunteers and electoral officers.

---

### 🎯 8. Civic Quiz (4 Levels × 32 Questions)
A gamified **4-level progressive quiz** with canvas-confetti celebrations on level completion:

| Level | Theme | Questions |
|---|---|---|
| 🌱 Level 1 | Voter Basics | 8 fundamental questions |
| 🖥️ Level 2 | EVM & VVPAT | 8 technical deep-dives |
| ⚖️ Level 3 | Electoral Roll & Rights | 8 legal/process questions |
| 🏛️ Level 4 | Democracy Expert | 8 constitutional/advanced questions |

All 32 questions include answer explanations with constitutional or legal references.

---

## 🏗️ Technical Architecture

```
votemap/
├── public/
│   ├── Hero animation/          # 192 PNG frames (3D cinematic sequence)
│   ├── Timeline_Background.jpeg # Page-specific backgrounds
│   ├── EVM Sim Background.jpeg
│   ├── Flashcard_timeline_Background.jpeg
│   ├── Quiz Background.jpeg
│   ├── Journey Background.jpeg
│   ├── Myths Background.jpeg
│   ├── Checklist Background.png
│   └── manifest.json            # PWA manifest
└── src/
    ├── App.jsx                  # Root router + global state (tab-based SPA)
    ├── index.css                # Complete "Civic Noir" design system
    ├── components/
    │   ├── landing/             # 192-frame hero (FrameCanvas, OverlayText, LandingNav)
    │   ├── JourneyPage.jsx      # 8-node voter rail
    │   ├── ChatPage.jsx         # Claude AI chatbot
    │   ├── TimelinePage.jsx     # 3-phase horizontal timeline
    │   ├── EVMSimulator.jsx     # Interactive EVM simulation
    │   ├── MythBusterPage.jsx   # 10-myth flip cards
    │   ├── ChecklistPage.jsx    # Voter readiness tracker
    │   ├── QuizPage.jsx         # 4-level progressive quiz
    │   ├── shared.jsx           # Header, Toast, GlowButton, ProgressRing
    │   ├── FloatingAIButton.jsx # Persistent AI access button
    │   └── ErrorBoundary.jsx    # Graceful error handling
    ├── data/
    │   ├── nodes.js             # 8 journey nodes (ECI-verified)
    │   ├── timeline.jsx         # 3 phases × 15 events
    │   ├── quiz.js              # 4 levels × 8 questions = 32 total
    │   └── myths.js             # 10 myth/fact pairs with official sources
    ├── utils/
    │   └── analytics.js         # GA4 event helpers (no-op in dev)
    └── test/
        ├── setup.js             # Vitest + jsdom polyfills
        ├── data.test.js         # Data layer integrity tests
        └── analytics.test.js   # Analytics unit tests
```

### Key Technical Decisions

| Decision | Rationale |
|---|---|
| **Tab-based SPA (no React Router)** | Zero URL overhead, instant tab switching, simpler state management |
| **React.lazy() + Suspense for all pages** | Only loads the active page's JS — critical for performance on mobile data |
| **Canvas API for frame animation** | Eliminates `<img>` reflow jank; enables precise `cover`-ratio rendering |
| **RAF + LERP for scroll animation** | Buttery 60fps frame interpolation without React state thrashing |
| **All data deeply `Object.freeze()`d** | Guarantees immutability; prevents accidental mutation bugs at runtime |
| **Inline styles alongside CSS** | Ensures correctness in isolation contexts (Framer Motion stacking) |
| **Manual Rollup chunk splitting** | Separates `react`, `framer-motion`, `gsap` into individual cached vendor chunks |

---

## 🎨 Design System — "Civic Noir"

A complete custom design system built in pure vanilla CSS (no Tailwind dependency):

```css
/* Core Palette */
--bg-base:       #080B10   /* Near-black base */
--blue-glow:     #63B3ED   /* Primary interaction color */
--gold-glow:     #F6AD55   /* Accent / highlights */
--green-glow:    #68D391   /* Success / completion */

/* Glass Effect */
--glass-blur:    blur(20px) saturate(180%)

/* Typography */
--font-display:  'Inter', sans-serif
--font-mono:     'JetBrains Mono', monospace
```

Design language: **Spatial computing + glassmorphism + cinematic depth** — inspired by Apple VisionOS spatial UI principles applied to civic education.

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
# Clone the repository
git clone https://github.com/rachit101-cell/vote.git
cd vote

# Install dependencies
npm install
```

### Configure the AI Chatbot

Create a `.env` file in the project root:

```bash
# .env  (never commit this file — it's in .gitignore)
VITE_GROQ_API_KEY=your_groq_api_key_here
```

Get a free Groq API key at **[console.groq.com](https://console.groq.com)** → API Keys → Create.

```bash
# Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**

### Build for Production

```bash
npm run build
npm run preview
```

### Run Tests

```bash
npm test                  # Run all tests once
npm run test:watch        # Watch mode
npm run test:coverage     # Coverage report
```

---

## 🏗️ Architecture Diagrams

### High-Level Component Architecture

```mermaid
graph TD
    A[App.jsx / Root] --> B[landing/FrameCanvas]
    A --> C[JourneyPage]
    A --> D[TimelinePage]
    A --> E[EVMSimulator]
    A --> F[ChatPage]
    A --> G[QuizPage]
    A --> H[ChecklistPage]
    A --> I[MythBusterPage]
    
    C -.-> Z[data/nodes.js]
    D -.-> Y[data/timeline.jsx]
    G -.-> X[data/quiz.js]
    I -.-> W[data/myths.js]
    
    F --> V[Groq API / Llama 3.3]
    
    A --> U[ErrorBoundary]
    A --> T[utils/analytics.js]
    A --> S[utils/helpers.js]
```

### State Management & Navigation Flow

```mermaid
stateDiagram-v2
    [*] --> LandingHero
    LandingHero --> ContentTabs : Scroll > 1500px
    
    state ContentTabs {
        [*] --> Journey
        Journey --> Timeline : Tab Click
        Timeline --> EVM : Tab Click
        EVM --> Chat : Floating AI Button
        Chat --> Myths : Tab Click
        Myths --> Checklist : Tab Click
        Checklist --> Quiz : Tab Click
    }
```

---

## 🤝 Contribution Guide

We welcome contributions to make VoteMap even better! To maintain our production-grade standards, please adhere to the following guidelines:

### Branching Strategy
- `main` is always production-ready.
- Create feature branches off `main` (e.g., `feat/add-new-quiz-level` or `fix/evm-button-contrast`).

### Code Quality Standards
1. **Testing**: All new utility functions must have 100% unit test coverage in `src/test/`. Any new component must have basic rendering and interaction tests. We use Vitest and Testing Library.
2. **Accessibility (a11y)**: Every interactive element must be keyboard navigable (`tabIndex={0}`, `onKeyDown`). Use correct ARIA roles (`role="button"`, `aria-expanded`, `aria-label`).
3. **Immutability**: All static configuration and data (e.g., in `src/data/`) must be wrapped in `Object.freeze()` to prevent runtime mutations.
4. **Performance**: Heavy assets should be lazy-loaded. Use `memo()` for complex SVGs or lists. Images should use modern formats (`.webp`).
5. **Neutrality**: No political bias. Every fact must cite an official ECI/Gov source.

### Pull Request Process
1. Ensure `npm test` passes completely (we now have 80+ tests!).
2. Ensure `npm run build` succeeds without warnings.
3. Provide a clear description of the problem solved and link any relevant issues.

---

## 📊 Performance & Quality

| Metric | Target | Achieved |
|---|---|---|
| **First Contentful Paint** | < 1.5s | ✅ (lazy-loaded pages) |
| **Accessibility** | WCAG 2.1 AA | ✅ (`focus-visible`, `aria-*`, `role="alert"`, keyboard nav) |
| **Mobile Responsiveness** | 320px–2560px | ✅ (tested across viewports) |
| **Reduced Motion** | Respected | ✅ (`useReducedMotion` hook on all animations) |
| **Political Neutrality** | 100% | ✅ (zero party/candidate content) |
| **Source Accuracy** | ECI-verified | ✅ (all facts cite official ECI URLs) |
| **Test Coverage** | 80+ assertions | ✅ (Vitest + Testing Library for components & utilities) |
| **PWA Ready** | Yes | ✅ (`manifest.json`, `theme-color`, service worker ready) |
| **Security** | OWASP principles | ✅ (XSS sanitization on inputs, strict environment variable handling) |

---

## 🌍 Social Impact

VoteMap directly supports the **Election Commission of India's SVEEP programme** (Systematic Voters' Education and Electoral Participation) by:

1. **Demystifying the EVM** — India's most contested electoral technology, explained interactively
2. **Myth-busting misinformation** — Combating viral WhatsApp forwards with official counter-facts
3. **Reaching first-time voters** — The cinematic experience is designed for 18–25 year olds who consume content visually
4. **Zero barrier to access** — No login, no app download, no data collection
5. **Multilingual potential** — Architecture supports future i18n expansion

### By the Numbers
- **8** interactive learning modules
- **8** voter journey stages (ECI-verified)
- **32** civics quiz questions with constitutional references
- **15** timeline events across 3 election phases
- **10** myth-fact pairs with official source citations
- **192** 3D animation frames for the cinematic hero
- **0** politically biased statements

---

## 🔐 Privacy & Ethics

- **No user data collected** — No cookies, no tracking beyond optional GA4 analytics
- **No login required** — Full access without any account
- **Politically neutral** — Reviewed to contain zero party-specific content
- **Source transparency** — Every fact links to its official ECI/government source
- **Open source** — Full codebase available for public scrutiny

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React 19 |
| **Build Tool** | Vite 8 |
| **Animation** | Framer Motion 12, GSAP 3 |
| **AI** | Groq API · Llama 3.3 70B Versatile |
| **Icons** | Lucide React |
| **Confetti** | canvas-confetti |
| **Testing** | Vitest 3, Testing Library, jsdom |
| **Linting** | ESLint 10 (flat config) |
| **Styling** | Vanilla CSS (custom design system) |
| **PWA** | Web App Manifest + theme-color |
| **Env Security** | Vite `import.meta.env` — API key never in source code |

---

## 👤 About the Creator

Built with passion for Indian democracy and civic technology. VoteMap is an independent, non-partisan project with no political affiliations, funding, or endorsements.

---

## 📄 License

MIT License — Free to use, fork, and build upon. If you use VoteMap for civic education purposes, a credit is appreciated.

---

<div align="center">

**🇮🇳 Jai Hind. Vote with knowledge.**

*VoteMap — Because an informed voter is democracy's strongest pillar.*

[🌐 Live Demo](https://votemap.in) &nbsp;|&nbsp; [📦 GitHub](https://github.com/rachit101-cell/vote) &nbsp;|&nbsp; [🐛 Report Issue](https://github.com/rachit101-cell/vote/issues)

</div>
