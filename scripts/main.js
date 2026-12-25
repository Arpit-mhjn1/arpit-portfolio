// Initialize Lucide Icons
if (typeof lucide !== 'undefined') {
    lucide.createIcons();
}

// Custom Cursor
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');
const interactiveElements = document.querySelectorAll('a, button, input, textarea, .split-project-card, .cert-card, .ach-slide, .ach-shutter-btn, .ach-inspect-btn, .ach-lb-close, .ach-lb-nav-btn, .hero-scroll-cue, .hero-corner-link, .filter-pill, .projects-toggle-btn, .experience-card, .icon-btn, .iso-key, .avatar-stage-wrap, .skill-orb');

let lastX = 0;
let lastY = 0;
let wobbleTimer;

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;
    
    // Calculate velocity for wobble effect
    const velX = posX - lastX;
    const velY = posY - lastY;
    lastX = posX;
    lastY = posY;
    
    // Calculate speed and angle
    const speed = Math.sqrt(velX * velX + velY * velY);
    const angle = Math.atan2(velY, velX) * 180 / Math.PI;
    
    // Squash and stretch like a propelling jellyfish bell
    const scaleX = 1 + Math.min(speed * 0.008, 0.65);
    const scaleY = Math.max(0.35, 1 - Math.min(speed * 0.008, 0.5));

    // Dot follows exactly
    if (cursorDot) {
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;
    }

    // Outline follows with floaty water resistance
    if (cursorOutline && typeof gsap !== 'undefined') {
        gsap.to(cursorOutline, {
            x: posX,
            y: posY,
            rotation: angle,
            scaleX: scaleX,
            scaleY: scaleY,
            duration: 0.95,
            ease: 'power3.out',
            transformOrigin: 'center center'
        });
        
        // Rebound and pulse like a jellyfish settling in water
        clearTimeout(wobbleTimer);
        wobbleTimer = setTimeout(() => {
            const isHovered = cursorOutline.classList.contains('cursor-hover');
            gsap.to(cursorOutline, {
                scaleX: isHovered ? 1.4 : 1,
                scaleY: isHovered ? 1.4 : 1,
                duration: 1.5,
                ease: 'elastic.out(1, 0.18)'
            });
        }, 90);
    }
});

interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        if (cursorOutline) {
            cursorOutline.classList.add('cursor-hover');
            if (typeof gsap !== 'undefined') {
                // Simply scale up the capsule and intensify glow without destroying its iconic shape
                gsap.to(cursorOutline, { 
                    scaleX: 1.4, 
                    scaleY: 1.4, 
                    boxShadow: '0 0 25px rgba(255, 255, 255, 0.9)',
                    duration: 0.4, 
                    ease: 'elastic.out(1, 0.5)' 
                });
            }
        }
    });
    el.addEventListener('mouseleave', () => {
        if (cursorOutline) {
            cursorOutline.classList.remove('cursor-hover');
            if (typeof gsap !== 'undefined') {
                // Revert scale and glow
                gsap.to(cursorOutline, { 
                    scaleX: 1, 
                    scaleY: 1, 
                    boxShadow: '0 0 15px rgba(255, 255, 255, 0.6)',
                    duration: 0.3, 
                    ease: 'power3.out' 
                });
            }
        }
    });
});

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const htmlEl = document.documentElement;
const sunIcon = document.querySelector('.sun-icon');
const moonIcon = document.querySelector('.moon-icon');
const lightBg = document.getElementById('light-bg');
const bgCanvas = document.getElementById('bg-canvas');

// Check local storage for theme
if (localStorage.getItem('theme') === 'light') {
    htmlEl.classList.remove('dark');
    if (sunIcon) sunIcon.classList.add('hidden');
    if (moonIcon) moonIcon.classList.remove('hidden');
    if (lightBg) lightBg.style.opacity = '1';
    if (bgCanvas) bgCanvas.style.opacity = '0';
} else {
    if (lightBg) lightBg.style.opacity = '0';
    if (bgCanvas) bgCanvas.style.opacity = '1';
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        htmlEl.classList.toggle('dark');
        
        if (htmlEl.classList.contains('dark')) {
            localStorage.setItem('theme', 'dark');
            sunIcon.classList.remove('hidden');
            moonIcon.classList.add('hidden');
            if (lightBg) lightBg.style.opacity = '0';
            if (bgCanvas) bgCanvas.style.opacity = '1';
        } else {
            localStorage.setItem('theme', 'light');
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
            if (lightBg) lightBg.style.opacity = '1';
            if (bgCanvas) bgCanvas.style.opacity = '0';
        }
    });
}

// GSAP Animations
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    // Initial Load Animations
    const tl = gsap.timeline();

    tl.from('.navbar', {
        y: -80,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    })
    .fromTo('.reveal-text', 
        { y: 50, opacity: 0, autoAlpha: 0 },
        { y: 0, opacity: 1, autoAlpha: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' },
        '-=0.5'
    );

    // Scroll Animations for Projects
    gsap.utils.toArray('.reveal-card').forEach((card, i) => {
        gsap.fromTo(card, 
            { y: 100, opacity: 0, autoAlpha: 0 },
            {
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                },
                y: 0,
                opacity: 1,
                autoAlpha: 1,
                duration: 0.8,
                ease: 'power3.out',
                delay: (i % 3) * 0.1 // Stagger effect based on index
            }
        );
    });

    // Section Title Reveals
    gsap.utils.toArray('.section-title').forEach(title => {
        gsap.fromTo(title,
            { y: 50, opacity: 0, autoAlpha: 0 },
            {
                scrollTrigger: {
                    trigger: title,
                    start: 'top 85%',
                },
                y: 0,
                opacity: 1,
                autoAlpha: 1,
                duration: 0.8,
                ease: 'power3.out'
            }
        );
    });
}

// Realistic Cosmic Canvas Background with Sun, Moon, Planets & Stars
const canvas = document.getElementById('bg-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    }

    window.addEventListener('resize', resizeCanvas);

    class Star {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2.2;
            this.speedX = Math.random() * 0.08 - 0.04;
            this.speedY = Math.random() * 0.08 - 0.04;
            this.alpha = Math.random();
            this.alphaChange = (Math.random() * 0.02) - 0.01;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;

            this.alpha += this.alphaChange;
            if (this.alpha <= 0.1 || this.alpha >= 1) {
                this.alphaChange = -this.alphaChange;
            }
        }

        draw() {
            ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
            ctx.shadowBlur = this.size * 5;
            ctx.shadowColor = `rgba(255, 255, 255, ${this.alpha})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    }

    function initParticles() {
        particles = [];
        const numParticles = Math.floor((canvas.width * canvas.height) / 2800);
        for (let i = 0; i < numParticles; i++) {
            particles.push(new Star());
        }
    }

    // Realistic Sun
    function drawSun(x, y, r, time) {
        ctx.save();
        const pulse = Math.sin(time * 0.0015) * 0.08 + 1;
        
        // Outer Corona Aura
        const outerGrad = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 4 * pulse);
        outerGrad.addColorStop(0, 'rgba(251, 191, 36, 0.38)');
        outerGrad.addColorStop(0.4, 'rgba(245, 158, 11, 0.12)');
        outerGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = outerGrad;
        ctx.beginPath();
        ctx.arc(x, y, r * 4 * pulse, 0, Math.PI * 2);
        ctx.fill();

        // Sun Body 3D Gradient
        const sunGrad = ctx.createRadialGradient(x - r * 0.2, y - r * 0.2, r * 0.1, x, y, r);
        sunGrad.addColorStop(0, '#ffffff');
        sunGrad.addColorStop(0.3, '#fef08a');
        sunGrad.addColorStop(0.7, '#f59e0b');
        sunGrad.addColorStop(1, '#c2410c');
        ctx.fillStyle = sunGrad;
        ctx.shadowBlur = 45;
        ctx.shadowColor = 'rgba(251, 191, 36, 0.85)';
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    // Generic 3D Sphere Shading for Planets
    function drawPlanetSphere(x, y, r, colors) {
        ctx.save();
        const grad = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
        grad.addColorStop(0, colors[0]);
        grad.addColorStop(0.5, colors[1]);
        grad.addColorStop(1, colors[2]);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    // Saturn with Rings
    function drawSaturnSystem(x, y, r) {
        ctx.save();
        const angle = -0.35;
        ctx.translate(x, y);
        ctx.rotate(angle);

        // Back rings
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 2.3, r * 0.6, 0, Math.PI, Math.PI * 2);
        ctx.lineWidth = r * 0.3;
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
        ctx.stroke();

        // Planet Body
        const satGrad = ctx.createLinearGradient(0, -r, 0, r);
        satGrad.addColorStop(0, '#d97706');
        satGrad.addColorStop(0.4, '#fde047');
        satGrad.addColorStop(0.7, '#b45309');
        satGrad.addColorStop(1, '#78350f');
        ctx.fillStyle = satGrad;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();

        // Front rings
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 2.3, r * 0.6, 0, 0, Math.PI);
        ctx.lineWidth = r * 0.3;
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)';
        ctx.stroke();
        ctx.restore();
    }

    resizeCanvas();

    function animateCosmos() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const time = Date.now();

        // Only draw if canvas is visible (Dark Mode)
        if (canvas.style.opacity === '0') {
            requestAnimationFrame(animateCosmos);
            return;
        }

        // Deep space background fill
        const bgGrad = ctx.createRadialGradient(canvas.width / 2, canvas.height, canvas.height * 0.1, canvas.width / 2, canvas.height, canvas.width);
        bgGrad.addColorStop(0, '#1b2735');
        bgGrad.addColorStop(1, '#090a0f');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // 1. Draw Twinkling Starfield
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
        }

        // 2. Solar System Orrery Configuration
        const sunX = canvas.width * 0.82;
        const sunY = canvas.height * 0.22;
        const baseR = Math.min(canvas.width, canvas.height);
        const sunRadius = baseR * 0.055;

        // Solar System Planet Definitions
        const planets = [
            { name: 'Mercury', orbitR: baseR * 0.12, speed: 0.0006, size: baseR * 0.007, colors: ['#e2e8f0', '#94a3b8', '#475569'] },
            { name: 'Venus',   orbitR: baseR * 0.19, speed: 0.00045, size: baseR * 0.012, colors: ['#fef08a', '#facc15', '#a16207'] },
            { name: 'Earth',   orbitR: baseR * 0.28, speed: 0.00035, size: baseR * 0.015, colors: ['#7dd3fc', '#0284c7', '#1e3a8a'], hasMoon: true },
            { name: 'Mars',    orbitR: baseR * 0.37, speed: 0.00028, size: baseR * 0.010, colors: ['#fca5a5', '#ef4444', '#7f1d1d'] },
            { name: 'Jupiter', orbitR: baseR * 0.49, speed: 0.0002,  size: baseR * 0.028, colors: ['#fed7aa', '#f97316', '#9a3412'] },
            { name: 'Saturn',  orbitR: baseR * 0.64, speed: 0.00015, size: baseR * 0.023, isSaturn: true },
            { name: 'Uranus',  orbitR: baseR * 0.78, speed: 0.00011, size: baseR * 0.017, colors: ['#a5f3fc', '#06b6d4', '#155e75'] },
            { name: 'Neptune', orbitR: baseR * 0.92, speed: 0.00008, size: baseR * 0.016, colors: ['#93c5fd', '#3b82f6', '#1e3a8a'] }
        ];

        // Draw Orbital Ellipse Rings
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
        ctx.lineWidth = 1;
        planets.forEach(p => {
            ctx.beginPath();
            ctx.arc(sunX, sunY, p.orbitR, 0, Math.PI * 2);
            ctx.stroke();
        });
        ctx.restore();

        // Draw Sun at the Center of Orbits
        drawSun(sunX, sunY, sunRadius, time);

        // Draw Orbiting Planets
        planets.forEach((p, idx) => {
            const angle = time * p.speed + idx * 1.1; // Stagger initial angles
            const px = sunX + Math.cos(angle) * p.orbitR;
            const py = sunY + Math.sin(angle) * p.orbitR;

            if (p.isSaturn) {
                drawSaturnSystem(px, py, p.size);
            } else {
                drawPlanetSphere(px, py, p.size, p.colors);
            }

            // Draw Earth's Moon
            if (p.hasMoon) {
                const moonAngle = time * 0.0025;
                const moonDist = p.size * 2.2;
                const mx = px + Math.cos(moonAngle) * moonDist;
                const my = py + Math.sin(moonAngle) * moonDist;
                drawPlanetSphere(mx, my, p.size * 0.3, ['#ffffff', '#cbd5e1', '#475569']);
            }
        });

        requestAnimationFrame(animateCosmos);
    }

    animateCosmos();

// Keyboard Skills Mapping
const skillMap = {
    '1': 'Docker', '2': 'Postman', '3': 'React.js', '4': 'MongoDB', '5': 'Linux', '6': 'Apache Pig',
    'q': 'C/C++', 'w': 'Python', 'e': 'Java', 'r': 'PHP', 't': 'JavaScript', 'y': 'HTML',
    'a': 'CSS', 's': 'Spring Boot', 'd': 'PostgreSQL', 'f': 'Pandas', 'g': 'NumPy', 'h': 'Power BI',
    'z': 'Scikit-learn', 'x': 'GitHub', 'c': 'OOPs', 'v': 'Software Development', 'b': 'AI & Machine Learning', 'n': 'Amazon Web Security'
};

// Musical Notes Mapping (Frequencies in Hz)
let audioCtx;
const noteFrequencies = {
    '1': 261.63, '2': 293.66, '3': 329.63, '4': 349.23, '5': 392.00, '6': 440.00, // C4 to A4 (Warm middle piano notes)
    'q': 493.88, 'w': 523.25, 'e': 587.33, 'r': 659.25, 't': 698.46, 'y': 783.99, // B4 to G5 (Bright singing melody)
    'a': 880.00, 's': 987.77, 'd': 1046.50, 'f': 1174.66, 'g': 1318.51, 'h': 1396.91, // A5 to F6 (Sweet high melody)
    'z': 1567.98, 'x': 1760.00, 'c': 1975.53, 'v': 2093.00, 'b': 2349.32, 'n': 2637.02 // G6 to E7 (Sparkling crystal chimes)
};

function playNote(key) {
    const frequency = noteFrequencies[key];
    if (!frequency) return;
    
    // Initialize AudioContext if it doesn't exist
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    
    // Attempt to resume, but browsers require click/touch first
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = 'sine'; // Soft tone
    osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);
    
    // Envelope: louder initial attack, slower decay to be clearly audible
    gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime); // Louder
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.6);
}

// Global unlock for AudioContext so hover works
window.addEventListener('click', () => {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}, { once: true });

const activeSkillDisplay = document.getElementById('active-skill-display');
const isoKeys = document.querySelectorAll('.iso-key');
const keyboardWrapper = document.querySelector('.keyboard-wrapper');
const isoKeyboard = document.querySelector('.isometric-keyboard');

// 360 Degree Drag-to-Rotate Logic
let isDragging = false;
let previousMousePosition = { x: 0, y: 0 };
let currentRotX = 60;
let currentRotZ = -45;

if (keyboardWrapper && isoKeyboard) {
    // Desktop Mouse Events
    keyboardWrapper.addEventListener('mousedown', (e) => {
        isDragging = true;
        keyboardWrapper.style.cursor = 'grabbing';
        previousMousePosition = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('mousemove', (e) => {
        if (isDragging) {
            const deltaMove = {
                x: e.clientX - previousMousePosition.x,
                y: e.clientY - previousMousePosition.y
            };
            currentRotZ += deltaMove.x * 0.5;
            currentRotX -= deltaMove.y * 0.5;
            isoKeyboard.style.transform = `rotateX(${currentRotX}deg) rotateZ(${currentRotZ}deg)`;
            previousMousePosition = { x: e.clientX, y: e.clientY };
        }
    });

    window.addEventListener('mouseup', () => {
        isDragging = false;
        if (keyboardWrapper) keyboardWrapper.style.cursor = 'grab';
    });

    // Mobile Touch Events
    keyboardWrapper.addEventListener('touchstart', (e) => {
        isDragging = true;
        previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
        if (isDragging) {
            const deltaMove = {
                x: e.touches[0].clientX - previousMousePosition.x,
                y: e.touches[0].clientY - previousMousePosition.y
            };
            // Slightly faster rotation for mobile screens
            currentRotZ += deltaMove.x * 0.8;
            currentRotX -= deltaMove.y * 0.8;
            isoKeyboard.style.transform = `rotateX(${currentRotX}deg) rotateZ(${currentRotZ}deg)`;
            previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }
    }, { passive: true });

    window.addEventListener('touchend', () => {
        isDragging = false;
    });
}

function handleKeyPress(keyStr) {
    const keyEl = document.querySelector(`.iso-key[data-key="${keyStr}"]`);
    if (keyEl && !keyEl.classList.contains('active')) { // Prevent repeating if already held
        keyEl.classList.add('active');
        playNote(keyStr); // Play the musical note
        const skill = skillMap[keyStr];
        if (skill && activeSkillDisplay) {
            activeSkillDisplay.innerText = skill;
            if (typeof gsap !== 'undefined') {
                gsap.fromTo(activeSkillDisplay, 
                    { scale: 0.8, opacity: 0 }, 
                    { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' }
                );
            }
        }
    }
}

function handleKeyRelease(keyStr) {
    const keyEl = document.querySelector(`.iso-key[data-key="${keyStr}"]`);
    if (keyEl) {
        keyEl.classList.remove('active');
    }
}

window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    const key = e.key.toLowerCase();
    if (skillMap[key]) {
        handleKeyPress(key);
    }
});

window.addEventListener('keyup', (e) => {
    const key = e.key.toLowerCase();
    if (skillMap[key]) {
        handleKeyRelease(key);
    }
});

isoKeys.forEach(key => {
    // Touch/Mouse interaction
    key.addEventListener('mouseenter', () => handleKeyPress(key.dataset.key));
    key.addEventListener('mousedown', () => handleKeyPress(key.dataset.key));
    key.addEventListener('mouseup', () => handleKeyRelease(key.dataset.key));
    key.addEventListener('mouseleave', () => handleKeyRelease(key.dataset.key));
});

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            initParticles();
        });
    }
}

// =========================================
// 3D Volumetric Avatar Turntable (Scroll-Driven 360° Spin)
// =========================================
(function initVolumetricAvatar3D() {
    const section = document.getElementById('avatar-showcase');
    const stageWrap = document.getElementById('avatar-stage-wrap');
    const sceneEl = document.getElementById('avatar-space-scene');
    const canvas = document.getElementById('avatar-3d-canvas');
    if (!section || !stageWrap || !sceneEl || !canvas) return;

    const ctx = canvas.getContext('2d');
    const angleBadge = document.getElementById('avatar-angle-badge');

    const CONFIG = {
        totalFrames: 60,
        framesPerSheet: 10,
        numSheets: 6,
        frameWidth: 300,
        frameHeight: 840
    };

    const sheets = [];
    const sheetReady = new Array(CONFIG.numSheets).fill(false);

    // State: scrollAngle (0..360) + manual drag offset
    let scrollAngle = 0;
    let manualOffset = 0;
    let targetManualOffset = 0;
    let isPointerDown = false;
    let isDraggingAvatar = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragStartOffset = 0;
    let lastDrawIndex = -1;
    let lastRenderedDeg = null;

    // Keep --nav-h synced with exact navbar height so mobile sticky stage never overlaps
    const navbarEl = document.querySelector('.navbar');
    function syncNavbarHeight() {
        if (navbarEl) {
            const topGap = navbarEl.offsetTop || 0;
            document.documentElement.style.setProperty('--nav-h', `${navbarEl.offsetHeight + topGap}px`);
        }
    }
    syncNavbarHeight();
    window.addEventListener('resize', syncNavbarHeight, { passive: true });

    function normalizeDeg(deg) {
        return ((deg % 360) + 360) % 360;
    }

    function drawFrameByAngle(rawDeg, forceRedraw = false) {
        const deg = normalizeDeg(rawDeg);
        const frameFloat = (deg / 360) * CONFIG.totalFrames;
        const frameIdx = Math.floor(frameFloat) % CONFIG.totalFrames;
        const sheetIdx = Math.floor(frameIdx / CONFIG.framesPerSheet);
        const colIdx = frameIdx % CONFIG.framesPerSheet;

        if (forceRedraw || lastRenderedDeg === null || Math.abs(deg - lastRenderedDeg) > 0.01) {
            lastRenderedDeg = deg;
            const roundedDeg = Math.round(deg);
            sceneEl.style.setProperty('--avatar-deg', deg.toFixed(2));
            if (angleBadge) angleBadge.textContent = `${String(roundedDeg).padStart(3, '0')}°`;
        }

        // Draw crisp sprite frame if its sheet is decoded (fallback to closest loaded sheet)
        let drawSheetIdx = sheetIdx;
        let drawColIdx = colIdx;
        if (!sheetReady[drawSheetIdx]) {
            if (sheetReady[0]) {
                drawSheetIdx = 0;
                drawColIdx = 0;
            } else {
                return;
            }
        }

        if (!forceRedraw && frameIdx === lastDrawIndex && drawSheetIdx === sheetIdx) return;
        lastDrawIndex = (drawSheetIdx === sheetIdx) ? frameIdx : -1;

        ctx.clearRect(0, 0, CONFIG.frameWidth, CONFIG.frameHeight);
        ctx.drawImage(
            sheets[drawSheetIdx],
            drawColIdx * CONFIG.frameWidth,
            0,
            CONFIG.frameWidth,
            CONFIG.frameHeight,
            0,
            0,
            CONFIG.frameWidth,
            CONFIG.frameHeight
        );
    }

    // Load Sheet 0 immediately for instant front portrait, then remaining sheets
    for (let s = 0; s < CONFIG.numSheets; s++) {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
            sheetReady[s] = true;
            drawFrameByAngle(scrollAngle + manualOffset, true);
        };
        img.src = `assets/avatar/avatar_sheet_${s}.webp`;
        sheets.push(img);
    }

    // GSAP ScrollTrigger: Spin full 360° smoothly as user scrolls down toward Skills
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        const scrollState = { deg: 0 };
        gsap.to(scrollState, {
            deg: 360,
            ease: 'none',
            scrollTrigger: {
                trigger: section,
                start: 'top 35%',
                end: 'bottom 96%',
                scrub: 0.25,
                onUpdate: () => {
                    scrollAngle = scrollState.deg;
                }
            }
        });
    }

    // Smooth Render Loop & Scroll-Driven Flowing Skills Constellation
    const constellationEl = document.querySelector('.avatar-constellation-stage');
    const skillOrbs = Array.from(document.querySelectorAll('.skill-orb'));

    // Disjoint 2-lane curved orbital arc anchors for left & right desktop flanks (9 slots per side -> zero overlap)
    const DESKTOP_ARC_SLOTS = [
        { x: 455, y: -200, z: 20 },
        { x: 245, y: -150, z: -15 },
        { x: 470, y: -100, z: 35 },
        { x: 255, y: -50,  z: 0 },
        { x: 475, y: 0,    z: 30 },
        { x: 255, y: 50,   z: -20 },
        { x: 470, y: 100,  z: 25 },
        { x: 245, y: 150,  z: -10 },
        { x: 455, y: 200,  z: 15 }
    ];

    function clamp01(v) {
        return v < 0 ? 0 : (v > 1 ? 1 : v);
    }

    function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }

    function getOrbEmergence(order, total, progress) {
        const revealStart = (order / Math.max(total, 1)) * 0.36;
        return easeOutCubic(clamp01((progress + 0.04 - revealStart) / 0.20));
    }

    function updateSkillsFlow(nowMs) {
        const totalOrbs = skillOrbs.length;
        if (!totalOrbs) return;
        const isMobile = window.innerWidth <= 968;
        const progress = clamp01(scrollAngle / 360);
        const rotRad = ((scrollAngle + manualOffset) * Math.PI) / 180;
        const timeSec = nowMs * 0.001;

        if (!isMobile && constellationEl) {
            const cw = constellationEl.clientWidth || 1160;
            const ch = constellationEl.clientHeight || 620;
            // Scale cleanly so outer lane clears 100vw and inner lane clears centered avatar
            const scaleX = Math.min(1.06, Math.max(0.76, cw / 1180));
            const scaleY = Math.min(1.06, Math.max(0.68, (ch - 70) / 480));

            for (let i = 0; i < totalOrbs; i++) {
                const orb = skillOrbs[i];
                const side = orb.dataset.side === 'left' ? -1 : 1;
                const slotIdx = Number(orb.dataset.slot) || 0;
                const order = Number(orb.dataset.order) || 0;
                const anchor = DESKTOP_ARC_SLOTS[slotIdx] || DESKTOP_ARC_SLOTS[0];
                const eased = getOrbEmergence(order, totalOrbs, progress);

                // Base target position along non-overlapping 2-lane flanking arcs
                const targetX = side * anchor.x * scaleX;
                const targetY = anchor.y * scaleY;

                // Smooth entry trajectory spiraling outward from avatar aura + gentle orbital current
                const spinFlowPhase = order * 0.72 + rotRad * 1.35 + timeSec * 1.15;
                const flowX = Math.cos(spinFlowPhase) * 7 * eased;
                const flowY = Math.sin(spinFlowPhase * 1.1) * 8 * eased;

                // Pre-emergence tucked state slightly closer to central spine & lower
                const curX = targetX * (0.35 + 0.65 * eased) + flowX;
                const curY = targetY + (1 - eased) * 42 + flowY;
                const curScale = 0.58 + 0.42 * eased;
                const curZ = anchor.z * eased;

                orb.style.opacity = eased.toFixed(3);
                orb.style.transform = `translate3d(calc(-50% + ${curX.toFixed(1)}px), calc(-50% + ${curY.toFixed(1)}px), ${curZ.toFixed(1)}px) scale(${curScale.toFixed(3)})`;
            }
        } else {
            // Mobile: clean grid beneath compact avatar with alternating left/right emergence & gentle vertical wave
            for (let i = 0; i < totalOrbs; i++) {
                const orb = skillOrbs[i];
                const side = orb.dataset.side === 'left' ? -1 : 1;
                const order = Number(orb.dataset.order) || 0;
                const eased = getOrbEmergence(order, totalOrbs, progress);

                const wavePhase = order * 0.65 + rotRad * 1.2 + timeSec * 1.2;
                const floatY = Math.sin(wavePhase) * 3.5 * eased;
                const slideX = side * (1 - eased) * 26;
                const slideY = (1 - eased) * 18 + floatY;
                const curScale = 0.8 + 0.2 * eased;

                orb.style.opacity = eased.toFixed(3);
                orb.style.transform = `translate3d(${slideX.toFixed(1)}px, ${slideY.toFixed(1)}px, 0px) scale(${curScale.toFixed(3)})`;
            }
        }
    }

    function tick(now) {
        manualOffset += (targetManualOffset - manualOffset) * 0.14;
        if (Math.abs(targetManualOffset - manualOffset) < 0.02) {
            manualOffset = targetManualOffset;
        }

        drawFrameByAngle(scrollAngle + manualOffset);
        updateSkillsFlow(now);
        requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    // Interactive Horizontal Drag-to-Spin + Desktop Mouse 3D Stage Tilt Parallax
    stageWrap.addEventListener('pointerdown', (e) => {
        isPointerDown = true;
        isDraggingAvatar = e.pointerType === 'mouse';
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        dragStartOffset = targetManualOffset;
        if (e.pointerType === 'mouse') {
            try { stageWrap.setPointerCapture(e.pointerId); } catch (_) {}
        }
    });

    stageWrap.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'mouse') {
            const rect = stageWrap.getBoundingClientRect();
            const pctX = (e.clientX - rect.left) / rect.width - 0.5;
            const pctY = (e.clientY - rect.top) / rect.height - 0.5;
            sceneEl.style.transform = `rotateY(${(pctX * 14).toFixed(2)}deg) rotateX(${(-pctY * 8).toFixed(2)}deg)`;
        }

        if (!isPointerDown) return;

        const deltaX = e.clientX - dragStartX;
        const deltaY = e.clientY - dragStartY;

        if (!isDraggingAvatar) {
            if (Math.abs(deltaY) > 10 && Math.abs(deltaY) > Math.abs(deltaX)) {
                isPointerDown = false;
                return;
            }
            if (Math.abs(deltaX) > 8 && Math.abs(deltaX) >= Math.abs(deltaY)) {
                isDraggingAvatar = true;
                try { stageWrap.setPointerCapture(e.pointerId); } catch (_) {}
            }
        }

        if (isDraggingAvatar) {
            targetManualOffset = dragStartOffset + deltaX * 0.65;
        }
    });

    const stopDrag = () => {
        isPointerDown = false;
        isDraggingAvatar = false;
    };
    stageWrap.addEventListener('pointerup', stopDrag);
    stageWrap.addEventListener('pointercancel', stopDrag);
    stageWrap.addEventListener('mouseleave', () => {
        isPointerDown = false;
        isDraggingAvatar = false;
        sceneEl.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
})();

// =========================================
// Filterable Card Showcases (Projects + Certifications)
// =========================================
(function initFilterableShowcases() {
    const reducedMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    const isReducedMotion = () => Boolean(reducedMotionQuery && reducedMotionQuery.matches);

    function animateVisibleCards(targets, delayStep = 0.05) {
        if (!targets.length || isReducedMotion()) return;

        if (typeof gsap !== 'undefined') {
            gsap.killTweensOf(targets);
            gsap.fromTo(
                targets,
                { y: 20, opacity: 0, scale: 0.985 },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 0.45,
                    stagger: delayStep,
                    ease: 'power3.out',
                    clearProps: 'transform,opacity'
                }
            );
            return;
        }

        // Pure CSS fallback transition when GSAP is unavailable
        targets.forEach((el, idx) => {
            el.classList.remove('is-entering');
            el.style.animationDelay = `${Math.min(idx * 40, 240)}ms`;
            void el.offsetWidth;
            el.classList.add('is-entering');
        });
    }

    function initShowcase({
        containerId,
        wrapSelector,
        filterSelector,
        catDatasetKey,
        filterDatasetKey,
        extraDatasetKey,
        toggleBtnId,
        toggleLabelId,
        collapsedText,
        expandedText
    }) {
        const grid = document.getElementById(containerId);
        if (!grid) return;

        const wraps = Array.from(grid.querySelectorAll(wrapSelector));
        const filterButtons = Array.from(document.querySelectorAll(filterSelector));
        const toggleBtn = document.getElementById(toggleBtnId);
        const toggleLabel = document.getElementById(toggleLabelId);

        let activeFilter = 'all';
        let isExpanded = false;

        function applyFilterAndLayout(animateCards = true, animateAllMatches = false) {
            const toAnimate = [];

            wraps.forEach((wrap) => {
                const cat = wrap.dataset[catDatasetKey];
                const isExtra = wrap.dataset[extraDatasetKey] === 'true';
                const matchesFilter = activeFilter === 'all' || cat === activeFilter;
                const shouldShow = matchesFilter && (activeFilter !== 'all' || !isExtra || isExpanded);

                const wasHidden = wrap.classList.contains('is-hidden');
                wrap.classList.toggle('is-hidden', !shouldShow);

                if (shouldShow && animateCards && (animateAllMatches || wasHidden)) {
                    toAnimate.push(wrap);
                }
            });

            if (toggleBtn) {
                toggleBtn.style.display = activeFilter === 'all' ? 'inline-flex' : 'none';
                toggleBtn.classList.toggle('is-expanded', isExpanded);
                toggleBtn.setAttribute('aria-expanded', String(isExpanded));
                if (toggleLabel) {
                    toggleLabel.textContent = isExpanded ? expandedText : collapsedText;
                }
            }

            if (toAnimate.length) {
                animateVisibleCards(toAnimate);
            }

            if (typeof ScrollTrigger !== 'undefined') {
                ScrollTrigger.refresh();
            }
        }

        filterButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const next = btn.dataset[filterDatasetKey] || 'all';
                if (next === activeFilter) return;
                activeFilter = next;
                filterButtons.forEach((b) => {
                    const isActive = b === btn;
                    b.classList.toggle('active', isActive);
                    b.setAttribute('aria-selected', String(isActive));
                });
                applyFilterAndLayout(true, true);
            });
        });

        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                isExpanded = !isExpanded;
                applyFilterAndLayout(true, false);
            });
        }

        // Initial layout setup
        applyFilterAndLayout(false);

        // Smooth scroll entrance on initially visible cards
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && !isReducedMotion()) {
            wraps.filter((w) => !w.classList.contains('is-hidden')).forEach((wrap, idx) => {
                gsap.fromTo(
                    wrap,
                    { y: 32, opacity: 0, scale: 0.985 },
                    {
                        scrollTrigger: {
                            trigger: wrap,
                            start: 'top 90%',
                            once: true
                        },
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: 0.6,
                        delay: (idx % 3) * 0.08,
                        ease: 'power3.out',
                        clearProps: 'transform,opacity'
                    }
                );
            });
        }
    }

    initShowcase({
        containerId: 'projects-split-grid',
        wrapSelector: '.project-split-wrap',
        filterSelector: '.projects-filters .filter-pill',
        catDatasetKey: 'category',
        filterDatasetKey: 'filter',
        extraDatasetKey: 'extra',
        toggleBtnId: 'projects-toggle-btn',
        toggleLabelId: 'projects-toggle-label',
        collapsedText: 'Show All 12 Projects (6 more)',
        expandedText: 'Show Fewer Projects'
    });

    initShowcase({
        containerId: 'cert-grid',
        wrapSelector: '.cert-card-wrap',
        filterSelector: '.cert-filters .cert-filter-pill',
        catDatasetKey: 'certCat',
        filterDatasetKey: 'certFilter',
        extraDatasetKey: 'certExtra',
        toggleBtnId: 'cert-toggle-btn',
        toggleLabelId: 'cert-toggle-label',
        collapsedText: 'Show All 30 Certifications (24 more)',
        expandedText: 'Show Featured Certifications'
    });

})();

// =========================================
// 3D Curved Achievements Carousel & Lightbox
// =========================================
(function initAchievements3DCarouselAndLightbox() {
    const stage = document.getElementById('ach-cinema-stage');
    const viewport = document.getElementById('ach-cinema-viewport');
    const track = document.getElementById('ach-cylinder-track');
    if (!stage || !viewport || !track) return;

    const allSlides = Array.from(track.querySelectorAll('.ach-slide'));
    const filterButtons = Array.from(document.querySelectorAll('#achievements .ach-filter-pill'));
    const prevBtn = document.getElementById('ach-prev-btn');
    const nextBtn = document.getElementById('ach-next-btn');
    const meterViewport = document.getElementById('ach-meter-viewport');
    const meterScale = document.getElementById('ach-meter-scale');
    const meterReticle = meterViewport ? meterViewport.querySelector('.ach-meter-reticle') : null;

    const activeRankEl = document.getElementById('ach-active-rank');
    const activeCatEl = document.getElementById('ach-active-cat');
    const activeTitleEl = document.getElementById('ach-active-title');
    const activeOrgEl = document.getElementById('ach-active-org');
    const frameCounterEl = document.getElementById('ach-frame-counter');
    const inspectBtn = document.getElementById('ach-inspect-btn');

    const lightbox = document.getElementById('ach-lightbox');
    const lbImg = document.getElementById('ach-lb-img');
    const lbBadge = document.getElementById('ach-lb-badge');
    const lbTitle = document.getElementById('ach-lb-title');
    const lbOrg = document.getElementById('ach-lb-org');
    const lbClose = document.getElementById('ach-lb-close');
    const lbPrev = document.getElementById('ach-lb-prev');
    const lbNext = document.getElementById('ach-lb-next');

    if (!allSlides.length) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hoverCapableQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const AUTO_SPEED = 0.28;
    const AUTO_COOLDOWN_MS = 2200;

    let activeSlides = allSlides.slice();
    let currentPos = 0;
    let targetPos = 0;
    let rafId = null;
    let lastActiveIdx = -1;
    let meterTicks = [];
    let wheelSnapTimer = null;
    let autoWakeTimer = null;
    let lbCurrentIndex = 0;
    let lastTrigger = null;
    let lastRafTime = 0;
    let isInView = true;
    let isHoverPaused = false;
    let isStageDragging = false;
    let isMeterScrubbing = false;
    let isSettlingToTarget = false;
    let autoDirection = 1;
    let autoResumeAt = 0;

    function mod(n, m) {
        return ((n % m) + m) % m;
    }

    function buildExposureMeter() {
        if (!meterScale) return;
        const stops = ['3', '2', '1', '0', '1', '2', '3'];
        meterScale.innerHTML = '';
        meterTicks = [];

        const totalTicks = (stops.length - 1) * 3 + 1;
        for (let i = 0; i < totalTicks; i++) {
            const tick = document.createElement('span');
            tick.className = 'ach-meter-tick';
            if (i % 3 === 0) {
                const stopLabel = stops[i / 3];
                tick.classList.add('is-major');
                if (i === 9) tick.classList.add('is-zero');

                const num = document.createElement('span');
                num.className = 'ach-meter-num';
                num.textContent = stopLabel;
                tick.appendChild(num);
            }
            meterScale.appendChild(tick);
            meterTicks.push(tick);
        }
    }

    function getStageGeometry() {
        const w = viewport.clientWidth || window.innerWidth || 1080;
        if (w < 620) {
            return { stepPx: 222, tiltPerStep: 0.24, arcDepth: 480, baseZ: 135, perspective: 920 };
        }
        if (w < 920) {
            return { stepPx: 278, tiltPerStep: 0.255, arcDepth: 680, baseZ: 170, perspective: 920 };
        }
        return { stepPx: 286, tiltPerStep: 0.265, arcDepth: 880, baseZ: 210, perspective: 920 };
    }

    function isCircularMode() {
        return activeSlides.length >= 6;
    }

    function clampOrWrapTarget(pos) {
        if (!activeSlides.length) return 0;
        if (isCircularMode()) return pos;
        return Math.max(0, Math.min(activeSlides.length - 1, pos));
    }

    function getNormalizedIndex(pos) {
        const n = activeSlides.length;
        if (!n) return 0;
        if (isCircularMode()) return mod(Math.round(pos), n);
        return Math.max(0, Math.min(n - 1, Math.round(pos)));
    }

    function updateMetadataConsole(idx) {
        const slide = activeSlides[idx];
        if (!slide) return;

        if (activeRankEl) activeRankEl.textContent = slide.dataset.rank || '';
        if (activeCatEl) activeCatEl.textContent = slide.dataset.catLabel || '';
        if (activeTitleEl) activeTitleEl.textContent = slide.dataset.title || '';
        if (activeOrgEl) activeOrgEl.textContent = slide.dataset.org || '';
        if (frameCounterEl) {
            const cur = String(idx + 1).padStart(2, '0');
            const tot = String(activeSlides.length).padStart(2, '0');
            frameCounterEl.textContent = `${cur} / ${tot}`;
        }
    }

    function renderCylinderFrame() {
        const n = activeSlides.length;
        if (!n) return;

        const { stepPx, tiltPerStep, arcDepth, baseZ, perspective } = getStageGeometry();
        const circular = isCircularMode();
        const centerIdx = getNormalizedIndex(currentPos);

        if (centerIdx !== lastActiveIdx) {
            lastActiveIdx = centerIdx;
            updateMetadataConsole(centerIdx);
        }

        for (let i = 0; i < n; i++) {
            const slide = activeSlides[i];
            let delta = i - currentPos;

            if (circular) {
                delta = mod(delta, n);
                if (delta > n / 2) delta -= n;
            }

            const absDelta = Math.abs(delta);
            const isCenter = i === centerIdx && absDelta < 0.55;
            slide.classList.toggle('is-center', isCenter);

            if (absDelta > 2.65) {
                slide.style.opacity = '0';
                slide.style.pointerEvents = 'none';
                slide.style.zIndex = '0';
                continue;
            }

            const theta = Math.max(-0.74, Math.min(0.74, delta * tiltPerStep));
            const z = arcDepth * (1 - Math.cos(theta)) - baseZ;
            const screenScale = perspective / (perspective - z);
            const spreadDelta = delta * (1 + 0.025 * absDelta * absDelta);
            const x = (stepPx * spreadDelta) / screenScale;
            const opacity = absDelta > 2.05 ? Math.max(0, 1 - (absDelta - 2.05) / 0.6) : 1;

            slide.style.transform = `translate3d(${x.toFixed(2)}px, 0px, ${z.toFixed(2)}px) rotateY(${(-theta).toFixed(4)}rad)`;
            slide.style.opacity = opacity.toFixed(3);
            slide.style.pointerEvents = opacity > 0.15 ? 'auto' : 'none';
            slide.style.zIndex = String(Math.round(100 - absDelta * 20));
        }

        if (meterReticle) {
            let progress = 0.5;
            if (n > 1) {
                if (circular) {
                    const u = mod(currentPos, n);
                    progress = u <= n - 1 ? u / (n - 1) : n - u;
                } else {
                    progress = Math.max(0, Math.min(1, currentPos / (n - 1)));
                }
            }
            meterReticle.style.left = `calc(14px + (100% - 28px) * ${progress.toFixed(4)})`;
        }
    }

    function pauseAutoTemporarily(ms = AUTO_COOLDOWN_MS) {
        autoResumeAt = performance.now() + ms;
        clearTimeout(autoWakeTimer);
        autoWakeTimer = setTimeout(() => {
            scheduleRender();
        }, ms + 25);
    }

    function canAutoDrift(now) {
        return (
            !reducedMotionQuery.matches &&
            isInView &&
            !document.hidden &&
            (!lightbox || lightbox.hidden) &&
            !isStageDragging &&
            !isMeterScrubbing &&
            !isHoverPaused &&
            now >= autoResumeAt &&
            activeSlides.length > 1
        );
    }

    function tickAnimation(now) {
        const timestamp = typeof now === 'number' ? now : performance.now();
        const dt = lastRafTime ? Math.min(0.1, Math.max(0.004, (timestamp - lastRafTime) / 1000)) : 0.0167;
        lastRafTime = timestamp;

        if (reducedMotionQuery.matches) {
            currentPos = targetPos;
            isSettlingToTarget = false;
            renderCylinderFrame();
            rafId = null;
            return;
        }

        if (isSettlingToTarget) {
            const diff = targetPos - currentPos;
            if (Math.abs(diff) < 0.0018) {
                currentPos = targetPos;
                isSettlingToTarget = false;
            } else {
                const factor = 1 - Math.exp(-12 * dt);
                currentPos += diff * factor;
            }
            renderCylinderFrame();
        } else if (canAutoDrift(timestamp)) {
            if (isCircularMode()) {
                currentPos += AUTO_SPEED * dt;
            } else {
                const maxIdx = activeSlides.length - 1;
                currentPos += autoDirection * AUTO_SPEED * dt;
                if (currentPos >= maxIdx) {
                    currentPos = maxIdx;
                    autoDirection = -1;
                    pauseAutoTemporarily(700);
                } else if (currentPos <= 0) {
                    currentPos = 0;
                    autoDirection = 1;
                    pauseAutoTemporarily(700);
                }
            }
            targetPos = currentPos;
            renderCylinderFrame();
        }

        if (isSettlingToTarget || canAutoDrift(timestamp)) {
            rafId = requestAnimationFrame(tickAnimation);
        } else {
            rafId = null;
        }
    }

    function scheduleRender() {
        if (reducedMotionQuery.matches) {
            currentPos = targetPos;
            isSettlingToTarget = false;
            renderCylinderFrame();
            return;
        }
        if (!isSettlingToTarget && !canAutoDrift(performance.now())) {
            return;
        }
        if (rafId === null) {
            lastRafTime = performance.now();
            rafId = requestAnimationFrame(tickAnimation);
        }
    }

    function stepCarousel(delta) {
        if (!activeSlides.length) return;
        pauseAutoTemporarily();
        const snapped = Math.round(targetPos) + delta;
        targetPos = clampOrWrapTarget(snapped);
        isSettlingToTarget = true;
        scheduleRender();
    }

    function glideToSlideIndex(targetIdx) {
        const n = activeSlides.length;
        if (!n) return;
        pauseAutoTemporarily();
        if (isCircularMode()) {
            let delta = mod(targetIdx - mod(Math.round(targetPos), n), n);
            if (delta > n / 2) delta -= n;
            targetPos = Math.round(targetPos) + delta;
        } else {
            targetPos = Math.max(0, Math.min(n - 1, targetIdx));
        }
        isSettlingToTarget = true;
        scheduleRender();
    }

    function renderLightbox(idx) {
        const n = activeSlides.length;
        if (!lightbox || !n) return;
        lbCurrentIndex = mod(idx, n);
        const slide = activeSlides[lbCurrentIndex];
        const sourceImg = slide.querySelector('img');

        if (lbImg && sourceImg) {
            lbImg.src = sourceImg.currentSrc || sourceImg.src;
            lbImg.alt = sourceImg.alt || '';
        }
        if (lbBadge) lbBadge.textContent = slide.dataset.rank || '';
        if (lbTitle) lbTitle.textContent = slide.dataset.title || '';
        if (lbOrg) lbOrg.textContent = slide.dataset.org || '';

        glideToSlideIndex(lbCurrentIndex);
    }

    function openLightboxAt(idx, triggerEl) {
        if (!lightbox || !activeSlides.length) return;
        lastTrigger = triggerEl || inspectBtn;
        renderLightbox(idx);
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
        if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
        if (!lightbox || lightbox.hidden) return;
        lightbox.hidden = true;
        document.body.style.overflow = '';
        if (lastTrigger && typeof lastTrigger.focus === 'function') {
            lastTrigger.focus();
        }
        pauseAutoTemporarily(1400);
    }

    // Category Filter Tabs
    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filterVal = btn.dataset.achFilter || 'all';
            filterButtons.forEach((b) => {
                const isSelected = b === btn;
                b.classList.toggle('active', isSelected);
                b.setAttribute('aria-selected', isSelected ? 'true' : 'false');
            });

            activeSlides = [];
            allSlides.forEach((slide) => {
                const match = filterVal === 'all' || slide.dataset.achCat === filterVal;
                slide.classList.toggle('is-filtered-out', !match);
                if (match) activeSlides.push(slide);
            });

            currentPos = 0;
            targetPos = 0;
            autoDirection = 1;
            isSettlingToTarget = false;
            lastActiveIdx = -1;
            pauseAutoTemporarily(1400);
            renderCylinderFrame();
        });
    });

    // Shutter Prev / Next Controls & Inspect Button
    if (prevBtn) prevBtn.addEventListener('click', () => stepCarousel(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepCarousel(1));
    if (inspectBtn) {
        inspectBtn.addEventListener('click', () => {
            openLightboxAt(getNormalizedIndex(currentPos), inspectBtn);
        });
    }

    // Stage Pointer Drag / Swipe + Tap to Glide or Open Lightbox
    let dragPointerId = null;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragStartPos = 0;
    let dragMoved = false;
    let dragAxisLocked = null;
    let lastMoveX = 0;
    let lastMoveTime = 0;
    let dragVelocity = 0;

    viewport.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        dragPointerId = e.pointerId;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        dragStartPos = currentPos;
        dragMoved = false;
        dragAxisLocked = null;
        isStageDragging = false;
        isSettlingToTarget = false;
        lastMoveX = e.clientX;
        lastMoveTime = performance.now();
        dragVelocity = 0;
    });

    viewport.addEventListener('pointermove', (e) => {
        if (e.pointerId !== dragPointerId) return;
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;

        if (!dragAxisLocked) {
            if (Math.hypot(dx, dy) < 6) return;
            if (Math.abs(dy) > Math.abs(dx) * 1.15) {
                dragPointerId = null;
                return;
            }
            dragAxisLocked = 'x';
            dragMoved = true;
            isStageDragging = true;
            viewport.classList.add('is-dragging');
            try { viewport.setPointerCapture(e.pointerId); } catch (_) {}
        }

        const { stepPx } = getStageGeometry();
        const nextPos = clampOrWrapTarget(dragStartPos - dx / stepPx);
        const now = performance.now();
        const dt = Math.max(8, now - lastMoveTime);
        dragVelocity = -(e.clientX - lastMoveX) / stepPx / dt;
        lastMoveX = e.clientX;
        lastMoveTime = now;

        targetPos = nextPos;
        currentPos = nextPos;
        renderCylinderFrame();
    });

    function finishStagePointer(e) {
        if (e.pointerId !== dragPointerId) return;
        const wasMoved = dragMoved;
        dragPointerId = null;
        dragAxisLocked = null;
        isStageDragging = false;
        viewport.classList.remove('is-dragging');

        if (wasMoved) {
            pauseAutoTemporarily();
            const momentumStops = Math.max(-1.6, Math.min(1.6, dragVelocity * 110));
            targetPos = clampOrWrapTarget(Math.round(currentPos + momentumStops));
            isSettlingToTarget = true;
            scheduleRender();
            return;
        }

        const clickedSlide = e.target.closest('.ach-slide');
        if (clickedSlide) {
            const slideIdx = activeSlides.indexOf(clickedSlide);
            if (slideIdx === -1) return;
            if (slideIdx === getNormalizedIndex(currentPos)) {
                openLightboxAt(slideIdx, inspectBtn);
            } else {
                glideToSlideIndex(slideIdx);
            }
        } else {
            scheduleRender();
        }
    }

    viewport.addEventListener('pointerup', finishStagePointer);
    viewport.addEventListener('pointercancel', finishStagePointer);

    // Horizontal Trackpad / Shift+Wheel Scrubbing (never blocks vertical page scroll)
    viewport.addEventListener('wheel', (e) => {
        const horizontalIntent = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
        if (!horizontalIntent) return;
        e.preventDefault();

        pauseAutoTemporarily();
        const rawDelta = Math.abs(e.deltaX) >= Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        targetPos = clampOrWrapTarget(targetPos + rawDelta / 240);
        isSettlingToTarget = true;
        scheduleRender();

        clearTimeout(wheelSnapTimer);
        wheelSnapTimer = setTimeout(() => {
            targetPos = clampOrWrapTarget(Math.round(targetPos));
            isSettlingToTarget = true;
            scheduleRender();
        }, 160);
    }, { passive: false });

    // Exposure Meter Bar Click & Drag Scrubbing
    if (meterViewport) {
        let meterScrubId = null;

        function scrubMeterToClientX(clientX) {
            const n = activeSlides.length;
            if (n <= 1) return;
            const rect = (meterScale || meterViewport).getBoundingClientRect();
            const width = Math.max(1, rect.width);
            const norm = Math.max(0, Math.min(1, (clientX - rect.left) / width));
            const desiredIdx = norm * (n - 1);

            pauseAutoTemporarily();
            if (isCircularMode()) {
                const currentWrapped = mod(currentPos, n);
                let diff = desiredIdx - currentWrapped;
                if (diff > n / 2) diff -= n;
                if (diff < -n / 2) diff += n;
                targetPos = currentPos + diff;
            } else {
                targetPos = desiredIdx;
            }
            isSettlingToTarget = true;
            scheduleRender();
        }

        meterViewport.addEventListener('pointerdown', (e) => {
            if (e.button !== 0 && e.pointerType === 'mouse') return;
            meterScrubId = e.pointerId;
            isMeterScrubbing = true;
            try { meterViewport.setPointerCapture(e.pointerId); } catch (_) {}
            scrubMeterToClientX(e.clientX);
        });

        meterViewport.addEventListener('pointermove', (e) => {
            if (e.pointerId !== meterScrubId) return;
            scrubMeterToClientX(e.clientX);
        });

        function finishMeterScrub(e) {
            if (e.pointerId !== meterScrubId) return;
            meterScrubId = null;
            isMeterScrubbing = false;
            pauseAutoTemporarily();
            targetPos = clampOrWrapTarget(Math.round(targetPos));
            isSettlingToTarget = true;
            scheduleRender();
        }

        meterViewport.addEventListener('pointerup', finishMeterScrub);
        meterViewport.addEventListener('pointercancel', finishMeterScrub);
    }

    // Gentle hover pause on frames & controls so users can read or inspect cleanly
    const hoverHoldSelector = '.ach-slide-frame, .ach-meter-bar, .ach-console-footer';
    stage.addEventListener('pointerover', (e) => {
        if (e.pointerType !== 'mouse' || !hoverCapableQuery.matches) return;
        if (!e.target.closest(hoverHoldSelector) || isHoverPaused) return;
        isHoverPaused = true;
        targetPos = clampOrWrapTarget(Math.round(currentPos));
        isSettlingToTarget = true;
        scheduleRender();
    });

    stage.addEventListener('pointerout', (e) => {
        if (e.pointerType !== 'mouse' || !hoverCapableQuery.matches) return;
        if (!isHoverPaused) return;
        if (e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(hoverHoldSelector)) return;
        isHoverPaused = false;
        scheduleRender();
    });

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                isInView = entry.isIntersecting;
                if (isInView) scheduleRender();
            });
        }, { threshold: 0.05 });
        observer.observe(stage);
    }

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) scheduleRender();
    });

    // Keyboard Support (Stage & Lightbox)
    stage.addEventListener('keydown', (e) => {
        if (lightbox && !lightbox.hidden) return;
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            stepCarousel(-1);
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            stepCarousel(1);
        } else if (e.key === 'Enter') {
            if (e.target === stage || e.target === viewport) {
                e.preventDefault();
                openLightboxAt(getNormalizedIndex(currentPos), inspectBtn);
            }
        }
    });

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', () => renderLightbox(lbCurrentIndex - 1));
    if (lbNext) lbNext.addEventListener('click', () => renderLightbox(lbCurrentIndex + 1));

    if (lightbox) {
        lightbox.querySelectorAll('[data-ach-close]').forEach((el) => {
            el.addEventListener('click', closeLightbox);
        });
    }

    document.addEventListener('keydown', (e) => {
        if (!lightbox || lightbox.hidden) return;
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowLeft') renderLightbox(lbCurrentIndex - 1);
        else if (e.key === 'ArrowRight') renderLightbox(lbCurrentIndex + 1);
    });

    window.addEventListener('resize', renderCylinderFrame, { passive: true });

    buildExposureMeter();
    renderCylinderFrame();
    scheduleRender();
})();

// =========================================
// Mobile Compact Navbar Drawer Toggle
// =========================================
(function initMobileNavMenu() {
    const navbar = document.getElementById('navbar');
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (!navbar || !toggleBtn || !navLinks) return;

    const openIcon = toggleBtn.querySelector('.menu-icon-open');
    const closeIcon = toggleBtn.querySelector('.menu-icon-close');

    function setMenuOpen(open) {
        navbar.classList.toggle('is-menu-open', open);
        toggleBtn.setAttribute('aria-expanded', String(open));
        if (openIcon) openIcon.classList.toggle('hidden', open);
        if (closeIcon) closeIcon.classList.toggle('hidden', !open);
    }

    toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setMenuOpen(!navbar.classList.contains('is-menu-open'));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('click', (e) => {
        if (navbar.classList.contains('is-menu-open') && !navbar.contains(e.target)) {
            setMenuOpen(false);
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navbar.classList.contains('is-menu-open')) {
            setMenuOpen(false);
            toggleBtn.focus();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 900 && navbar.classList.contains('is-menu-open')) {
            setMenuOpen(false);
        }
    }, { passive: true });
})();

// =========================================
// Hero First View Scroll-Driven Rise Reveal
// =========================================
(function initHeroScrollRise() {
    const heroSection = document.getElementById('hero');
    const displayWrap = document.getElementById('hero-display-wrap');
    const portraitLayer = document.getElementById('hero-portrait-layer');
    const dock = document.getElementById('hero-reveal-dock');
    const scrollCue = document.getElementById('hero-scroll-cue');
    const cornerTL = document.getElementById('hero-corner-tl');
    const cornerTR = document.getElementById('hero-corner-tr');
    const cornerBL = document.getElementById('hero-corner-bl');
    const cornerBR = document.getElementById('hero-corner-br');
    const sigWrap = document.getElementById('hero-signature-wrap');
    const sigNib = document.getElementById('hero-sig-nib');
    const sigStrokes = sigWrap
        ? Array.from(sigWrap.querySelectorAll('.hero-sig-stroke')).map((path) => {
            const len = path.getTotalLength();
            path.style.strokeDasharray = `${len}`;
            path.style.strokeDashoffset = `${len}`;
            path.style.strokeOpacity = '0';
            return {
                path,
                len,
                start: parseFloat(path.dataset.start) || 0,
                end: parseFloat(path.dataset.end) || 1
            };
        })
        : [];
    if (!heroSection || !displayWrap || !portraitLayer || !dock) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let currentProgress = 0;
    let targetProgress = 0;
    let rafId = null;

    function clamp01(v) {
        return v < 0 ? 0 : (v > 1 ? 1 : v);
    }

    function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }

    function computeTargetProgress() {
        const rect = heroSection.getBoundingClientRect();
        const scrollRange = Math.max(1, heroSection.offsetHeight - window.innerHeight);
        return clamp01(-rect.top / scrollRange);
    }

    function updateSignatureDrawing(sigProgress) {
        if (!sigWrap || !sigStrokes.length) return;
        let activeStroke = null;
        let activeLocal = 0;

        for (let i = 0; i < sigStrokes.length; i++) {
            const s = sigStrokes[i];
            const span = Math.max(0.001, s.end - s.start);
            const local = clamp01((sigProgress - s.start) / span);
            if (local <= 0.0001) {
                s.path.style.strokeOpacity = '0';
                s.path.style.strokeDashoffset = s.len.toFixed(2);
            } else {
                s.path.style.strokeOpacity = '1';
                s.path.style.strokeDashoffset = (s.len * (1 - local)).toFixed(2);
                if (local < 1) {
                    activeStroke = s;
                    activeLocal = local;
                }
            }
        }

        if (sigNib) {
            if (activeStroke && sigProgress > 0.005 && sigProgress < 0.995) {
                const pt = activeStroke.path.getPointAtLength(activeStroke.len * activeLocal);
                sigNib.setAttribute('cx', pt.x.toFixed(1));
                sigNib.setAttribute('cy', pt.y.toFixed(1));
                sigNib.style.opacity = '1';
            } else {
                sigNib.style.opacity = '0';
            }
        }
    }

    function applyHeroProgress(progress) {
        if (reducedMotionQuery.matches) return;

        // 1. Display Typography gently recedes & lifts slightly behind rising cutout
        const titleT = easeOutCubic(clamp01(progress / 0.9));
        displayWrap.style.transform = `translate3d(0, ${(-titleT * 26).toFixed(1)}px, 0) scale(${(1 - titleT * 0.045).toFixed(4)})`;

        // 2. Cutout Portrait rises from bottom edge in front of DEVELOPER / AI ENGINEER
        const portraitT = easeOutCubic(clamp01(progress / 0.44));
        const portraitOp = clamp01(progress / 0.10);
        const portraitY = (1 - portraitT) * 102;
        const portraitScale = 0.94 + 0.06 * portraitT;
        portraitLayer.style.opacity = portraitOp.toFixed(3);
        portraitLayer.style.transform = `translate3d(-50%, ${portraitY.toFixed(2)}%, 0) scale(${portraitScale.toFixed(3)})`;

        // 3. Desktop Editorial Corner Columns scroll up alongside the portrait
        const topCornerT = easeOutCubic(clamp01((progress - 0.04) / 0.38));
        const topCornerY = (1 - topCornerT) * 90;
        [cornerTL, cornerTR].forEach((el) => {
            if (!el) return;
            el.style.opacity = topCornerT.toFixed(3);
            el.style.transform = `translate3d(0, ${topCornerY.toFixed(1)}px, 0)`;
            el.style.pointerEvents = topCornerT > 0.35 ? 'auto' : 'none';
        });

        const botCornerT = easeOutCubic(clamp01((progress - 0.12) / 0.38));
        const botCornerY = (1 - botCornerT) * 90;
        [cornerBL, cornerBR].forEach((el) => {
            if (!el) return;
            el.style.opacity = botCornerT.toFixed(3);
            el.style.transform = `translate3d(0, ${botCornerY.toFixed(1)}px, 0)`;
            el.style.pointerEvents = botCornerT > 0.35 ? 'auto' : 'none';
        });

        // 4. Mobile Intro Dock rises smoothly upward once portrait appears
        const dockT = easeOutCubic(clamp01((progress - 0.24) / 0.30));
        const dockY = (1 - dockT) * 68;
        const dockScale = 0.97 + 0.03 * dockT;
        dock.style.opacity = dockT.toFixed(3);
        dock.style.transform = `translate3d(-50%, ${dockY.toFixed(1)}px, 0) scale(${dockScale.toFixed(3)})`;
        dock.style.pointerEvents = dockT > 0.35 ? 'auto' : 'none';

        // 5. Calligraphy Signature writes smoothly stroke-by-stroke below the portrait
        if (sigWrap) {
            const sigT = clamp01((progress - 0.34) / 0.52);
            const sigOp = clamp01((progress - 0.32) / 0.08);
            const sigY = (1 - Math.min(1, sigT * 4)) * 14;
            sigWrap.style.opacity = sigOp.toFixed(3);
            sigWrap.style.transform = `translate3d(-50%, ${sigY.toFixed(1)}px, 0)`;
            updateSignatureDrawing(sigT);
        }

        // 6. Initial Scroll Cue fades out softly on first scroll
        if (scrollCue) {
            const cueOp = clamp01(1 - progress / 0.12);
            scrollCue.style.opacity = cueOp.toFixed(3);
            scrollCue.style.transform = `translate3d(-50%, ${(progress * 18).toFixed(1)}px, 0)`;
            scrollCue.style.pointerEvents = cueOp > 0.2 ? 'auto' : 'none';
        }
    }

    function stepHeroAnimation() {
        if (reducedMotionQuery.matches) {
            rafId = null;
            return;
        }
        const diff = targetProgress - currentProgress;
        if (Math.abs(diff) < 0.0008) {
            currentProgress = targetProgress;
            applyHeroProgress(currentProgress);
            rafId = null;
            return;
        }
        currentProgress += diff * 0.18;
        applyHeroProgress(currentProgress);
        rafId = requestAnimationFrame(stepHeroAnimation);
    }

    function onHeroScroll() {
        if (reducedMotionQuery.matches) return;
        targetProgress = computeTargetProgress();
        if (rafId === null) {
            rafId = requestAnimationFrame(stepHeroAnimation);
        }
    }

    if (scrollCue) {
        scrollCue.addEventListener('click', () => {
            const scrollRange = Math.max(0, heroSection.offsetHeight - window.innerHeight);
            window.scrollTo({
                top: Math.round(scrollRange * 0.90),
                behavior: reducedMotionQuery.matches ? 'auto' : 'smooth'
            });
        });
    }

    window.addEventListener('scroll', onHeroScroll, { passive: true });
    window.addEventListener('resize', onHeroScroll, { passive: true });

    if (reducedMotionQuery.matches) {
        updateSignatureDrawing(1);
    } else {
        targetProgress = computeTargetProgress();
        currentProgress = targetProgress;
        applyHeroProgress(currentProgress);
    }
})();
