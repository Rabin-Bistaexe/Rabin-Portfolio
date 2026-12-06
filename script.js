/* Mobile navigation */
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});


/* Closed navigation after clicking a link */
navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });

});


/* Automatically update footer year */
const currentYear = document.getElementById("current-year");

currentYear.textContent = new Date().getFullYear();
