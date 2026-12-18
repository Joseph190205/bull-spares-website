
// ======================================
// BULL SPARES - INTERACTIVE WEBSITE
// ======================================

// PAGE LOADER
window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    if (loader) {
        setTimeout(function () {
            loader.classList.add("hide");
        }, 600);
    }

});

// SCROLL REVEAL
document.addEventListener("DOMContentLoaded", function () {

    const elements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });

        elements.forEach(function (element, index) {

            element.style.transitionDelay = (index % 3) * 100 + "ms";

            observer.observe(element);

        });

    } else {

        elements.forEach(function (element) {
            element.classList.add("visible");
        });

    }

});

// MOBILE NAVBAR CLOSE
document.querySelectorAll(".navbar-nav .nav-link").forEach(function (link) {

    link.addEventListener("click", function () {

        const menu = document.getElementById("navbarMenu");

        if (menu && menu.classList.contains("show")) {

            bootstrap.Collapse.getOrCreateInstance(menu).hide();

        }

    });

});

// SMOOTH ANCHOR NAVIGATION
document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") {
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
