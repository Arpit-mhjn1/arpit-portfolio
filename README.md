# Arpit Mahajan — Interactive 3D Developer Portfolio 🚀

**Live Site:** [https://arpit-mhjn1.github.io/arpit-portfolio/](https://arpit-mhjn1.github.io/arpit-portfolio/)

An ultra-modern, interactive, and visually immersive personal developer portfolio built for **Arpit Mahajan** (*Aspiring Software Engineer | Java & Spring Boot Developer | AI & Machine Learning Enthusiast*).

Featuring a centered editorial hero layout (**Cormorant Garamond** & **Plus Jakarta Sans**), real-time celestial simulations, a scroll-driven 360° 3D volumetric avatar with flowing resume skills, a 24-key interactive 3D isometric musical keyboard, a Figma-designed Experience timeline, Jelly Scroll project cards, custom liquid cursor physics, and sleek glassmorphic UI.

---

## 🌟 Key Features & Highlights

### ✨ 1. Centered Hero & Editorial Typography
- **Editorial Font Pairing:** Combines **Cormorant Garamond** display headlines with **Outfit** headings and **Plus Jakarta Sans** UI/body typography.
- **Centered Hero Stage:** Clean, distraction-free hero presentation with smooth GSAP reveal animations.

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

### 🌓 7. Dual Theme Support (Dark & Light Modes)
- **Glassmorphism Design System:** Clean frosted-glass navigation bar, cards, and buttons.
- **Instant Theme Switcher:** Seamless one-click toggle between sleek deep-space Dark Mode and crisp Light Mode.

---

### 🚀 8. Selected Projects Showcase
Interactive project cards with live demo links, GitHub repositories, and full tech stack tags:
1. **Loan Application Management System:** Enterprise Java & Spring Boot application.
2. **AI Interview Coach:** Real-time AI-driven interview simulation and feedback platform.
3. **Campus Event Management System:** Full-stack event platform deployed live on Railway (`https://divine-amazement-production-237d.up.railway.app/`).
4. **Dynamic Developer Portfolio:** This interactive web application.

---

## 🛠️ Technology Stack & Architecture

- **Core Structure:** Semantic HTML5
- **Styling & Design System:** Vanilla CSS3 (Custom CSS Tokens, Variables, Isometric 3D Transforms, Glassmorphism)
- **Logic & Animation Engine:** Modern ES6+ JavaScript, **GSAP (GreenSock Animation Platform)**
- **Audio & Visual Engines:** **Web Audio API** (Custom Synthesizer), **HTML5 Canvas 2D API** (Solar System Orrery)
- **Iconography:** Devicon CDN, SimpleIcons SVGs, Lucide Icons

---

## 📦 Getting Started / Running Locally

1. **Clone or Download the Repository:**
   ```bash
   git clone https://github.com/Arpit-mhjn1/portfolio-project.git
   cd portfolio-project
   ```
2. **Open `index.html`:**
   Simply double-click `index.html` in any modern web browser (Chrome, Edge, Firefox, Safari) or use a local development server such as VS Code Live Server:
   ```bash
   npx serve .
   ```

---

## 📬 Contact & Connect

- **GitHub:** [Arpit-mhjn1](https://github.com/Arpit-mhjn1)
- **LinkedIn:** [Arpit Mahajan](https://www.linkedin.com/in/arpitmahajan10)
