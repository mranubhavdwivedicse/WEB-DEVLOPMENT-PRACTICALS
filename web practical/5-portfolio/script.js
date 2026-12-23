// ============================================================================
// ANUBHAV DWIVEDI — PORTFOLIO INTERACTIONS (script.js)
// Lightweight Vanilla JavaScript — Accessibility & Reduced Motion Aware
// ============================================================================

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// ----------------------------------------------------------------------------
// 01. PROJECT DETAILS DATA (No fabricated GitHub repository URLs)
// ----------------------------------------------------------------------------
const PROJECT_DATA = {
  "flappy-bird": {
    number: "PROJECT 01",
    title: "Flappy Bird Clone",
    image: "assets/projects/flappy-bird.jpg",
    alt: "Futuristic arcade scene representing Flappy Bird Clone",
    description:
      "A recreation of the classic Flappy Bird game using Python and Pygame, focusing on game logic, collision detection and interactive gameplay.",
    tech: ["Python", "Pygame"],
    features: [
      "Core game loop and real-time frame handling",
      "Gravity, jump physics and smooth obstacle movement",
      "Collision detection and interactive restart logic",
      "Focused practice in Python fundamentals and problem-solving"
    ],
    note: "Repository link placeholder: replace with your actual GitHub repository URL once uploaded."
  },
  calculator: {
    number: "PROJECT 02",
    title: "Smart Calculator",
    image: "assets/projects/calculator.jpg",
    alt: "Sleek glassmorphic Smart Calculator interface showcase",
    description:
      "An interactive calculator designed to perform basic mathematical operations with a clean and user-friendly interface.",
    tech: ["HTML", "CSS", "JavaScript"],
    features: [
      "Separate functions for addition, subtraction, multiplication and division",
      "Validation for empty or invalid inputs and division by zero",
      "Decimal number support with clean output formatting",
      "Responsive white-and-blue UI with clear button"
    ],
    note: "Repository link placeholder: replace with your actual GitHub repository URL once uploaded."
  },
  "college-website": {
    number: "PROJECT 03",
    title: "College Website",
    image: "assets/projects/college-website.jpg",
    alt: "Rungta International Skills University campus showcased in College Website project",
    description:
      "A modern educational website featuring course information, navigation and a responsive layout.",
    tech: ["HTML", "CSS"],
    features: [
      "Sticky navigation bar with smooth hover effects",
      "Hero section with real campus imagery and call-to-action",
      "Three-column course cards and highlights built with CSS Grid",
      "Responsive design tailored for desktop, tablet and mobile"
    ],
    note: "Repository link placeholder: replace with your actual GitHub repository URL once uploaded."
  },
  registration: {
    number: "PROJECT 04",
    title: "Student Registration Portal",
    image: "assets/projects/registration.jpg",
    alt: "Modern digital interface representing Student Registration Portal",
    description:
      "A student registration interface featuring structured form inputs and a student records table.",
    tech: ["HTML"],
    features: [
      "Semantic form layout with fieldset, legend and labels",
      "Input validation using required, email, date and tel pattern",
      "Radio buttons for gender and dropdown for course selection",
      "Structured student records table with proper headings"
    ],
    note: "Repository link placeholder: replace with your actual GitHub repository URL once uploaded."
  }
};

// ----------------------------------------------------------------------------
// 02. PRELOADER EXPERIENCE (fast, smooth, reduced-motion aware)
// ----------------------------------------------------------------------------
function initPreloader() {
  const preloader = document.getElementById("preloader");
  const fill = document.getElementById("preloader-fill");
  const percent = document.getElementById("preloader-percent");
  if (!preloader) return;

  if (prefersReducedMotion) {
    preloader.classList.add("is-done");
    document.body.classList.remove("is-loading");
    return;
  }

  document.body.classList.add("is-loading");
  let value = 0;

  const timer = window.setInterval(() => {
    value = Math.min(100, value + 8);
    if (fill) fill.style.width = `${value}%`;
    if (percent) percent.textContent = `${value}%`;

    if (value >= 100) {
      window.clearInterval(timer);
      window.setTimeout(() => {
        preloader.classList.add("is-done");
        document.body.classList.remove("is-loading");
      }, 180);
    }
  }, 45);
}

// ----------------------------------------------------------------------------
// 03. PROFILE IMAGE FALLBACK (never show a broken image)
// ----------------------------------------------------------------------------
function initProfileFallback() {
  const img = document.getElementById("hero-profile-img");
  const fallback = document.getElementById("hero-profile-fallback");
  if (!img || !fallback) return;

  const showFallback = () => {
    img.hidden = true;
    fallback.hidden = false;
  };

  img.addEventListener("error", showFallback);
  if (img.complete && img.naturalWidth === 0) {
    showFallback();
  }
}

// ----------------------------------------------------------------------------
// 04. NAVIGATION, MOBILE DRAWER & ACTIVE SECTION HIGHLIGHTING
// ----------------------------------------------------------------------------
function initNavigation() {
  const header = document.getElementById("site-header");
  const toggle = document.getElementById("nav-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const navLinks = document.querySelectorAll(".nav-link, .mobile-link");

  // Scroll state for floating glass header
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // Mobile drawer toggle
  if (toggle && drawer) {
    const closeDrawer = () => {
      toggle.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      drawer.hidden = true;
    };

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      drawer.hidden = !open;
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) closeDrawer();
    });
  }

  // Highlight active section while scrolling
  const sections = document.querySelectorAll("main section[id]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0.05 }
  );

  sections.forEach((section) => observer.observe(section));
}

// ----------------------------------------------------------------------------
// 05. HERO TYPING EFFECT
// ----------------------------------------------------------------------------
function initTypingEffect() {
  const target = document.getElementById("typing-text");
  if (!target) return;

  const phrases = [
    "Software Developer",
    "Technology Enthusiast",
    "AI Explorer",
    "Creative Problem Solver"
  ];

  if (prefersReducedMotion) {
    target.textContent = phrases[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let isDeleting = true;

  function tick() {
    const current = phrases[phraseIndex];

    if (isDeleting) {
      charIndex -= 1;
      target.textContent = current.slice(0, charIndex);
    } else {
      charIndex += 1;
      target.textContent = current.slice(0, charIndex);
    }

    let delay = isDeleting ? 48 : 88;

    if (!isDeleting && charIndex === current.length) {
      delay = 1600;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 360;
    }

    window.setTimeout(tick, delay);
  }

  window.setTimeout(tick, 1400);
}

// ----------------------------------------------------------------------------
// 06. LIGHTWEIGHT HERO PARTICLE CANVAS
// ----------------------------------------------------------------------------
function initParticles() {
  const canvas = document.getElementById("particles-canvas");
  if (!canvas || prefersReducedMotion) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let rafId = 0;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = canvas.width = Math.max(1, Math.floor(rect.width));
    height = canvas.height = Math.max(1, Math.floor(rect.height));

    const count = width < 700 ? 28 : 54;
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.8 + 0.6,
      vx: Math.random() * 0.45 + 0.14,
      vy: (Math.random() - 0.5) * 0.18,
      color:
        Math.random() > 0.32
          ? "rgba(255, 40, 0,"
          : Math.random() > 0.45
            ? "rgba(255, 207, 0,"
            : "rgba(244, 245, 247,",
      alpha: Math.random() * 0.48 + 0.16
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `${p.color} ${p.alpha})`;
      ctx.fill();

      // Connect nearby nodes subtly like wind-tunnel telemetry lines
      for (let j = i + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 118) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(220, 0, 0, ${(1 - dist / 118) * 0.11})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    rafId = window.requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", () => {
    window.cancelAnimationFrame(rafId);
    resize();
    draw();
  });
}

// ----------------------------------------------------------------------------
// 07. SCROLL REVEAL, TIMELINE PROGRESS & BACK-TO-TOP RING
// ----------------------------------------------------------------------------
function initScrollEffects() {
  const reveals = document.querySelectorAll(".reveal");
  if (prefersReducedMotion) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    reveals.forEach((el) => observer.observe(el));
  }

  const timeline = document.getElementById("timeline");
  const timelineFill = document.getElementById("timeline-progress");
  const btt = document.getElementById("back-to-top");
  const ring = document.getElementById("scroll-ring-fill");
  const circumference = 2 * Math.PI * 21; // r = 21

  const updateScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

    if (btt) {
      btt.classList.toggle("is-visible", scrollTop > 360);
    }
    if (ring) {
      ring.style.strokeDashoffset = String(circumference * (1 - progress));
    }

    if (timeline && timelineFill) {
      const rect = timeline.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.72;
      const pct = Math.min(1, Math.max(0, (viewMid - rect.top) / rect.height));
      timelineFill.style.height = `${pct * 100}%`;
    }
  };

  updateScroll();
  window.addEventListener("scroll", updateScroll, { passive: true });

  if (btt) {
    btt.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }
}

// ----------------------------------------------------------------------------
// 08. SPOTLIGHT GLOW & SUBTLE 3D CARD TILT (DESKTOP ONLY)
// ----------------------------------------------------------------------------
function initCardInteractions() {
  if (!isFinePointer || prefersReducedMotion) return;

  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
  });

  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

// ----------------------------------------------------------------------------
// 09. SUBTLE CUSTOM CURSOR (DESKTOP ONLY)
// ----------------------------------------------------------------------------
function initCustomCursor() {
  if (!isFinePointer || prefersReducedMotion) return;
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  if (!dot || !ring) return;

  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;
  let started = false;

  document.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
    if (!started) {
      started = true;
      dot.style.opacity = "1";
      ring.style.opacity = "1";
    }
  });

  document.addEventListener("mouseleave", () => {
    dot.style.opacity = "0";
    ring.style.opacity = "0";
  });

  document.querySelectorAll("a, button, .project-card").forEach((el) => {
    el.addEventListener("mouseenter", () => ring.classList.add("is-hover"));
    el.addEventListener("mouseleave", () => ring.classList.remove("is-hover"));
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    window.requestAnimationFrame(animateRing);
  }
  animateRing();
}

// ----------------------------------------------------------------------------
// 10. PROJECT DETAILS MODAL
// ----------------------------------------------------------------------------
function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");
  const closeBtnSecondary = document.getElementById("modal-close-secondary");
  const img = document.getElementById("modal-img");
  const number = document.getElementById("modal-number");
  const title = document.getElementById("modal-title");
  const desc = document.getElementById("modal-desc");
  const tech = document.getElementById("modal-tech");
  const features = document.getElementById("modal-features");
  const note = document.getElementById("modal-note");

  if (!modal) return;

  let lastTrigger = null;

  function openModal(key, trigger) {
    const data = PROJECT_DATA[key];
    if (!data) return;

    lastTrigger = trigger || null;
    number.textContent = data.number;
    title.textContent = data.title;
    desc.textContent = data.description;
    img.src = data.image;
    img.alt = data.alt;
    note.textContent = data.note;

    tech.innerHTML = "";
    data.tech.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      tech.appendChild(li);
    });

    features.innerHTML = "";
    data.features.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      features.appendChild(li);
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    lastTrigger?.focus();
  }

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("[data-stop-card]")) return;
      openModal(card.dataset.project, card);
    });
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openModal(card.dataset.project, card);
      }
    });
  });

  document.querySelectorAll(".js-open-modal").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      openModal(btn.dataset.project, btn);
    });
  });

  closeBtn?.addEventListener("click", closeModal);
  closeBtnSecondary?.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });
}

// ----------------------------------------------------------------------------
// 11. CONTACT FORM VALIDATION (HONEST FRONTEND DEMO)
// ----------------------------------------------------------------------------
function initContactForm() {
  const form = document.getElementById("contact-form");
  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const messageInput = document.getElementById("contact-message");
  const status = document.getElementById("form-status");

  const errorName = document.getElementById("error-name");
  const errorEmail = document.getElementById("error-email");
  const errorMessage = document.getElementById("error-message");

  if (!form) return;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(input, errorEl, message) {
    const wrapper = input.closest(".form-field");
    if (message) {
      wrapper?.classList.add("has-error");
      errorEl.textContent = message;
      return false;
    }
    wrapper?.classList.remove("has-error");
    errorEl.textContent = "";
    return true;
  }

  function showStatus(type, message) {
    status.hidden = false;
    status.className = `form-status ${type === "success" ? "is-success" : "is-error"}`;
    status.textContent = message;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const msgVal = messageInput.value.trim();

    const validName = setFieldError(
      nameInput,
      errorName,
      nameVal.length < 2 ? "Please enter your full name." : ""
    );
    const validEmail = setFieldError(
      emailInput,
      errorEmail,
      !emailPattern.test(emailVal) ? "Please enter a valid email address." : ""
    );
    const validMsg = setFieldError(
      messageInput,
      errorMessage,
      msgVal.length < 10 ? "Please write a message of at least 10 characters." : ""
    );

    if (!validName || !validEmail || !validMsg) {
      showStatus("error", "Please fix the highlighted fields before submitting.");
      return;
    }

    form.reset();
    showStatus(
      "success",
      "Validation passed! Note: this is a frontend demonstration — no backend is configured, so your message was not actually sent."
    );
  });

  // Live clear errors on typing
  [
    [nameInput, errorName],
    [emailInput, errorEmail],
    [messageInput, errorMessage]
  ].forEach(([input, errEl]) => {
    input.addEventListener("input", () => {
      setFieldError(input, errEl, "");
      if (!status.hidden) status.hidden = true;
    });
  });
}

// ----------------------------------------------------------------------------
// 12. INITIALIZE EVERYTHING ON DOM READY
// ----------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initPreloader();
  initProfileFallback();
  initNavigation();
  initTypingEffect();
  initParticles();
  initScrollEffects();
  initCardInteractions();
  initCustomCursor();
  initProjectModal();
  initContactForm();
});
