/* ============================================================
   script.js — Main JavaScript
   Alex Rivera Portfolio — Interactions & Features
   ============================================================ */

(function () {
  "use strict";

  /* ==================== DOM READY ==================== */
  document.addEventListener("DOMContentLoaded", init);

  function init() {
    initLoader();
    initTheme();
    initNavigation();
    initSmoothScroll();
    initScrollProgress();
    initActiveNav();
    initTyping();
    initScrollReveal();
    initCounters();
    initSkillBars();
    initProjectFilter();
    initTestimonials();
    initContactForm();
    initBackToTop();
    initCustomCursor();
    initMouseGlow();
    initRipple();
    initTilt();
    initMagnetic();
    initParallax();
    initYear();
    initLazyImages();
  }

  /* ==================== LOADING SCREEN ==================== */
  function initLoader() {
    const loader = document.getElementById("loader");
    if (!loader) return;

    const finish = () => {
      loader.classList.add("hidden");
      loader.setAttribute("aria-busy", "false");
      document.body.classList.add("loaded");
      document.querySelectorAll(".hero .reveal").forEach((el) => {
        el.classList.add("revealed");
      });
    };

    window.addEventListener("load", () => setTimeout(finish, 1200));

    if (document.readyState === "complete") {
      setTimeout(finish, 1200);
    }
  }

  /* ==================== THEME TOGGLE ==================== */
  function initTheme() {
    const toggle = document.getElementById("theme-toggle");
    const stored = localStorage.getItem("portfolio-theme");

    if (stored === "light") {
      document.documentElement.setAttribute("data-theme", "light");
    } else if (stored === "dark") {
      document.documentElement.removeAttribute("data-theme");
    }

    if (!toggle) return;

    toggle.addEventListener("click", () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      if (isLight) {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("portfolio-theme", "dark");
      } else {
        document.documentElement.setAttribute("data-theme", "light");
        localStorage.setItem("portfolio-theme", "light");
      }
    });
  }

  /* ==================== NAVIGATION / HAMBURGER ==================== */
  function initNavigation() {
    const toggle = document.getElementById("nav-toggle");
    const menu = document.getElementById("nav-menu");
    const header = document.getElementById("header");
    const links = document.querySelectorAll(".nav__link");

    if (toggle && menu) {
      toggle.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("open");
        toggle.classList.toggle("active", isOpen);
        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
        document.body.style.overflow = isOpen ? "hidden" : "";
      });

      links.forEach((link) => {
        link.addEventListener("click", () => {
          menu.classList.remove("open");
          toggle.classList.remove("active");
          toggle.setAttribute("aria-expanded", "false");
          toggle.setAttribute("aria-label", "Open menu");
          document.body.style.overflow = "";
        });
      });
    }

    if (header) {
      const onScroll = () => {
        header.classList.toggle("scrolled", window.scrollY > 40);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }

  /* ==================== SMOOTH SCROLL ==================== */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const id = anchor.getAttribute("href");
        if (!id || id === "#") return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  /* ==================== SCROLL PROGRESS ==================== */
  function initScrollProgress() {
    const bar = document.getElementById("scroll-progress");
    if (!bar) return;

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = progress + "%";
      bar.setAttribute("aria-valuenow", String(Math.round(progress)));
    };

    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  /* ==================== ACTIVE NAV LINK ==================== */
  function initActiveNav() {
    const sections = document.querySelectorAll("section[id]");
    const links = document.querySelectorAll(".nav__link");
    if (!sections.length || !links.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          links.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === "#" + id);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ==================== TYPING ANIMATION ==================== */
  function initTyping() {
    const el = document.getElementById("typing-text");
    if (!el) return;

    const roles = ["Frontend Developer", "Web Developer", "Software Developer"];
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let pause = false;

    function tick() {
      const current = roles[roleIndex];

      if (pause) {
        pause = false;
        setTimeout(tick, deleting ? 350 : 1800);
        return;
      }

      if (!deleting) {
        el.textContent = current.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          deleting = true;
          pause = true;
        }
      } else {
        el.textContent = current.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          pause = true;
        }
      }

      setTimeout(tick, deleting ? 40 : 85);
    }

    tick();
  }

  /* ==================== SCROLL REVEAL ==================== */
  function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ==================== ANIMATED COUNTERS ==================== */
  function initCounters() {
    const counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;

    const animate = (el) => {
      const target = parseInt(el.getAttribute("data-count"), 10);
      const duration = 1800;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        el.textContent = String(Math.floor(eased * target));
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = String(target);
      };

      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          if (el.dataset.counted) return;
          el.dataset.counted = "true";
          animate(el);
          observer.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((c) => observer.observe(c));
  }

  /* ==================== SKILL PROGRESS BARS ==================== */
  function initSkillBars() {
    const fills = document.querySelectorAll(".skill-bar__fill");
    if (!fills.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const fill = entry.target;
          fill.style.width = fill.getAttribute("data-width");
          const card = fill.closest(".skill-card");
          if (card) card.classList.add("revealed");
          observer.unobserve(fill);
        });
      },
      { threshold: 0.25 }
    );

    fills.forEach((f) => observer.observe(f));
  }

  /* ==================== PROJECT FILTERING ==================== */
  function initProjectFilter() {
    const buttons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".project-card");
    if (!buttons.length || !cards.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");

        buttons.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");

        cards.forEach((card, i) => {
          const categories = card.getAttribute("data-category") || "";
          const match = filter === "all" || categories.split(" ").includes(filter);

          if (match) {
            card.classList.remove("hidden", "filtering-out");
            card.style.transitionDelay = i * 0.04 + "s";
            requestAnimationFrame(() => card.classList.add("revealed"));
          } else {
            card.classList.add("filtering-out");
            setTimeout(() => {
              if (card.classList.contains("filtering-out")) {
                card.classList.add("hidden");
              }
            }, 350);
          }
        });
      });
    });
  }

  /* ==================== TESTIMONIALS SLIDER ==================== */
  function initTestimonials() {
    const track = document.getElementById("testimonials-track");
    const prev = document.getElementById("testimonial-prev");
    const next = document.getElementById("testimonial-next");
    const dotsWrap = document.getElementById("testimonials-dots");
    if (!track) return;

    const slides = track.querySelectorAll("[data-slide]");
    let index = 0;
    let timer = null;
    const total = slides.length;

    if (dotsWrap) {
      slides.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.className = "testimonials__dot" + (i === 0 ? " active" : "");
        dot.setAttribute("aria-label", "Go to testimonial " + (i + 1));
        dot.setAttribute("role", "tab");
        dot.type = "button";
        dot.addEventListener("click", () => goTo(i));
        dotsWrap.appendChild(dot);
      });
    }

    function goTo(i) {
      index = ((i % total) + total) % total;
      track.style.transform = "translateX(-" + index * 100 + "%)";
      if (dotsWrap) {
        dotsWrap.querySelectorAll(".testimonials__dot").forEach((d, di) => {
          d.classList.toggle("active", di === index);
        });
      }
      resetAutoplay();
    }

    function resetAutoplay() {
      clearInterval(timer);
      timer = setInterval(() => goTo(index + 1), 5500);
    }

    if (prev) prev.addEventListener("click", () => goTo(index - 1));
    if (next) next.addEventListener("click", () => goTo(index + 1));

    const slider = track.closest(".testimonials__slider");
    if (slider) {
      slider.addEventListener("mouseenter", () => clearInterval(timer));
      slider.addEventListener("mouseleave", resetAutoplay);
    }

    let startX = 0;
    track.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
    }, { passive: true });
    track.addEventListener("touchend", (e) => {
      const diff = e.changedTouches[0].clientX - startX;
      if (Math.abs(diff) > 50) goTo(index + (diff < 0 ? 1 : -1));
    }, { passive: true });

    resetAutoplay();
  }

  /* ==================== CONTACT FORM ==================== */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const status = document.getElementById("form-status");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      const fields = [
        { id: "name", message: "Please enter your name." },
        { id: "email", message: "Please enter a valid email.", type: "email" },
        { id: "subject", message: "Please enter a subject." },
        { id: "message", message: "Please enter your message." },
      ];

      fields.forEach(function (field) {
        const input = document.getElementById(field.id);
        const group = input.closest(".form-group");
        const error = group.querySelector(".form-error");
        let fieldValid = true;

        if (!input.value.trim()) fieldValid = false;
        else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
          fieldValid = false;
        }

        group.classList.toggle("error", !fieldValid);
        error.textContent = fieldValid ? "" : field.message;
        if (!fieldValid) valid = false;
      });

      if (!valid) {
        if (status) {
          status.textContent = "Please fix the errors above.";
          status.className = "form-status error";
        }
        return;
      }

      if (status) {
        status.textContent = "Message sent successfully! I'll get back to you soon.";
        status.className = "form-status success";
      }
      form.reset();

      setTimeout(function () {
        if (status) {
          status.textContent = "";
          status.className = "form-status";
        }
      }, 5000);
    });

    form.querySelectorAll("input, textarea").forEach(function (input) {
      input.addEventListener("input", function () {
        const group = input.closest(".form-group");
        group.classList.remove("error");
        const error = group.querySelector(".form-error");
        if (error) error.textContent = "";
      });
    });
  }

  /* ==================== BACK TO TOP ==================== */
  function initBackToTop() {
    const btn = document.getElementById("back-to-top");
    if (!btn) return;

    window.addEventListener(
      "scroll",
      function () {
        btn.classList.toggle("visible", window.scrollY > 500);
      },
      { passive: true }
    );

    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ==================== CUSTOM CURSOR ==================== */
  function initCustomCursor() {
    const cursor = document.querySelector(".cursor");
    const dot = document.querySelector(".cursor__dot");
    const ring = document.querySelector(".cursor__ring");

    if (!cursor || !dot || !ring) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.innerWidth < 993) return;

    document.body.classList.add("has-custom-cursor");

    var mouseX = 0;
    var mouseY = 0;
    var ringX = 0;
    var ringY = 0;

    document.addEventListener("mousemove", function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX + "px";
      dot.style.top = mouseY + "px";
    });

    (function animateRing() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      ring.style.left = ringX + "px";
      ring.style.top = ringY + "px";
      requestAnimationFrame(animateRing);
    })();

    var hoverTargets = "a, button, input, textarea, .filter-btn, [data-tilt], .nav__link";
    document.addEventListener("mouseover", function (e) {
      if (e.target.closest(hoverTargets)) cursor.classList.add("hover");
    });
    document.addEventListener("mouseout", function (e) {
      if (e.target.closest(hoverTargets)) cursor.classList.remove("hover");
    });
  }

  /* ==================== MOUSE GLOW EFFECT ==================== */
  function initMouseGlow() {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.innerWidth < 993) return;

    var glow = document.createElement("div");
    glow.className = "mouse-glow";
    document.body.appendChild(glow);

    document.addEventListener("mousemove", function (e) {
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
      glow.classList.add("active");
    });
  }

  /* ==================== RIPPLE BUTTONS ==================== */
  function initRipple() {
    document.querySelectorAll(".ripple").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        var rect = this.getBoundingClientRect();
        var size = Math.max(rect.width, rect.height);
        var x = e.clientX - rect.left - size / 2;
        var y = e.clientY - rect.top - size / 2;

        var span = document.createElement("span");
        span.className = "ripple-effect";
        span.style.width = size + "px";
        span.style.height = size + "px";
        span.style.left = x + "px";
        span.style.top = y + "px";

        this.appendChild(span);
        setTimeout(function () { span.remove(); }, 600);
      });
    });
  }

  /* ==================== 3D TILT CARDS ==================== */
  function initTilt() {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    document.querySelectorAll("[data-tilt]").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -7;
        var rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 7;

        card.style.transform =
          "perspective(1000px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg) scale3d(1.02, 1.02, 1.02)";
      });

      card.addEventListener("mouseleave", function () {
        card.style.transition = "transform 0.5s ease";
        card.style.transform = "";
        setTimeout(function () { card.style.transition = ""; }, 500);
      });
    });
  }

  /* ==================== MAGNETIC BUTTONS ==================== */
  function initMagnetic() {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    document.querySelectorAll(".btn--primary, .hero__social-link, .back-to-top").forEach(function (el) {
      el.classList.add("magnetic");

      el.addEventListener("mousemove", function (e) {
        var rect = el.getBoundingClientRect();
        var x = e.clientX - rect.left - rect.width / 2;
        var y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = "translate(" + x * 0.25 + "px, " + y * 0.25 + "px)";
      });

      el.addEventListener("mouseleave", function () {
        el.style.transform = "";
      });
    });
  }

  /* ==================== HERO PARALLAX ==================== */
  function initParallax() {
    var wrap = document.querySelector(".hero__image-wrap");
    var blobs = document.querySelectorAll(".blob");
    if (!wrap) return;

    window.addEventListener(
      "scroll",
      function () {
        var y = window.scrollY;
        if (y > window.innerHeight) return;
        wrap.style.transform = "translateY(" + y * 0.12 + "px)";
        blobs.forEach(function (blob, i) {
          blob.style.transform = "translateY(" + y * (0.06 + i * 0.03) + "px)";
        });
      },
      { passive: true }
    );
  }

  /* ==================== COPYRIGHT YEAR ==================== */
  function initYear() {
    var el = document.getElementById("year");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  /* ==================== LAZY LOADING IMAGES ==================== */
  function initLazyImages() {
    if ("loading" in HTMLImageElement.prototype) return;

    var images = document.querySelectorAll('img[loading="lazy"]');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var img = entry.target;
        if (img.dataset.src) img.src = img.dataset.src;
        observer.unobserve(img);
      });
    });

    images.forEach(function (img) { observer.observe(img); });
  }
})();
