// 1. NAVBAR EFFECT
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.style.background = "#050816";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.5)";
    } else {
        header.style.background = "rgba(0,0,0,0.25)";
        header.style.boxShadow = "none";
    }
});

// 2. TYPING EFFECT
const texts = [
    "Muhamad Aditiya Dinezad",
    "Pecinta olahraga",
    "Sport students",
    "Kelas X tkj 2"
];

let index = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById("typing");

if (typingElement) {
    function typeEffect() {
        const currentText = texts[index];
        
        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = 100;

        if (isDeleting) {
            typeSpeed /= 2;
        }

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 1500;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            index++;
            if (index >= texts.length) {
                index = 0;
            }
            typeSpeed = 500;
        }

        setTimeout(typeEffect, typeSpeed);
    }

    document.addEventListener("DOMContentLoaded", typeEffect);
}

// 3. SCROLL REVEAL
const reveals = document.querySelectorAll(
    ".hero-text, .hero-image, .about-image, .about-text, .service-card, .skill, .contact-box"
);

function revealOnScroll() {
    const windowHeight = window.innerHeight;
    const elementVisible = 100;

    reveals.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - elementVisible) {
            element.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// 4. PARALLAX EFFECT
window.addEventListener("scroll", () => {
    const scrollValue = window.scrollY;
    const heroImage = document.querySelector(".hero-image");
    
    if (heroImage) {
        // Catatan: Ini mungkin menimpa animasi 'float' CSS saat discroll
        heroImage.style.transform = `translateY(${scrollValue * 0.15}px)`;
    }
});