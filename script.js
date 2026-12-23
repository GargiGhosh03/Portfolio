
// ======================================
// LIGHT AND DARK MODE
// ======================================

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeColor = document.querySelector('meta[name="theme-color"]');

function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    if (theme === "dark") {
        themeIcon.textContent = "☀";
        themeToggle.setAttribute("aria-label", "Switch to light mode");

        if (themeColor) {
            themeColor.setAttribute("content", "#171a17");
        }
    } else {
        themeIcon.textContent = "☾";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");

        if (themeColor) {
            themeColor.setAttribute("content", "#ffffff");
        }
    }

    localStorage.setItem("portfolio-theme", theme);
}

// Load saved theme or use device preference
const savedTheme = localStorage.getItem("portfolio-theme");

const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";

setTheme(savedTheme || preferredTheme);

// Toggle theme when clicked
themeToggle.addEventListener("click", () => {
    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    setTheme(currentTheme === "dark" ? "light" : "dark");
});


// ======================================
// ROBOT SURPRISE INTERACTION
// ======================================

const robotWidget = document.getElementById("robot-widget");
const surpriseOverlay = document.getElementById("surprise-overlay");
const surpriseClose = document.getElementById("surprise-close");
const surpriseReturn = document.getElementById("surprise-return");

function openSurprise() {
    surpriseOverlay.classList.add("active");
    surpriseOverlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("surprise-open");

    surpriseClose.focus();
}

function closeSurprise() {
    surpriseOverlay.classList.remove("active");
    surpriseOverlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("surprise-open");

    robotWidget.focus();
}

robotWidget.addEventListener("click", openSurprise);

surpriseClose.addEventListener("click", closeSurprise);

surpriseReturn.addEventListener("click", closeSurprise);

// Close surprise using Escape key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" &&
        surpriseOverlay.classList.contains("active")) {
        closeSurprise();
    }
});


// ============================================
// WIDE INTERACTIVE NEURAL CONSTELLATION
// ============================================

(() => {
    const canvas = document.getElementById("constellation-canvas");
    const hero = document.querySelector(".hero");

    if (!canvas || !hero) return;

    const ctx = canvas.getContext("2d");
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let particles = [];
    let ripples = [];
    let animationFrame;

    const pointer = {
        x: null,
        y: null,
        active: false
    };

    const PARTICLE_COUNT = window.innerWidth < 700 ? 48 : 115;
    const CONNECTION_DISTANCE = 175;
    const CURSOR_DISTANCE = 190;

    // Resize canvas to match hero
    function resizeCanvas() {
        const rect = hero.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        width = rect.width;
        height = rect.height;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        createParticles();
        drawScene();
    }

    // Create a wide constellation on the right side
    function createParticles() {
        particles = [];

        const isMobile = width < 700;
        const startX = width * (isMobile ? 0.28 : 0.40);

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            particles.push({
                x: startX + Math.random() * (width - startX),
                y: Math.random() * height,
                originX: startX + Math.random() * (width - startX),
                originY: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.35,
                vy: (Math.random() - 0.5) * 0.35,
                radius: Math.random() * 2.1 + 1,
                glow: Math.random() > 0.88
            });
        }
    }

    function getColors() {
        const dark = document.documentElement.getAttribute("data-theme") === "dark";

        return {
            particle: dark ? "205, 220, 190" : "104, 116, 91",
            line: dark ? "185, 205, 170" : "104, 116, 91",
            ripple: dark ? "190, 215, 175" : "104, 116, 91"
        };
    }

    // Draw particles and connecting lines
    function drawScene() {
        ctx.clearRect(0, 0, width, height);

        const colors = getColors();
        const isMobile = width < 700;

        // Draw connections
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const a = particles[i];
                const b = particles[j];

                const dx = a.x - b.x;
                const dy = a.y - b.y;
                const distance = Math.hypot(dx, dy);

                if (distance < CONNECTION_DISTANCE) {
                    const opacity = (1 - distance / CONNECTION_DISTANCE) *
                        (isMobile ? 0.13 : 0.24);

                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.strokeStyle = `rgba(${colors.line}, ${opacity})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }

        // Draw particles
        particles.forEach(p => {
            if (p.glow) {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius * 4, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${colors.particle}, 0.07)`;
                ctx.fill();
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${colors.particle}, ${p.glow ? 0.9 : 0.65})`;
            ctx.fill();
        });

        // Draw click ripples
        ripples.forEach(ripple => {
            ctx.beginPath();
            ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(${colors.ripple}, ${ripple.opacity})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(ripple.x, ripple.y, ripple.radius * 0.65, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(${colors.ripple}, ${ripple.opacity * 0.45})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
        });
    }

    // Animate particle movement
    function animate() {
        const isMobile = width < 700;

        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            // Gentle cursor attraction
            if (pointer.active && pointer.x !== null) {
                const dx = pointer.x - p.x;
                const dy = pointer.y - p.y;
                const distance = Math.hypot(dx, dy);

                if (distance < CURSOR_DISTANCE && distance > 0) {
                    const force = (1 - distance / CURSOR_DISTANCE) * 0.012;
                    p.vx += dx * force;
                    p.vy += dy * force;
                }
            }

            // Gradually return particles to their natural positions
            p.vx += (p.originX - p.x) * 0.0007;
            p.vy += (p.originY - p.y) * 0.0007;

            // Keep movement gentle
            p.vx *= 0.992;
            p.vy *= 0.992;

            const speedLimit = isMobile ? 0.65 : 0.9;
            p.vx = Math.max(-speedLimit, Math.min(speedLimit, p.vx));
            p.vy = Math.max(-speedLimit, Math.min(speedLimit, p.vy));
        });

        // Expand and fade ripples
        ripples.forEach(r => {
            r.radius += 2.1;
            r.opacity -= 0.012;
        });

        ripples = ripples.filter(r => r.opacity > 0);

        drawScene();

        if (!reducedMotion) {
            animationFrame = requestAnimationFrame(animate);
        }
    }

    // Track cursor within hero
    hero.addEventListener("pointermove", event => {
        const rect = hero.getBoundingClientRect();

        pointer.x = event.clientX - rect.left;
        pointer.y = event.clientY - rect.top;
        pointer.active = true;
    });

    hero.addEventListener("pointerleave", () => {
        pointer.active = false;
        pointer.x = null;
        pointer.y = null;
    });

    // Create a ripple on click
    hero.addEventListener("click", event => {
        const rect = hero.getBoundingClientRect();

        ripples.push({
            x: event.clientX - rect.left,
            y: event.clientY - rect.top,
            radius: 4,
            opacity: 0.65
        });
    });

    // Initialise
    resizeCanvas();

    if (!reducedMotion) {
        animate();
    }

    window.addEventListener("resize", () => {
        cancelAnimationFrame(animationFrame);
        resizeCanvas();

        if (!reducedMotion) {
            animate();
        }
    });
})();

