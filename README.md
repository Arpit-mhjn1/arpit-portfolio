# Arpit Mahajan — Interactive 3D Developer Portfolio 🚀

**Live Site:** [https://arpit-mhjn1.github.io/arpit-portfolio/](https://arpit-mhjn1.github.io/arpit-portfolio/)

An ultra-modern, interactive, and visually immersive personal developer portfolio built for **Arpit Mahajan** (*AI & ML Engineer | Full-Stack Developer | Open to Internships*).

Featuring a scroll-driven editorial First View (**Cormorant Garamond**, **Outfit**, & **Plus Jakarta Sans**) with a rising transparent portrait cutout, real-time celestial simulations, a scroll-driven 360° 3D volumetric avatar with flowing resume skills, a 24-key interactive 3D isometric musical keyboard, a Figma-designed Experience timeline, Split Glass project cards (`12` builds), `30` verified certifications, an auto-rotating **3D Curved Concave Achievements Carousel** with a camera exposure meter, compact mobile capsule navigation, custom liquid cursor physics, and dual Dark/Light themes.

---

## 🌟 Key Features & Highlights

### ✨ 1. Editorial First View & Scroll-Driven Rising Reveal
- **Monumental Typography Opening:** Full-viewport `Cormorant Garamond` uppercase display lockup (`MY PORTFOLIO` / `DEVELOPER` / `AI ENGINEER` on desktop; edge-to-edge 5-band stack on mobile) paired with the `ARPIT MAHAJAN • AI & ML ENGINEER` kicker and `Scroll to explore` button.
- **Sticky Scroll Choreography:** Inside a `100dvh` sticky stage driven by a custom `requestAnimationFrame` scroll controller, your `1254×1254` transparent studio cutout (`assets/Arpit-Mahajan-cutout.png`) rises smoothly from below in front of the background typography, followed by a frosted glass intro dock with your tagline, summary bio, and CTA links (`View Resume`, `GitHub`, `LinkedIn`, `Contact Me`).
- **Dual Theme & Accessibility Adaptation:** Uses luminous white typography in Dark Mode and crisp dark-ink serif contrast over clouds in Light Mode, with a full static layout fallback under `prefers-reduced-motion: reduce`.

### 🌌 2. Live Solar System Orrery & Cosmic Background
- **Real-Time HTML5 Canvas Engine:** Renders a continuous, high-performance cosmic background behind the entire application.
- **The Sun & Concentric Orbits:** Anchored at the upper-right focal point with a dynamically pulsing solar corona and subtle elliptical orbital rings.
- **All 8 Orbiting Solar System Planets:**
  - **Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, & Neptune** travel along their orbits at realistic relative orbital speeds.
  - **Earth's Moon:** Features a miniature silver Moon actively orbiting around Earth!
  - **Saturn System:** Rendered with wide, tilted 3D planetary rings correctly overlapping the gas giant sphere.
- **Dynamic Starfield:** Dense starry background with twinkling alpha transitions and responsive resizing.

---

### 🌀 3. Scroll-Driven 360° 3D Volumetric Avatar & Flowing Skills Constellation
- **60-Frame Spritesheet Turntable:** Renders a smooth 360° volumetric avatar (`6` WebP sprite sheets, `60` frames) driven by **GSAP ScrollTrigger** as you scroll, with a live `000° | 360° 3D` HUD badge.
- **Interactive Drag & Tilt Parallax:** Click-and-drag (or swipe on touch devices) to spin the avatar 360°, paired with subtle desktop mouse 3D stage tilt parallax and layered back/front orbital arcs.
- **18 Flowing Resume Skill Orbs:** Non-overlapping 2-lane curved orbital flanks emerge smoothly around the avatar, covering:
  - **Languages & Core CS:** Python · C++ · Java, JavaScript · TypeScript, DSA · OOP · DBMS, System Design
  - **AI & Data Science:** Generative AI & LLMs (Groq, LangChain, LlamaIndex), RAG Pipelines, Vector Search (Qdrant, pgvector), NLP & Scikit-learn, Pandas · NumPy · Power BI
  - **Backend, Frontend & Cloud:** FastAPI · Flask · Node.js, React.js · Tailwind · CSS3, Celery & Async Workers, PostgreSQL · MySQL · SQL, Redis & Caching, Cloud Computing · AWS, Docker & Compose, Git & GitHub (350+ Contributions), Postman & Render
- **Responsive Sticky Stage:** Uses `dvh` sizing, dynamic `--nav-h` clearance, and smart horizontal-vs-vertical touch swipe detection on mobile.

---

### 🎹 4. Interactive 24-Key 3D Isometric Cyber Keyboard (Skills Deck)
- **True 3D Isometric Perspective:** 4 rows of 6 keys (`1-6`, `Q-Y`, `A-H`, `Z-N`) projected in 3D space (`rotateX(60deg) rotateZ(-45deg)`).
- **Vibrant Rainbow Neon Palette:** Every single one of the 24 keys features a distinct, highly saturated popping color (Electric Cyan, Neon Rose, Kelly Green, Royal Azure, Golden Marigold, Hot Pink, etc.).
- **Official Technology Logos:** Integrated using **Devicon**, **SimpleIcons**, custom **Inline SVGs**, and **Lucide Icons**:
  - **Row 1 (`1-6`):** Docker, Postman, React.js, MongoDB, Linux, Apache Pig.
  - **Row 2 (`Q-Y`):** C++, Python, Java, PHP, JavaScript, HTML5.
  - **Row 3 (`A-H`):** CSS3, Spring Boot, PostgreSQL, Pandas, NumPy, Power BI.
  - **Row 4 (`Z-N`):** Scikit-learn, Git/GitHub, Object-Oriented Programming (OOPs), Software Development, AI & Machine Learning, AWS (Amazon Web Services).
- **24-Note Melodic Web Audio Synthesizer:** Pressing or clicking keys triggers warm, melodic musical notes spanning a 24-note scale (from Middle C4 `261.63 Hz` up to sparkling crystal chimes `2637.02 Hz`).
- **3D Drag & Rotate Control:** Click and drag (or swipe on touch devices) to rotate and tilt the entire 3D keyboard deck in real time.
- **Dynamic Skill Display HUD:** Hovering or pressing any key announces the skill name on a glowing gradient display board above the keyboard.

---

### 🧭 5. Experience & Leadership Timeline (Designed in Figma)
A glassmorphic timeline rail with color-coded accent nodes and GSAP scroll reveals showcasing internships and student leadership:
1. **Python Development Intern — Cognifyz Technologies** (*Nov 2026 – Present · Remote*) — Python (Programming Language).
2. **President — Entrepreneurship Development Cell, AGC** (*Jan 2024 – Present · AGC Campus*) — Leadership, Entrepreneurship.
3. **Artificial Intelligence Intern — Codec Technologies India** (*Aug 2026 – Sep 2026 · Remote*) — Neural Networks, Pandas (Software), Agentic AI Development, Artificial Intelligence (AI), Deep Learning, NumPy, Python (Programming Language), Machine Learning, Data Visualization.
4. **Campus Ambassador — Pregrad** (*Jun 2024 – Jul 2024 · Remote*) — Leadership, Communication.

---

### 🛸 6. Custom Liquid Jellyfish Cursor Physics
- **Sleek Custom Floating Ring:** Features a crisp `56px` circular outline with a high-contrast `6px` center dot.
- **Fluid Spring Physics:** Tracks mouse velocity and stretches dynamically during rapid movement.
- **Interactive Hover Adaptation:** Smoothly scales up by 40% and glows brighter when hovering over buttons, cards, and 3D keys.

---

### 🌓 7. Dual Theme Support & Mobile Capsule Navigation
- **Glassmorphism Design System:** Clean frosted-glass navigation bar, cards, and buttons.
- **Compact Mobile Capsule Navbar (`<= 900px`):** Narrow floating top pill bar (`max-width: 410px` / `350px`) with quick social/theme actions and a 2-column glassmorphic navigation drawer.
- **Instant Theme Switcher:** Seamless one-click toggle between sleek deep-space Dark Mode and sunlit cloud Light Mode.

---

### 🚀 8. Selected Projects Showcase (Split Glass Cards + Filters)
`12` projects presented on `1px` frosted-glass split cards (`16:9` previews above clean metadata blocks) with category-tinted pills, emerald live status dots, smooth hover/filter transitions, category filter tabs (`All (12)`, `AI & ML (6)`, `Full-Stack (3)`, `Web & UI (3)`), and an expand/collapse toggle (`Show All 12 Projects (6 more)`):
- **Featured & Expandable Builds:**
  1. **ClearSpeak** (*AI & Computer Vision*) — Real-time ISL translator powered by MediaPipe & AI (`https://clear-speak-iota.vercel.app`).
  2. **Docly** (*RAG & Document Intelligence*) — SaaS RAG platform built with FastAPI, PostgreSQL pgvector, Qdrant, and Next.js 15 for cited PDF research (`https://github.com/Arpit-mhjn1/ai-research-platform`).
  3. **CrimsonVault** (*Enterprise FinTech*) — Java & Spring Boot loan application management platform (`https://crimsonvault-api.vercel.app/`).
  4. **AI Interview Coach** (*Generative AI*) — Groq Llama 3 mock interview coach (`https://ainterviewpreperation.streamlit.app/`).
  5. **CampusSync** (*Full-Stack Web*) — Campus event & EDC management portal (`https://edc-event-manager-1.onrender.com`).
  6. **Dropix** (*Cloud Storage App*) — Cloud file-sharing app with auth (`https://dropix-6267.onrender.com/`).
  7. **Design Hub** (*UI / UX Platform*) — Creative portfolio and asset showcase (`https://thedesignhub.my.canva.site/`).
  8. **Algerian Forest Fire Prediction** (*Machine Learning*) — Scikit-learn predictive risk model (`https://algerian-forest-fire-prediction1.streamlit.app/`).
  9. **News Application** (*Android / API*) — Real-time Java/XML RESTful news aggregator (`https://github.com/Arpit-mhjn1/News-Application`).
  10. **Stock Prediction** (*Data Science*) — Market trend forecasting notebook (Pandas).
  11. **Movie Rating Prediction** (*Machine Learning*) — Personalized rating prediction model (Scikit-learn/Python).
  12. **Library Management System** (*Web Application*) — Web-based library inventory & borrowing tracker (`https://github.com/Arpit-mhjn1/Library-Management-System`).

---

### 🎓 9. Licenses & Certifications (`30` Verified Credentials)
- **Filterable Credential Showcase:** Organized across **All (30)**, **AI & Data (11)**, **Cloud & Security (6)**, **Software & CS (8)**, and **Leadership & Biz (5)** with expandable `Show All 30 Certifications (24 more)` view.
- **Direct Verification:** Displays issuer branding, credential metadata, skills, and `Show Credential` links directly to LinkedIn/issuer portals.

---

### 🏆 10. Honors & Achievements (3D Curved Concave Carousel)
- **Concave Cylindrical 3D Projection:** Maps `13` achievement photographs onto the inside arc of a 3D cylinder (`translate3d` + `rotateY`) framed by curved SVG top/bottom barrel masks and crimson/obsidian theater vignettes.
- **Autonomous Rotation & Smart Pause:** Smoothly auto-rotates continuously (`0.28` slides/sec with circular wrap for `>= 6` items and ping-pong reversal for smaller categories), pauses and snaps to center on desktop hover, pauses during drag/scrub/cooldown, and halts automatically offscreen (`IntersectionObserver`), on hidden tabs (`visibilitychange`), and under `prefers-reduced-motion: reduce`.
- **Viewfinder Exposure Meter (`3 · · 2 · · 1 · · 0 · · 1 · · 2 · · 3`):** Interactive 19-tick graduated scrub bar with a live reticle needle, Prev/Next shutter buttons, keyboard arrows, horizontal trackpad/touch swipe, category filters (`All (13)`, `Competitions & Golds (6)`, `Speaking & Startups (4)`, `Leadership & School (3)`), live console metadata, and a click-to-inspect Lightbox photo viewer (`#ach-lightbox`).

---

### ✉️ 11. Centered Contact Form
- **Clean Single-Column Form:** Centered `600px` glassmorphic FormSubmit contact card (`Full Name`, `Email Address`, `Your Message`) aligned seamlessly over Dark and Light Mode backgrounds.

---

## 🛠️ Technology Stack & Architecture

- **Core Structure:** Semantic HTML5
- **Styling & Design System:** Vanilla CSS3 (Custom CSS Tokens, 3D Isometric & Cylindrical Transforms, SVG Concave Masks, Glassmorphism, responsive `dvh` / `clamp()` sizing, and `prefers-reduced-motion` / coarse-pointer fallbacks)
- **Logic & Animation Engine:** Modern ES6+ JavaScript, **GSAP 3.12 + ScrollTrigger**, custom `requestAnimationFrame` controllers for Hero Scroll Reveal and 3D Curved Achievements Carousel
- **Audio & Visual Engines:** **Web Audio API** (Custom Synthesizer), **HTML5 Canvas 2D API** (Solar System Orrery & 60-frame WebP 3D Volumetric Avatar)
- **Iconography & Fonts:** Devicon CDN, Lucide Icons, Inline SVGs, Google Fonts (**Cormorant Garamond**, **Outfit**, **Plus Jakarta Sans**)
- **Forms & Hosting:** FormSubmit, GitHub Pages (`arpit-mhjn1.github.io/arpit-portfolio`)

---

## 📦 Getting Started / Running Locally

1. **Clone or Download the Repository:**
   ```bash
   git clone https://github.com/Arpit-mhjn1/arpit-portfolio.git
   cd arpit-portfolio
   ```
2. **Open `index.html`:**
   Simply double-click `index.html` in any modern web browser (Chrome, Edge, Firefox, Safari) or use a local development server such as VS Code Live Server:
   ```bash
   npx serve .
   ```

---

## 📬 Contact & Connect

- **Live Portfolio:** [arpit-mhjn1.github.io/arpit-portfolio](https://arpit-mhjn1.github.io/arpit-portfolio/)
- **GitHub:** [Arpit-mhjn1](https://github.com/Arpit-mhjn1)
- **LinkedIn:** [Arpit Mahajan](https://www.linkedin.com/in/arpitmahajan10)
