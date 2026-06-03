// ===============================
// Typing Animation
// ===============================

const words = [
    "Full Stack Developer",
    "Software Developer",
    "AI / ML Developer",
    "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement =
document.querySelector(".typing-text");

function typeEffect() {

    if (!typingElement) return;

    const currentWord = words[wordIndex];

    if (!isDeleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            isDeleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {
                wordIndex = 0;
            }
        }
    }

    setTimeout(
        typeEffect,
        isDeleting ? 60 : 120
    );
}

typeEffect();


// ===============================
// Navbar Shadow on Scroll
// ===============================

window.addEventListener("scroll", () => {

    const header =
        document.querySelector(".header");

    if (!header) return;

    if (window.scrollY > 50) {

        header.style.background =
            "rgba(7,11,20,0.95)";

        header.style.boxShadow =
            "0 4px 20px rgba(0,0,0,.3)";

    } else {

        header.style.background =
            "rgba(7,11,20,.65)";

        header.style.boxShadow =
            "none";
    }
});


// ===============================
// Active Navigation Link
// ===============================

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.clientHeight;

        if (
            pageYOffset >= sectionTop
            &&
            pageYOffset <
            sectionTop + sectionHeight
        ) {

            current =
                section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href")
            === "#" + current
        ) {

            link.classList.add("active");
        }
    });
});


// ===============================
// Scroll Reveal Animation
// ===============================

const revealElements =
document.querySelectorAll(
    ".about-card, .skill-card, .project-card, .contact-card"
);

function revealOnScroll() {

    revealElements.forEach(element => {

        const windowHeight =
            window.innerHeight;

        const revealTop =
            element.getBoundingClientRect().top;

        const revealPoint = 120;

        if (
            revealTop <
            windowHeight - revealPoint
        ) {

            element.style.opacity = "1";

            element.style.transform =
                "translateY(0)";
        }
    });
}

revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(40px)";

    element.style.transition =
        "all 0.8s ease";
});

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();


// ===============================
// Smooth Button Hover Effect
// ===============================

const buttons =
document.querySelectorAll(
    ".primary-btn, .secondary-btn"
);

buttons.forEach(btn => {

    btn.addEventListener(
        "mouseenter",
        () => {

            btn.style.transform =
                "translateY(-3px)";
        }
    );

    btn.addEventListener(
        "mouseleave",
        () => {

            btn.style.transform =
                "translateY(0)";
        }
    );
});


// ===============================
// Console Signature
// ===============================

console.log(
    "Portfolio Designed for Sravya Chowdary 🚀"
);