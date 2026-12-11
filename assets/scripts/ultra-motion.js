/* =========================================================
   ULTRA-MOTION ENGINE (Zero-Touch DOM Enhancement)
   ========================================================= */
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.addEventListener("DOMContentLoaded", () => {
    initScrollProgress();
    initCursorAura();
    initHeroEntrance();
    initScrollReveals();
    initCard3DTilt();
    initMagneticButtons();
  });

  // 1. Top Gradient Scroll Bar
  function initScrollProgress() {
    const bar = document.createElement("div");
    bar.id = "um-scroll-progress";
    document.body.appendChild(bar);

    window.addEventListener(
      "scroll",
      () => {
        const scrollTop = window.scrollY;
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        bar.style.width = `${pct}%`;
      },
      { passive: true }
    );
  }

  // 2. Soft Ambient Glow Following Pointer
  function initCursorAura() {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const aura = document.createElement("div");
    aura.id = "um-cursor-aura";
    document.body.appendChild(aura);

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;

    window.addEventListener(
      "mousemove",
      (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
      },
      { passive: true }
    );

    function animateAura() {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      aura.style.transform = `translate(${currentX - 160}px, ${currentY - 160}px)`;
      requestAnimationFrame(animateAura);
    }
    animateAura();
  }

  // 3. Staggered Hero Text Reveal on Load
  function initHeroEntrance() {
    const heroHeading = document.querySelector("header h1, main h1, h1");
    if (!heroHeading) return;

    heroHeading.style.opacity = "0";
    heroHeading.style.transform = "translateY(24px)";
    heroHeading.style.transition =
      "opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1), transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)";

    requestAnimationFrame(() => {
      setTimeout(() => {
        heroHeading.style.opacity = "1";
        heroHeading.style.transform = "translateY(0)";
      }, 100);
    });
  }

  // 4. IntersectionObserver Scroll Reveals with Auto-Staggering
  function initScrollReveals() {
    const selectors = [
      "section",
      "article",
      ".card",
      "[class*='project']",
      "[class*='skill']",
      "[class*='service']",
      "footer",
    ];

    const elements = Array.from(document.querySelectorAll(selectors.join(",")));

    elements.forEach((el, index) => {
      // Skip elements already visible above the fold
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85) return;

      el.classList.add("um-reveal");
      const stagger = (index % 4) + 1;
      el.classList.add(`um-delay-${stagger}`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("um-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    document.querySelectorAll(".um-reveal").forEach((el) => observer.observe(el));
  }

  // 5. Interactive 3D Perspective Tilt on Cards
  function initCard3DTilt() {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const cards = document.querySelectorAll(
      "article, .card, [class*='project'], [class*='work']"
    );

    cards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;

        card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(
          2
        )}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  // 6. Magnetic Pull Effect on Buttons & Primary CTAs
  function initMagneticButtons() {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const buttons = document.querySelectorAll(
      "button, .btn, [class*='btn'], a[href*='.pdf']"
    );

    buttons.forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${(x * 0.22).toFixed(1)}px, ${(
          y * 0.22
        ).toFixed(1)}px)`;
      });

      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }
})();

// Enhanced Cursor Dot + Spring Follower + Trail + Smart Hover States
  function initCursorAndFollower() {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const dot = document.createElement("div");
    dot.id = "um-cursor-dot";

    const follower = document.createElement("div");
    follower.id = "um-cursor-follower";

    const badge = document.createElement("div");
    badge.id = "um-cursor-badge";
    badge.textContent = "Explore";

    document.body.append(dot, follower, badge);
    document.body.classList.add("um-cursor-active");

    // Create 6 trailing dots
    const trailCount = 6;
    const trails = Array.from({ length: trailCount }, (_, i) => {
      const el = document.createElement("div");
      el.className = "um-cursor-trail";
      el.style.opacity = String(((trailCount - i) / trailCount) * 0.35);
      document.body.appendChild(el);
      return { el, x: -100, y: -100 };
    });

    let mouseX = -100;
    let mouseY = -100;
    let followerX = -100;
    let followerY = -100;
    let visible = false;

    const showCursor = () => {
      if (!visible) {
        visible = true;
        dot.style.opacity = "1";
        follower.style.opacity = "1";
      }
    };

    const hideCursor = () => {
      visible = false;
      dot.style.opacity = "0";
      follower.style.opacity = "0";
      badge.style.opacity = "0";
      trails.forEach((t) => (t.el.style.opacity = "0"));
    };

    window.addEventListener(
      "mousemove",
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        showCursor();

        // Instant precision dot
        dot.style.setProperty("--dot-x", `${mouseX}px`);
        dot.style.setProperty("--dot-y", `${mouseY}px`);
        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

        // Detect hover target type
        const target = e.target;
        const isCard = target.closest(
          "article, .card, [class*='project'], [class*='work']"
        );
        const isInteractive = target.closest(
          "a, button, [role='button'], .btn, [class*='btn'], input, textarea, select"
        );

        document.body.classList.toggle("um-cursor-card", Boolean(isCard));
        document.body.classList.toggle(
          "um-cursor-link",
          Boolean(!isCard && isInteractive)
        );
      },
      { passive: true }
    );

    window.addEventListener("mousedown", () => {
      document.body.classList.add("um-cursor-down");
    });

    window.addEventListener("mouseup", () => {
      document.body.classList.remove("um-cursor-down");
    });

    document.addEventListener("mouseleave", hideCursor);
    window.addEventListener("blur", hideCursor);
    document.addEventListener("mouseenter", showCursor);

    // Smooth lag loop for follower ring, badge, and trail
    const speed = 0.14; // Lower = smoother/heavier lag; Higher = snappier

    function renderLoop() {
      followerX += (mouseX - followerX) * speed;
      followerY += (mouseY - followerY) * speed;

      follower.style.transform = `translate3d(${followerX.toFixed(
        1
      )}px, ${followerY.toFixed(1)}px, 0)`;

      // Position badge slightly offset from follower
      badge.style.setProperty("--badge-x", `${(followerX + 18).toFixed(1)}px`);
      badge.style.setProperty("--badge-y", `${(followerY - 28).toFixed(1)}px`);
      badge.style.transform = `translate3d(${(followerX + 18).toFixed(
        1
      )}px, ${(followerY - 28).toFixed(1)}px, 0) scale(${
        document.body.classList.contains("um-cursor-card") ? 1 : 0.75
      })`;

      // Update trailing dots in chain
      let prevX = followerX;
      let prevY = followerY;
      trails.forEach((item, idx) => {
        const factor = 0.35 - idx * 0.04;
        item.x += (prevX - item.x) * Math.max(factor, 0.12);
        item.y += (prevY - item.y) * Math.max(factor, 0.12);
        item.el.style.transform = `translate3d(${item.x.toFixed(
          1
        )}px, ${item.y.toFixed(1)}px, 0) scale(${(
          1 -
          idx * 0.12
        ).toFixed(2)})`;
        if (visible) {
          item.el.style.opacity = String(((trailCount - idx) / trailCount) * 0.32);
        }
        prevX = item.x;
        prevY = item.y;
      });

      requestAnimationFrame(renderLoop);
    }

    renderLoop();
  }