
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
    menuBtn.classList.toggle("open");
});


document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        target.scrollIntoView({ behavior: "smooth" });
    });
});


const backgrounds = [
    "img/cebu.jpg",
    "img/bohol.jpg"
];

let bgIndex = 0;

function switchBackground() {
    const home = document.querySelector(".home");
    bgIndex = (bgIndex + 1) % backgrounds.length;
    home.style.backgroundImage = `url(${backgrounds[bgIndex]})`;
}


setInterval(switchBackground, 7000);


function revealSections() {
    const reveals = document.querySelectorAll(".reveal");

    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const revealTop = reveals[i].getBoundingClientRect().top;
        const revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            reveals[i].classList.add("active");
        }
    }
}

window.addEventListener("scroll", revealSections);


function showMessage() {
    alert("Thank you for visiting my portfolio!");
}

document.querySelector("#contact-btn")?.addEventListener("click", showMessage);
