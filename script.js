const menuToggle=document.getElementById("menu-toggle");
const navLinks=document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});


navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });
});

const currentYear=document.getElementById("current-year");

currentYear.textContent=new Date().getFullYear();


