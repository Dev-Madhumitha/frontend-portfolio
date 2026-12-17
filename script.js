

// ===============================
// MOBILE NAVIGATION
// ===============================

const navbar = document.querySelector(".navbar");
const header = document.querySelector(".header");

const menuButton = document.createElement("button");

menuButton.className = "menu-toggle";
menuButton.innerHTML = '<i class="fas fa-bars"></i>';
menuButton.setAttribute("aria-label", "Toggle navigation");
menuButton.setAttribute("aria-expanded", "false");

header.appendChild(menuButton);

menuButton.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("active");

    menuButton.innerHTML = isOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';

    menuButton.setAttribute("aria-expanded", isOpen);
});

// Close menu after clicking a navigation link

document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");

        menuButton.innerHTML = '<i class="fas fa-bars"></i>';
        menuButton.setAttribute("aria-expanded", "false");
    });
});


// ===============================
// SCROLL REVEAL ANIMATION
// ===============================

const revealElements = document.querySelectorAll(
    ".about-content, .education-card, .skill-card, .certificate-card, .contact-card"
);

revealElements.forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(35px)";
    element.style.transition = "opacity 0.7s ease, transform 0.7s ease";
});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "";

            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});


// ===============================
// ACTIVE NAVBAR LINK
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


// ===============================
// BACK TO TOP BUTTON
// ===============================

const topButton = document.createElement("button");

topButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
topButton.className = "back-to-top";
topButton.setAttribute("aria-label", "Back to top");

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        topButton.classList.add("show");
    } else {
        topButton.classList.remove("show");
    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ===============================
// FOOTER YEAR
// ===============================

const footerText = document.querySelector(".footer p");

if (footerText) {
    footerText.innerHTML =
        `Copyright &copy; ${new Date().getFullYear()} Archana M | All Rights Reserved.`;
}


// ===============================
// CONSOLE MESSAGE
// ===============================

console.log("Archana M Portfolio Loaded Successfully!");

