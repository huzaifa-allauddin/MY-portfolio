
// =================================
// 1. MOBILE NAVIGATION
// =================================

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

const allNavLinks = document.querySelectorAll(".nav-link");


menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuBtn.textContent = isOpen ? "✕" : "☰";

    menuBtn.setAttribute("aria-expanded", isOpen);

});


// Close menu after clicking navigation link

allNavLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

        menuBtn.textContent = "☰";

        menuBtn.setAttribute("aria-expanded", "false");

    });

});


// Close menu when clicking outside

document.addEventListener("click", function (event) {

    if (
        !navLinks.contains(event.target) &&
        !menuBtn.contains(event.target)
    ) {

        navLinks.classList.remove("show");

        menuBtn.textContent = "☰";

        menuBtn.setAttribute("aria-expanded", "false");

    }

});


// =================================
// 2. ACTIVE NAVIGATION LINK
// =================================

const sections = document.querySelectorAll("section[id]");


function updateActiveLink() {

    let currentSection = "home";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.id;

        }

    });


    allNavLinks.forEach(function (link) {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

}


window.addEventListener("scroll", updateActiveLink);


// =================================
// 3. SCROLL REVEAL ANIMATION
// =================================

const revealElements = document.querySelectorAll(".reveal");


if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.1
        }

    );


    revealElements.forEach(function (element) {

        observer.observe(element);

    });

} else {

    // Fallback for older browsers

    revealElements.forEach(function (element) {

        element.classList.add("visible");

    });

}


// =================================
// 4. BACK TO TOP BUTTON
// =================================

const backToTop = document.getElementById("backToTop");


window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


backToTop.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// =================================
// 5. AUTOMATIC COPYRIGHT YEAR
// =================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// =================================
// 6. PROFILE IMAGE CHECK
// =================================

const profileImage = document.querySelector(".profile-photo");


profileImage.addEventListener("error", function () {

    console.error(
        "Profile image not found. Check that profile.webp is in the project folder."
    );

});

profileImage.addEventListener("load", function () {

    console.log("Profile image loaded successfully!");

});


// =================================
// 7. INITIAL NAVIGATION UPDATE
// =================================

updateActiveLink();
