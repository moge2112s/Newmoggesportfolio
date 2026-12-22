
// =========================
// MOBILE MENU
// =========================

const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {

    const isOpen = menu.classList.toggle("open");

    menuBtn.setAttribute("aria-expanded", isOpen);

    menuBtn.textContent = isOpen ? "✕" : "☰";

});


// =========================
// CLOSE MENU AFTER CLICK
// =========================

const links = [...menu.querySelectorAll("a")];

links.forEach(link => {

    link.addEventListener("click", () => {

        menu.classList.remove("open");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.textContent = "☰";

    });

});


// =========================
// ACTIVE NAVIGATION LINK
// =========================

const sections = links.map(link =>
    document.querySelector(link.getAttribute("href"))
);

function markActive() {

    let current = 0;

    sections.forEach((section, index) => {

        if (
            section &&
            section.getBoundingClientRect().top <= 120
        ) {
            current = index;
        }

    });

    links.forEach((link, index) => {

        link.classList.toggle(
            "active",
            index === current
        );

    });

}

window.addEventListener("scroll", markActive, {
    passive: true
});

markActive();


// =========================
// AUTOMATIC COPYRIGHT YEAR
// =========================

document.getElementById("year").textContent =
    new Date().getFullYear();
