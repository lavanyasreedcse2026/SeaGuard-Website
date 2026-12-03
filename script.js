
/* =========================================
   SEAGUARD WEBSITE INTERACTIVITY
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // ELEMENT REFERENCES

    const preloader = document.getElementById("preloader");
    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-link");
    const backToTop = document.getElementById("backToTop");
    const currentYear = document.getElementById("currentYear");

    // PRELOADER

    window.addEventListener("load", () => {
        if (preloader) {
            preloader.classList.add("hidden");
        }
    });

    // FALLBACK FOR SLOW LOADING

    setTimeout(() => {
        if (preloader) {
            preloader.classList.add("hidden");
        }
    }, 2500);

    // CURRENT YEAR

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // MOBILE MENU

    function closeMenu() {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
    }

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        document.body.classList.toggle(
            "menu-open",
            isOpen
        );

    });

    // CLOSE MENU AFTER CLICKING A LINK

    navItems.forEach((link) => {

        link.addEventListener("click", () => {
            closeMenu();
        });

    });

    // CLOSE MENU WITH ESCAPE KEY

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });

    // HEADER SCROLL EFFECT

    function updateHeader() {

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

    // BACK TO TOP VISIBILITY

    function updateBackToTop() {

        if (window.scrollY > 500) {
            backToTop.classList.add("visible");
        } else {
            backToTop.classList.remove("visible");
        }

    }

    // SCROLL EVENT

    window.addEventListener("scroll", () => {

        updateHeader();
        updateBackToTop();

    });

    // BACK TO TOP ACTION

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    // REVEAL ANIMATIONS

    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });

    // ACTIVE NAVIGATION BASED ON SECTION

    const sections = document.querySelectorAll("main section[id]");

    const sectionObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    const currentId = entry.target.getAttribute("id");

                    navItems.forEach((link) => {

                        link.classList.remove("active");

                        if (
                            link.getAttribute("href") === `#${currentId}`
                        ) {
                            link.classList.add("active");
                        }

                    });

                }

            });

        },
        {
            rootMargin: "-35% 0px -55% 0px"
        }
    );

    sections.forEach((section) => {
        sectionObserver.observe(section);
    });

    // PREVENT EMPTY NAVIGATION LINKS

    document.querySelectorAll('a[href^="#"]').forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                event.preventDefault();
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });

    // INITIAL STATE

    updateHeader();
    updateBackToTop();

});
