
// Welcome Message
console.log("Welcome to Tanisha's Portfolio!");

// Contact Form
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Thank you! Your message form is ready.");

        contactForm.reset();
    });
}
