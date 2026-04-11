/* ================= SUPER PRO PORTFOLIO JS V3 ================= */
document.addEventListener("DOMContentLoaded", () => {

    /* ================= HERO DYNAMIC TYPING LOOP ================= */
    const typedText = document.querySelector(".typing");
    const roles = [
        "Java Full Stack Developer",
        "React Enthusiast",
        "Spring Boot Specialist",
        "Open Source Contributor"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let typingSpeed = 120;
    let erasingSpeed = 60;
    let delayBetweenRoles = 1500;

    function typeLoop() {
        if (charIndex < roles[roleIndex].length) {
            typedText.textContent += roles[roleIndex].charAt(charIndex);
            charIndex++;
            setTimeout(typeLoop, typingSpeed);
        } else {
            setTimeout(eraseLoop, delayBetweenRoles);
        }
    }

    function eraseLoop() {
        if (charIndex > 0) {
            typedText.textContent = roles[roleIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(eraseLoop, erasingSpeed);
        } else {
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(typeLoop, typingSpeed);
        }
    }

    if (typedText) typeLoop();

    /* ================= HERO BULLETS FADE-IN ================= */
    const heroBullets = document.querySelectorAll(".hero-bullets li");
    heroBullets.forEach((bullet, index) => {
        bullet.style.opacity = 0;
        bullet.style.transform = "translateY(20px)";
        setTimeout(() => {
            bullet.style.transition = "all 0.6s ease";
            bullet.style.opacity = 1;
            bullet.style.transform = "translateY(0)";
        }, 600 * index + 800);
    });

    /* ================= HERO IMAGE PARALLAX ================= */
    const heroImg = document.querySelector(".diamond-frame");
    window.addEventListener("scroll", () => {
        if (heroImg) {
            const offset = window.scrollY * 0.2;
            heroImg.style.transform = `rotate(45deg) translateY(${offset}px)`;
        }
    });

    /* ================= SMOOTH SCROLL NAV LINKS ================= */
    const navLinks = document.querySelectorAll(".nav-links li a");
    navLinks.forEach(link => {
        link.addEventListener("click", function(e) {
            e.preventDefault();
            const targetId = this.getAttribute("href").substring(1);
            const targetSection = document.getElementById(targetId);
            window.scrollTo({
                top: targetSection.offsetTop - 70,
                behavior: "smooth"
            });
        });
    });

    /* ================= SCROLL SPY & SHRINK NAVBAR ================= */
    const sections = document.querySelectorAll("section");
    const navbar = document.querySelector(".navbar");

    function handleScroll() {
        const scrollPos = window.scrollY + 80;

        sections.forEach(section => {
            if (
                scrollPos >= section.offsetTop &&
                scrollPos < section.offsetTop + section.offsetHeight
            ) {
                const id = section.getAttribute("id");
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href").substring(1) === id) {
                        link.classList.add("active");
                    }
                });
            }
        });

        if (window.scrollY > 50) {
            navbar.classList.add("shrink");
        } else {
            navbar.classList.remove("shrink");
        }
    }
    window.addEventListener("scroll", handleScroll);

    /* ================= CONTACT NEON HOVER ================= */
    const contactLinks = document.querySelectorAll(".contact-info a");
    contactLinks.forEach(link => {
        link.addEventListener("mouseenter", () => {
            link.style.textShadow = "0 0 10px #00f7ff, 0 0 25px #00f7ff70";
        });
        link.addEventListener("mouseleave", () => {
            link.style.textShadow = "none";
        });
    });

    /* ================= SCROLL TRIGGERED ANIMATIONS + STAGGER ================= */
    const animatedElements = document.querySelectorAll(
        ".skill-card, .project-card, .cert-card, .achievement-card, .service-card, .contact-info"
    );

    function animateOnScroll() {
        const triggerBottom = window.innerHeight * 0.85;

        animatedElements.forEach((el, idx) => {
            const elementTop = el.getBoundingClientRect().top;

            if (elementTop < triggerBottom) {
                setTimeout(() => {
                    el.style.opacity = 1;
                    el.style.transform = "translateY(0)";
                    el.style.transition = "all 0.8s ease-out";
                }, idx * 150);
            } else {
                el.style.opacity = 0;
                el.style.transform = "translateY(50px)";
            }
        });
    }
    window.addEventListener("scroll", animateOnScroll);
    animateOnScroll(); 

    /* ================= PROJECT CARD INTERACTION ================= */
    const projectCards = document.querySelectorAll(".project-card");
    projectCards.forEach(card => {
        card.addEventListener("mouseenter", () => {
            card.style.transform = "translateY(-10px) scale(1.05)";
            card.style.boxShadow = "0 0 60px #00f7ff, 0 0 100px #00f7ff40 inset";
        });
        card.addEventListener("mouseleave", () => {
            card.style.transform = "translateY(-8px) scale(1.03)";
            card.style.boxShadow = "0 0 45px #00f7ff80, 0 0 70px #00f7ff40 inset";
        });
    });

    /* ================= PARTICLE NEON BACKGROUND ================= */
    const canvas = document.createElement("canvas");
    document.body.appendChild(canvas);
    canvas.style.position = "fixed";
    canvas.style.top = 0;
    canvas.style.left = 0;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.zIndex = "-1";
    const ctx = canvas.getContext("2d");

    let particles = [];
    const particleCount = 80;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    function createParticles() {
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 3 + 1,
                speedX: Math.random() * 0.5 - 0.25,
                speedY: Math.random() * 0.5 - 0.25,
                color: `rgba(0, 247, 255, ${Math.random() * 0.5 + 0.3})`
            });
        }
    }
    createParticles();

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();

            p.x += p.speedX;
            p.y += p.speedY;

            if (p.x > canvas.width) p.x = 0;
            if (p.x < 0) p.x = canvas.width;
            if (p.y > canvas.height) p.y = 0;
            if (p.y < 0) p.y = canvas.height;
        });
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    /* ================= NEON CURSOR TRAIL ================= */
    const trail = [];
    const maxTrail = 12;

    document.addEventListener("mousemove", e => {
        trail.push({ x: e.clientX, y: e.clientY });
        if (trail.length > maxTrail) trail.shift();
    });

    function drawTrail() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();

            p.x += p.speedX;
            p.y += p.speedY;

            if (p.x > canvas.width) p.x = 0;
            if (p.x < 0) p.x = canvas.width;
            if (p.y > canvas.height) p.y = 0;
            if (p.y < 0) p.y = canvas.height;
        });

        trail.forEach((t, i) => {
            ctx.fillStyle = `rgba(0, 247, 255, ${(i + 1) / maxTrail * 0.8})`;
            ctx.beginPath();
            ctx.arc(t.x, t.y, (i + 1) * 2, 0, Math.PI * 2);
            ctx.fill();
        });

        requestAnimationFrame(drawTrail);
    }
    drawTrail();

});
