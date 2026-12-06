"use strict";
// ========================================
// 1. MOBILE NAVIGATION
// ========================================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

function closeMenu() {

    navMenu.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");

}

menuToggle.addEventListener("click", function () {

    const isOpen = navMenu.classList.toggle("active");
    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});

// Close mobile menu after clicking a link

navLinks.forEach(function (link) {

    link.addEventListener("click", closeMenu);

});

// Close menu when clicking outside navigation

document.addEventListener("click", function (event) {

    const clickedInsideMenu = navMenu.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);
    if (!clickedInsideMenu && !clickedToggle) {
        closeMenu();
    }

});

// Close menu when screen becomes desktop-sized
window.addEventListener("resize", function () {

    if (window.innerWidth > 768) {
        closeMenu();
    }

});

// ========================================
// 2. DYNAMIC COPYRIGHT YEAR
// ========================================

const currentYear = document.getElementById("current-year");
currentYear.textContent = new Date().getFullYear();

// ========================================
// 3. NAVIGATION ACCESSIBILITY
// ========================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeMenu();
    }

});


// ========================================
// 4. HIGHLIGHT ACTIVE SECTION IN NAV
// ========================================

const sections = document.querySelectorAll("main section[id]");
function updateActiveLink() {

    const scrollPos = window.scrollY + 120;
    let currentId = "";
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    sections.forEach(function (section) {
        if (scrollPos >= section.offsetTop) {
            currentId = section.id;
        }
    });

    if (atBottom && sections.length) {
        currentId = sections[sections.length - 1].id;
    }

    navLinks.forEach(function (link) {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + currentId
        );
    });

}

window.addEventListener("scroll", updateActiveLink, { passive: true });
updateActiveLink();


// ========================================
// 5. THEME TOGGLE (dark / light)
// ========================================

const themeToggle = document.getElementById("theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');
const root = document.documentElement;

function applyTheme(theme) {
    if (theme === "light") {
        root.setAttribute("data-theme", "light");
    } else {
        root.removeAttribute("data-theme");
    }
    themeToggle.setAttribute(
        "aria-label",
        theme === "light" ? "Switch to dark theme" : "Switch to light theme"
    );
    if (themeMeta) {
        themeMeta.setAttribute("content", theme === "light" ? "#F8FAFC" : "#090D18");
    }
}

let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (e) { /* storage blocked */ }
const initialTheme = savedTheme === "light" || savedTheme === "dark"
    ? savedTheme
    : (root.getAttribute("data-theme") === "light" ? "light" : "dark");
applyTheme(initialTheme);

themeToggle.addEventListener("click", function () {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
});


// ========================================
// 6. TYPING EFFECT
// ========================================

const typedEl = document.getElementById("typed");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typedEl && reduceMotion) {
    typedEl.textContent = "Aspiring Software Developer";
}

if (typedEl && !reduceMotion) {
    const phrases = [
        "Aspiring Software Developer",
        "Android App Developer",
        "Frontend Developer",
        "Python & Flask Builder"
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function type() {
        const phrase = phrases[phraseIndex];
        charIndex += deleting ? -1 : 1;
        typedEl.textContent = phrase.slice(0, charIndex);

        let delay = deleting ? 40 : 80;
        if (!deleting && charIndex === phrase.length) {
            deleting = true;
            delay = 1600;
        } else if (deleting && charIndex === 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            delay = 350;
        }
        setTimeout(type, delay);
    }

    typedEl.textContent = "";
    setTimeout(type, 500);
}


// ========================================
// 7. PROJECT FILTERS
// ========================================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card[data-cat]");
const projectGrids = document.querySelectorAll(".projects-grid");
const internshipHeading = document.querySelector(".subsection-heading");
const internshipGrid = document.querySelector(".projects-grid-two");

function applyFilter(filter) {
    projectCards.forEach(function (card) {
        const show = filter === "all" || card.dataset.cat.split(" ").includes(filter);
        card.hidden = !show;
    });
    projectGrids.forEach(function (grid) {
        grid.hidden = !grid.querySelector(".project-card:not([hidden])");
    });
    if (internshipHeading && internshipGrid) {
        internshipHeading.hidden = internshipGrid.hidden;
    }
}

filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        filterButtons.forEach(function (b) {
            b.classList.toggle("active", b === btn);
            b.setAttribute("aria-pressed", String(b === btn));
        });
        applyFilter(btn.dataset.filter);
    });
});


// ========================================
// 8. CONTACT FORM
// ========================================
// Messages are delivered to CONTACT_EMAIL through FormSubmit (free, no sign-up).
// IMPORTANT: the first time anyone submits the form from your live site,
// FormSubmit emails you an "Activate Form" link. Click it once and every
// later message arrives in your inbox. (Check Spam if you don't see it.)
// If sending fails (offline, blocked, not yet activated), the visitor gets a
// one-click "Send via Gmail" link so the message is never lost.
const CONTACT_EMAIL = "gompacharankumar21@gmail.com";
const FORM_ENDPOINT = "https://formsubmit.co/ajax/" + CONTACT_EMAIL;

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

function setStatus(text, type) {
    if (!formStatus) return;
    formStatus.textContent = text;
    formStatus.className = "form-status" + (type ? " " + type : "");
}

function showGmailFallback(name, email, message) {
    const subject = "Portfolio message from " + name;
    const body = message + "\n\n- " + name + " (" + email + ")";
    const link = document.createElement("a");
    link.href = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(CONTACT_EMAIL) +
        "&su=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Send via Gmail instead";
    link.style.textDecoration = "underline";
    link.style.marginLeft = "6px";
    formStatus.appendChild(link);
}

// Anti-spam (FormSubmit's CAPTCHA page cannot be used with AJAX sends, so we use:
// a hidden honeypot field, a minimum time on the page, and a short cooldown between sends)
const formShownAt = Date.now();
const MIN_FILL_MS = 3000;
const COOLDOWN_MS = 30000;

function lastSentAt() {
    try { return Number(localStorage.getItem("cf-last-sent") || 0); } catch (e) { return 0; }
}

function markSent() {
    try { localStorage.setItem("cf-last-sent", String(Date.now())); } catch (e) { /* storage blocked */ }
}

if (contactForm) {
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = contactForm.elements.name.value.trim();
        const email = contactForm.elements.email.value.trim();
        const message = contactForm.elements.message.value.trim();

        const honey = contactForm.elements._honey ? contactForm.elements._honey.value : "";
        if (honey) {
            // A bot filled the hidden field: pretend it worked and send nothing
            contactForm.reset();
            setStatus("Thanks! Your message has been sent.", "ok");
            return;
        }

        if (!name || !email || !message) {
            setStatus("Please fill in all fields.", "err");
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setStatus("Please enter a valid email address.", "err");
            return;
        }

        if (Date.now() - formShownAt < MIN_FILL_MS) {
            setStatus("Please review your message, then press send again.", "err");
            return;
        }
        if (Date.now() - lastSentAt() < COOLDOWN_MS) {
            setStatus("Please wait a few seconds before sending another message.", "err");
            return;
        }

        setStatus("Sending...", "");
        if (submitBtn) submitBtn.disabled = true;

        const controller = new AbortController();
        const requestTimeout = window.setTimeout(function () {
            controller.abort();
        }, 15000);

        fetch(FORM_ENDPOINT, {
            method: "POST",
            signal: controller.signal,
            headers: { "Accept": "application/json", "Content-Type": "application/json" },
            body: JSON.stringify({
                name: name,
                email: email,
                message: message,
                _subject: "Portfolio message from " + name,
                _replyto: email,
                _template: "table",
                _honey: "",
                _captcha: "false"
            })
        }).then(function (res) {
            return res.json().catch(function () { return {}; }).then(function (data) {
                if (!res.ok || data.success === false || data.success === "false") {
                    throw new Error(data.message || "Form service rejected the request");
                }
                contactForm.reset();
                markSent();
                setStatus("The form service accepted your message. If this is the first submission, complete its activation email.", "ok");
            });
        }).catch(function () {
            setStatus("Couldn't confirm automatic delivery. Use the fallback link below.", "err");
            showGmailFallback(name, email, message);
        }).finally(function () {
            window.clearTimeout(requestTimeout);
            if (submitBtn) submitBtn.disabled = false;
        });
    });
}


// ========================================
// 9. BACK TO TOP
// ========================================

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
    backToTop.classList.toggle("show", window.scrollY > 500);
}, { passive: true });

backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
});


// ========================================
// 10. SCROLL REVEAL ANIMATIONS
// ========================================

if ("IntersectionObserver" in window && !reduceMotion) {
    const targets = document.querySelectorAll(
        ".section-heading, .subsection-heading, .about-card, .highlight-card, " +
        ".education-card, .skill-card, .project-card, .resume-card, " +
        ".contact-card, .contact-form, .filter-bar"
    );
    document.documentElement.classList.add("js-reveal");

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    targets.forEach(function (el, i) {
        el.classList.add("reveal");
        el.style.transitionDelay = (i % 3) * 80 + "ms";
        observer.observe(el);
    });
}
