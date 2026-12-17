
document.addEventListener("DOMContentLoaded", function () {

    // Close mobile navbar after clicking a navigation link
    const navLinks = document.querySelectorAll(".nav-link");
    const menu = document.querySelector("#mainMenu");

    navLinks.forEach(link => {
        link.addEventListener("click", function () {
            if (menu && menu.classList.contains("show")) {
                bootstrap.Collapse.getOrCreateInstance(menu).hide();
            }
        });
    });

    // Reveal sections when scrolling
    const sections = document.querySelectorAll(
        ".about-section, .products-section, .why-section, .contact-section"
    );

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("section-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        sections.forEach(section => observer.observe(section));
    } else {
        sections.forEach(section => section.classList.add("section-visible"));
    }

});
