
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", function () {

    const isOpen = nav.classList.toggle("open");

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// CLOSE MENU AFTER CLICKING A LINK

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        nav.classList.remove("open");
        menuToggle.textContent = "☰";

    });

});


// TICKET BOOKING

const ticketForm = document.getElementById("ticketForm");

const formMessage = document.getElementById("formMessage");

ticketForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const match = document.getElementById("matchSelect").value;

    const count = document.getElementById("ticketCount").value;

    const email = document.getElementById("email").value;

    if (match === "" || email.trim() === "") {

        formMessage.textContent = "Please fill all the details.";

        return;

    }

    formMessage.textContent =
        "Successfully submitted! " +
        count + " ticket(s) requested for " +
        match + ". Email: " + email;

    ticketForm.reset();

});


// ACTIVE NAVIGATION ON SCROLL

const sections = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", function () {

    let currentSection = "home";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 130) {

            currentSection = section.getAttribute("id");

        }

    });

    navLinks.forEach(function (link) {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + currentSection
        );

    });

});
