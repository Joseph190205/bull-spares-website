
// ===========================================
// BULL SPARES - WEBSITE ANIMATIONS
// ===========================================

// IMAGE FALLBACK
// Prevents broken image spaces.

function imageFallback(img) {
    img.style.display = "none";

    const fallback = img.parentElement.querySelector(".image-fallback");

    if (fallback) {
        fallback.style.display = "flex";
    }
}

// LOADER
window.addEventListener("load", function () {
    const loader = document.getElementById("pageLoader");

    if (loader) {
        setTimeout(function () {
            loader.classList.add("loader-hidden");
        }, 500);
    }
});

// SCROLL REVEAL
document.addEventListener("DOMContentLoaded", function () {

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(function (element, index) {

            element.style.transitionDelay = (index % 3) * 100 + "ms";

            observer.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("is-visible");
        });

    }

});

// CLOSE MOBILE NAVBAR AFTER CLICK
document.querySelectorAll(".navbar-nav .nav-link").forEach(function (link) {

    link.addEventListener("click", function () {

        const menu = document.getElementById("mainMenu");

        if (menu && menu.classList.contains("show")) {

            const collapse = bootstrap.Collapse.getOrCreateInstance(menu);

            collapse.hide();

        }

    });

});

// IMAGE FALLBACK FOR IMAGES THAT FAILED BEFORE SCRIPT LOAD
document.querySelectorAll("img").forEach(function (img) {

    if (img.complete && img.naturalWidth === 0) {
        imageFallback(img);
    }

});
