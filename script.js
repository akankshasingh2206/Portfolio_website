// Smooth scroll animation on load
document.addEventListener("DOMContentLoaded", function () {

    // Form message
    const form = document.querySelector("form");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Message sent successfully!");
        });
    }

    // Scroll animation
    const elements = document.querySelectorAll("section, article, aside");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    });

    elements.forEach(el => observer.observe(el));

});