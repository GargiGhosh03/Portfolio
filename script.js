
// ======================================
// LIGHT AND DARK MODE
// ======================================

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeColor = document.querySelector('meta[name="theme-color"]');

function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    if (theme === "dark") {
        if (themeIcon) themeIcon.textContent = "☀";

        if (themeToggle) {
            themeToggle.setAttribute("aria-label", "Switch to light mode");
        }

        if (themeColor) {
            themeColor.setAttribute("content", "#171a17");
        }
    } else {
        if (themeIcon) themeIcon.textContent = "☾";

        if (themeToggle) {
            themeToggle.setAttribute("aria-label", "Switch to dark mode");
        }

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

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        setTheme(currentTheme === "dark" ? "light" : "dark");
    });
}


// ======================================
// ROBOT SURPRISE INTERACTION
// ======================================

const robotWidget = document.getElementById("robot-widget");
const surpriseOverlay = document.getElementById("surprise-overlay");
const surpriseClose = document.getElementById("surprise-close");
const surpriseReturn = document.getElementById("surprise-return");

function openSurprise() {
    if (!surpriseOverlay) return;

    surpriseOverlay.classList.add("active");
    surpriseOverlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("surprise-open");

    if (surpriseClose) {
        surpriseClose.focus();
    }
}

function closeSurprise() {
    if (!surpriseOverlay) return;

    surpriseOverlay.classList.remove("active");
    surpriseOverlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("surprise-open");

    if (robotWidget) {
        robotWidget.focus();
    }
}

if (robotWidget) {
    robotWidget.addEventListener("click", openSurprise);
}

if (surpriseClose) {
    surpriseClose.addEventListener("click", closeSurprise);
}

if (surpriseReturn) {
    surpriseReturn.addEventListener("click", closeSurprise);
}


// Close surprise using Escape key

document.addEventListener("keydown", event => {
    if (
        event.key === "Escape" &&
        surpriseOverlay &&
        surpriseOverlay.classList.contains("active")
    ) {
        closeSurprise();
    }
});


// ============================================
// WIDE INTERACTIVE NEURAL CONSTELLATION
// HERO SECTION
// ============================================

(() => {
    const canvas = document.getElementById("constellation-canvas");
    const hero = document.querySelector(".hero");

    if (!canvas || !hero) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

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
        const dark =
            document.documentElement.getAttribute("data-theme") === "dark";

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
                    const opacity =
                        (1 - distance / CONNECTION_DISTANCE) *
                        (isMobile ? 0.13 : 0.24);

                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);

                    ctx.strokeStyle =
                        `rgba(${colors.line}, ${opacity})`;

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

                ctx.fillStyle =
                    `rgba(${colors.particle}, 0.07)`;

                ctx.fill();
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

            ctx.fillStyle =
                `rgba(${colors.particle}, ${p.glow ? 0.9 : 0.65})`;

            ctx.fill();
        });


        // Draw click ripples

        ripples.forEach(ripple => {
            ctx.beginPath();
            ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);

            ctx.strokeStyle =
                `rgba(${colors.ripple}, ${ripple.opacity})`;

            ctx.lineWidth = 1.2;
            ctx.stroke();

            ctx.beginPath();

            ctx.arc(
                ripple.x,
                ripple.y,
                ripple.radius * 0.65,
                0,
                Math.PI * 2
            );

            ctx.strokeStyle =
                `rgba(${colors.ripple}, ${ripple.opacity * 0.45})`;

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
                    const force =
                        (1 - distance / CURSOR_DISTANCE) * 0.012;

                    p.vx += dx * force;
                    p.vy += dy * force;
                }
            }


            // Gradually return particles to natural positions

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


    // Resize handling

    window.addEventListener("resize", () => {
        cancelAnimationFrame(animationFrame);

        resizeCanvas();

        if (!reducedMotion) {
            animate();
        }
    });

})();


// ============================================
// BEYOND DISCIPLINES
// INTERACTIVE RESEARCH CONSTELLATION
// ============================================

(() => {
    const container = document.querySelector(".constellation-container");
    const canvas = document.getElementById("research-network-canvas");
    const network = document.querySelector(".research-network");

    const nodes = document.querySelectorAll(".research-node");

    const detailTitle = document.getElementById("detail-title");
    const detailDescription = document.getElementById("detail-description");
    const detailConnections = document.getElementById("detail-connections");

    if (!container || !network || !nodes.length) return;


    // ======================================
    // RESEARCH TOPIC CONTENT
    // ======================================

    const topics = {

        intelligence: {
            title: "Intelligence",

            description:
                "How do intelligent systems learn, perceive and interact with the world around them?",

            connections:
                "Learning · Perception · Embodiment · Interaction · Biological Systems"
        },

        learning: {
            title: "Learning",

            description:
                "How can computational systems recognise patterns, and adapt to new information?",

            connections:
                "Machine Learning · Deep Learning · Adaptive Systems · Representation Learning"
        },

        perception: {
            title: "Perception",

            description:
                "How do intelligent systems interpret visual and sensory information to understand complex data?",

            connections:
                "Computer Vision · Visual Computing · Medical Imaging · Multimodal Perception"
        },

        embodiment: {
            title: "Embodiment",

            description:
                "What happens when intelligence moves beyond computation and interacts with the physical world through movement and action?",

            connections:
                "Robotics · Robot Perception · Autonomous Systems · Embodied Intelligence"
        },

        interaction: {
            title: "Interaction",

            description:
                "How can intelligent technologies communicate, collaborate, and adapt to human needs, behaviour, and ways of understanding?",

            connections:
                "Human–Computer Interaction · Human–AI Collaboration · Interactive Systems · User-Centred Design"
        },

        biology: {
            title: "Biological Systems",

            description:
                "What can biological intelligence teach us about cognition, behaviour, neural processes, and the emergence of complex systems?",

            connections:
                "Computational Neuroscience · Neural Systems · Behaviour · Biological Intelligence"
        }
    };


    // ======================================
    // NODE SELECTION
    // ======================================

    let activeTopic = "intelligence";


    function selectTopic(topicName) {
        const topic = topics[topicName];

        if (!topic) return;

        activeTopic = topicName;


        // Update selected node

        nodes.forEach(node => {
            const isActive = node.dataset.topic === topicName;

            node.classList.toggle("active", isActive);

            node.setAttribute(
                "aria-pressed",
                isActive ? "true" : "false"
            );
        });


        // Update information panel

        if (detailTitle) {
            detailTitle.textContent = topic.title;
        }

        if (detailDescription) {
            detailDescription.textContent = topic.description;
        }

        if (detailConnections) {
            detailConnections.textContent = topic.connections;
        }


        // Redraw network

        drawNetwork();
    }


    // Add click and keyboard support

    nodes.forEach(node => {
        node.addEventListener("click", () => {
            selectTopic(node.dataset.topic);
        });

        node.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                selectTopic(node.dataset.topic);
            }
        });
    });


    // ======================================
    // NETWORK CANVAS
    // ======================================

    let ctx = null;
    let canvasWidth = 0;
    let canvasHeight = 0;
    let animationFrame = null;
    let animationProgress = 0;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (canvas) {
        ctx = canvas.getContext("2d");
    }


    // Get current theme colours

    function getNetworkColors() {
        const dark =
            document.documentElement.getAttribute("data-theme") === "dark";

        return {
            line: dark ? "162, 180, 143" : "102, 119, 91",
            active: dark ? "180, 200, 158" : "102, 119, 91",
            particle: dark ? "210, 225, 190" : "102, 119, 91"
        };
    }


    // Find the centre of a node relative to the container

    function getNodePosition(node) {
        const containerRect = container.getBoundingClientRect();
        const nodeRect = node.getBoundingClientRect();

        return {
            x: nodeRect.left - containerRect.left + nodeRect.width / 2,
            y: nodeRect.top - containerRect.top + nodeRect.height / 2
        };
    }


    // Resize the research canvas

    function resizeNetworkCanvas() {
        if (!canvas || !ctx) return;

        const rect = container.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvasWidth = rect.width;
        canvasHeight = rect.height;

        canvas.width = canvasWidth * dpr;
        canvas.height = canvasHeight * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        drawNetwork();
    }


    // Draw animated connections

    function drawNetwork() {
        if (!canvas || !ctx) return;

        ctx.clearRect(0, 0, canvasWidth, canvasHeight);

        const colors = getNetworkColors();

        const centerNode = document.querySelector(
            '.research-node[data-topic="intelligence"]'
        );

        if (!centerNode) return;

        const center = getNodePosition(centerNode);


        // Draw connections between central intelligence
        // and the surrounding research areas

        nodes.forEach(node => {
            if (node.dataset.topic === "intelligence") return;

            const position = getNodePosition(node);
            const isActive = node.dataset.topic === activeTopic;

            const opacity = isActive ? 0.85 : 0.24;

            ctx.beginPath();
            ctx.moveTo(center.x, center.y);
            ctx.lineTo(position.x, position.y);

            ctx.strokeStyle = isActive
                ? `rgba(${colors.active}, ${opacity})`
                : `rgba(${colors.line}, ${opacity})`;

            ctx.lineWidth = isActive ? 1.8 : 1;
            ctx.setLineDash(isActive ? [5, 5] : []);

            ctx.lineDashOffset = isActive ? -animationProgress : 0;

            ctx.stroke();
            ctx.setLineDash([]);


            // Animated particle on active connection

            if (isActive && !reducedMotion) {
                const progress = (animationProgress % 100) / 100;

                const particleX =
                    center.x + (position.x - center.x) * progress;

                const particleY =
                    center.y + (position.y - center.y) * progress;

                ctx.beginPath();

                ctx.arc(
                    particleX,
                    particleY,
                    3,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle =
                    `rgba(${colors.particle}, 0.9)`;

                ctx.fill();
            }


            // Small endpoint glow

            ctx.beginPath();

            ctx.arc(
                position.x,
                position.y,
                isActive ? 3.5 : 2,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = isActive
                ? `rgba(${colors.active}, 0.9)`
                : `rgba(${colors.line}, 0.45)`;

            ctx.fill();
        });


        // Central connection point

        ctx.beginPath();

        ctx.arc(
            center.x,
            center.y,
            4,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(${colors.active}, 0.95)`;
        ctx.fill();
    }


    // ======================================
    // NETWORK ANIMATION
    // ======================================

    function animateNetwork() {
        animationProgress += 0.45;

        drawNetwork();

        if (!reducedMotion) {
            animationFrame = requestAnimationFrame(animateNetwork);
        }
    }


    // ======================================
    // INITIALISE CONSTELLATION
    // ======================================

    // Start with Intelligence selected

    selectTopic("intelligence");

    resizeNetworkCanvas();


    if (!reducedMotion && canvas && ctx) {
        animateNetwork();
    }


    // Update canvas when the window changes size

    window.addEventListener("resize", () => {
        cancelAnimationFrame(animationFrame);

        resizeNetworkCanvas();

        if (!reducedMotion && canvas && ctx) {
            animateNetwork();
        }
    });


    // Update positions if the layout changes

    if ("ResizeObserver" in window) {
        const observer = new ResizeObserver(() => {
            resizeNetworkCanvas();
        });

        observer.observe(container);
    }

})();

// =====================================
// RECOMMENDATION WIDGET ROTATION
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const widget = document.getElementById("recommendation-widget");
    const text = document.getElementById("recommendation-text");
    const author = document.getElementById("recommendation-author");
    const role = document.getElementById("recommendation-role");

    if (!widget || !text || !author || !role) return;

    const recommendations = [
        {
            text: "Demonstrated dedication to research and technical curiosity",
            author: "Prof. Han Chou Lin",
            role: "Taiwan -NIU, Research Supervisor"
        },
        {
            text: "Gargi has always shown an admirable willingness to take initiative in shaping her academic journey",
            author: "Dr. Suneet Kumar Gupta",
            role: "AIT CSE, Director, CU"
        },
        {
            text: "Consistently balanced academic responsibilities with an exceptional determination to pursue international research opportunities",
            author: "Dr. Hariharan",
            role: "AIT CSE, Professor, CU"
        },
        {
            text: "Her perseverance, adaptability, and commitment to continuous learning reflect strong potential for future research",
            author: "Dr.M.R.M Veeramanickam",
            role: "AIT CSE, Mentor, CU"
        }
    ];

    let currentIndex = 0;
    let rotationTimer;

    function showNextRecommendation() {

        widget.classList.add("is-changing");

        setTimeout(() => {

            currentIndex = (currentIndex + 1) % recommendations.length;

            const item = recommendations[currentIndex];

            text.textContent = item.text;
            author.textContent = item.author;
            role.textContent = item.role;

            widget.classList.remove("is-changing");

        }, 250);
    }

    function startRotation() {
        clearInterval(rotationTimer);
        rotationTimer = setInterval(showNextRecommendation, 4000);
    }

    function stopRotation() {
        clearInterval(rotationTimer);
    }

    widget.addEventListener("mouseenter", stopRotation);
    widget.addEventListener("mouseleave", startRotation);

    widget.addEventListener("focusin", stopRotation);
    widget.addEventListener("focusout", startRotation);

    startRotation();

});

