document.addEventListener("DOMContentLoaded", () => {

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /*==========================
        Mobile Navigation
    ==========================*/

    const header = document.querySelector(".header");
    const menuBtn = document.querySelector(".menu-btn");
    const navbar = document.querySelector(".navbar");

    const setMenu = (open) => {
        if (!menuBtn || !navbar) return;
        navbar.classList.toggle("show", open);
        menuBtn.classList.toggle("active", open);
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        menuBtn.textContent = open ? "✕" : "☰";
    };

    if (menuBtn && navbar) {
        menuBtn.addEventListener("click", () => {
            setMenu(!navbar.classList.contains("show"));
        });

        // Close when a menu link is tapped
        document.querySelectorAll(".nav-links a").forEach(link => {
            link.addEventListener("click", () => setMenu(false));
        });

        // Close when tapping outside the header
        document.addEventListener("click", (e) => {
            if (navbar.classList.contains("show") && header && !header.contains(e.target)) {
                setMenu(false);
            }
        });

        // Close with the Escape key
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && navbar.classList.contains("show")) {
                setMenu(false);
                menuBtn.focus();
            }
        });

        // Reset the menu if the window grows back to desktop size
        window.addEventListener("resize", () => {
            if (window.innerWidth > 992) setMenu(false);
        });
    }

    /*==========================
        Scroll: active link + header style
    ==========================*/

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a[href^='#']");

    const onScroll = () => {
        const y = window.scrollY;

        // Header gets a stronger background once you leave the top
        if (header) header.classList.toggle("scrolled", y > 20);

        // Highlight the link for the section currently in view
        let current = "Home";
        sections.forEach(section => {
            if (y >= section.offsetTop - 140) current = section.id;
        });
        // At the very bottom, the last section is the active one
        if (window.innerHeight + y >= document.documentElement.scrollHeight - 4 && sections.length) {
            current = sections[sections.length - 1].id;
        }

        navLinks.forEach(link => {
            link.classList.toggle("active", link.getAttribute("href") === "#" + current);
        });
    };

    let ticking = false;
    window.addEventListener("scroll", () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(() => {
                onScroll();
                ticking = false;
            });
        }
    }, { passive: true });
    onScroll();

    /*==========================
        Smooth Scroll
    ==========================*/

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const hash = this.getAttribute("href");
            if (!hash || hash === "#") return;
            const target = document.querySelector(hash);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
            }
        });
    });

    /*==========================
        Reveal Animation
    ==========================*/

    const revealElements = document.querySelectorAll(".reveal");
    if (revealElements.length) {
        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        revealElements.forEach(el => revealObserver.observe(el));
    }

    /*==========================
        Animated Counters (start when scrolled into view)
    ==========================*/

    const runCounter = (counter) => {
        const target = +counter.dataset.target;
        if (prefersReducedMotion) {
            counter.textContent = target;
            return;
        }
        const increment = target / 80;
        const step = () => {
            const count = +counter.textContent;
            if (count < target) {
                counter.textContent = Math.min(target, Math.ceil(count + increment));
                requestAnimationFrame(step);
            } else {
                counter.textContent = target;
            }
        };
        step();
    };

    const counters = document.querySelectorAll(".counter");
    if (counters.length) {
        const counterObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    runCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.4 });
        counters.forEach(c => counterObserver.observe(c));
    }

    /*==========================
        Contact Form (EmailJS)
    ==========================*/

    // Public keys are meant to be visible in frontend code. In your EmailJS dashboard,
    // set a monthly send limit so nobody can use up your free quota.
    const EMAILJS_PUBLIC_KEY = "by1jFKK-pNV0fj-uV";
    const EMAILJS_SERVICE_ID = "service_8uk1ocd";
    const EMAILJS_TEMPLATE_ID = "template_1i79opi";

    if (window.emailjs) {
        emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
    }

    const form = document.querySelector(".contact-form");
    const submitBtn = document.querySelector("#contact-submit-btn");
    const statusEl = document.querySelector("#contact-form-status");

    const setStatus = (text, color) => {
        if (!statusEl) return;
        statusEl.textContent = text;
        statusEl.style.color = color || "";
    };

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const data = new FormData(form);

            // Hidden spam trap: real people never fill this in
            if (data.get("website")) {
                setStatus("Thank you! Your message has been sent.", "#2ecc71");
                form.reset();
                return;
            }

            if (!window.emailjs) {
                setStatus("The message service didn't load. Please email me directly at afemi3753@gmail.com.", "#e74c3c");
                return;
            }

            // Send every common variable name so it works with whichever
            // names your EmailJS template uses.
            const name = (data.get("name") || "").toString().trim();
            const email = (data.get("email") || "").toString().trim();
            const subject = (data.get("title") || "").toString().trim();
            const message = (data.get("message") || "").toString().trim();
            const params = {
                name, from_name: name,
                email, reply_to: email, from_email: email,
                title: subject, subject,
                message
            };

            const originalBtnText = submitBtn ? submitBtn.innerHTML : "";
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = "Sending...";
            }
            setStatus("");

            emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params)
                .then(() => {
                    setStatus("Thank you! Your message has been sent.", "#2ecc71");
                    form.reset();
                })
                .catch((error) => {
                    console.error("EmailJS error:", error);
                    setStatus("Something went wrong. Please email me directly at afemi3753@gmail.com.", "#e74c3c");
                })
                .finally(() => {
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalBtnText;
                    }
                });
        });
    }


    /*==========================
      Motion system (GSAP + ScrollTrigger)
    ==========================*/
    document.documentElement.classList.add("js-motion");
    if (!prefersReducedMotion && window.gsap) {
        if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
        gsap.from(".hero-visual", { opacity: 0, y: 34, scale: .96, duration: 1.15, ease: "power3.out", delay: .18 });
        gsap.from(".float-chip", { opacity: 0, y: 18, scale: .85, stagger: .12, duration: .7, ease: "back.out(1.7)", delay: .55 });
        if (window.ScrollTrigger) {
            gsap.utils.toArray(".section-title, .about-container, .stat-card, .service-card, .project-card, .skills-bars, .tech-card, .contact-info, .contact-form").forEach((el) => {
                gsap.from(el, { opacity: 0, y: 32, duration: .75, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
            });
            gsap.utils.toArray(".progress-bar").forEach((bar) => {
                const width = getComputedStyle(bar).width;
                gsap.fromTo(bar, { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, duration: 1.1, ease: "power2.out", scrollTrigger: { trigger: bar, start: "top 92%", once: true } });
            });
        }
    }

    /*==========================
      Project category filters
    ==========================*/
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card[data-category]");
    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const filter = button.dataset.filter;
            filterButtons.forEach((item) => {
                const active = item === button;
                item.classList.toggle("is-active", active);
                item.setAttribute("aria-pressed", String(active));
            });
            projectCards.forEach((card) => {
                const show = filter === "all" || card.dataset.category === filter;
                card.classList.toggle("is-filtered-out", !show);
                if (show && !prefersReducedMotion && window.gsap) {
                    gsap.fromTo(card, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .35, ease: "power2.out", clearProps: "all" });
                }
            });
        });
    });

    /*==========================
      Reading progress + back to top
    ==========================*/
    const progressBar = document.querySelector(".reading-progress span");
    const topButton = document.querySelector(".back-to-top");
    const updatePageChrome = () => {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
        if (progressBar) progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
        if (topButton) topButton.classList.toggle("is-visible", window.scrollY > 500);
    };
    window.addEventListener("scroll", updatePageChrome, { passive: true });
    window.addEventListener("resize", updatePageChrome, { passive: true });
    updatePageChrome();
    if (topButton) topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" }));

    /*==========================
        Footer year
    ==========================*/

    const year = document.querySelector("#year");
    if (year) year.textContent = new Date().getFullYear();
});
