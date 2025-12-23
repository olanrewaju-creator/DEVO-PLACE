const text = [
    "A Creative Web Developer",
    "A Front-End Specialist",
    "A UI/UX Enthusiast"
];

let index = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;
const typingElement = document.querySelector(".typing");

function typeEffect(){
    if(index >= text.length) index = 0;
    currentText = text[index];

    if(!isDeleting){
        typingElement.textContent = currentText.substring(0, charIndex++);
        if(charIndex > currentText.length){
            isDeleting = true;
            setTimeout(typeEffect,1000);
            return;
        }
    }else{
        typingElement.textContent = currentText.substring(0, charIndex--);
        if(charIndex === 0){
            isDeleting = false;
            index++;
        }
    }
    setTimeout(typeEffect,100);
}

typeEffect();

const reveals = document.querySelectorAll("section");

window.addEventListener("scroll",()=>{
    reveals.forEach(section=>{
        const top = section.getBoundingClientRect().top;
        if(top < window.innerHeight - 100){
            section.style.opacity = 1;
            section.style.transform = "translateY(0)";
        }
    });
});


// Mobile menu toggle
const toggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

toggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

// Scroll glow effect
window.addEventListener("scroll", () => {
    const nav = document.querySelector(".navbar");
    nav.classList.toggle("scrolled", window.scrollY > 30);
});

// Active link highlight
const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {
    link.addEventListener("click", () => {
        links.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
        navLinks.classList.remove("open");
    });
});
