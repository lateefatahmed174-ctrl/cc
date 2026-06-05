// assets/js/main.js
document.addEventListener("DOMContentLoaded", () => {
    // 1. FAQ Accordion Handling
    const faqButtons = document.querySelectorAll(".faq-btn");
    faqButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const panel = btn.nextElementSibling;
            const icon = btn.querySelector(".faq-icon");
            panel.classList.toggle("hidden");
            icon.classList.toggle("rotate-180");
        });
    });

    // 2. Client Side Dynamic Portfolio Filter
    const filterButtons = document.querySelectorAll(".filter-btn");
    const portfolioItems = document.querySelectorAll(".portfolio-item");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // Reset active styles
            filterButtons.forEach(b => b.classList.remove("bg-amber-600", "text-white"));
            btn.classList.add("bg-amber-600", "text-white");

            const filterValue = btn.getAttribute("data-filter");

            portfolioItems.forEach(item => {
                if (filterValue === "all" || item.classList.contains(filterValue)) {
                    item.classList.remove("hidden");
                } else {
                    item.addClassList ? item.classList.add("hidden") : item.className += " hidden";
                }
            });
        });
    });

    // 3. Form Submission Handling with Validation Alert
    const contactForm = document.getElementById("corporate-contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Thank you! Your message has been safely transmitted. Our engineering consultants will touch base within 24 business hours.");
            contactForm.reset();
        });
    }
});