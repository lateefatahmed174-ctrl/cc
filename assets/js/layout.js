// assets/js/layout.js
document.addEventListener("DOMContentLoaded", () => {
    const currentPath = window.location.pathname.split("/").pop() || "index.html";

    // Define the active class helper
    const activeClass = (page) => currentPath === page ? "text-amber-500 font-semibold" : "hover:text-amber-500 transition-colors";

    // 1. INJECT INLINE HEADER NAVIGATION
    const headerHTML = `
    <header class="bg-slate-900 text-white sticky top-0 z-50 shadow-md">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
            <a href="index.html" class="flex items-center space-x-2">
                <i class="fa-solid fa-layer-group text-amber-500 text-2xl"></i>
                <span class="text-xl font-bold tracking-tight">APEX<span class="text-amber-500">GLOBAL</span></span>
            </a>
            
            <nav class="hidden xl:flex space-x-6 text-sm font-medium items-center">
                <a href="index.html" class="${activeClass('index.html')}">Home</a>
                <a href="about.html" class="${activeClass('about.html')}">About Us</a>
                <a href="services.html" class="${activeClass('services.html')}">Services</a>
                <a href="portfolio.html" class="${activeClass('portfolio.html')}">Portfolio</a>
                <a href="team.html" class="${activeClass('team.html')}">Team</a>
                <a href="blog.html" class="${activeClass('blog.html')}">Blog</a>
                <a href="careers.html" class="${activeClass('careers.html')}">Careers</a>
                <a href="faqs.html" class="${activeClass('faqs.html')}">FAQs</a>
                <a href="testimonials.html" class="${activeClass('testimonials.html')}">Testimonials</a>
                <a href="contact.html" class="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded transition-all">Contact Us</a>
            </nav>

            <button id="mobile-menu-btn" class="xl:hidden text-2xl focus:outline-none" aria-label="Toggle Menu">
                <i class="fa-solid fa-bars"></i>
            </button>
        </div>

        <div id="mobile-menu" class="hidden xl:hidden bg-slate-950 border-t border-slate-800 px-4 pt-2 pb-6 space-y-3">
            <a href="index.html" class="block py-2 ${activeClass('index.html')}">Home</a>
            <a href="about.html" class="block py-2 ${activeClass('about.html')}">About Us</a>
            <a href="services.html" class="block py-2 ${activeClass('services.html')}">Services</a>
            <a href="portfolio.html" class="block py-2 ${activeClass('portfolio.html')}">Portfolio</a>
            <a href="team.html" class="block py-2 ${activeClass('team.html')}">Team</a>
            <a href="blog.html" class="block py-2 ${activeClass('blog.html')}">News & Blog</a>
            <a href="careers.html" class="block py-2 ${activeClass('careers.html')}">Careers</a>
            <a href="faqs.html" class="block py-2 ${activeClass('faqs.html')}">FAQs</a>
            <a href="testimonials.html" class="block py-2 ${activeClass('testimonials.html')}">Testimonials</a>
            <a href="contact.html" class="block text-center bg-amber-600 text-white py-2 rounded">Contact Us</a>
        </div>
    </header>
    `;

    // 2. INJECT INLINE FOOTER
    const footerHTML = `
    <footer class="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800 mt-auto">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
                <span class="text-white text-xl font-bold">APEX<span class="text-amber-500">GLOBAL</span></span>
                <p class="mt-4 text-sm leading-relaxed text-slate-400">
                    Engineered precision and forward-thinking consulting solutions built for sustainable, high-impact growth.
                </p>
            </div>
            <div>
                <h4 class="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Quick Links</h4>
                <ul class="space-y-2 text-sm">
                    <li><a href="services.html" class="hover:text-white transition-colors">Our Services</a></li>
                    <li><a href="portfolio.html" class="hover:text-white transition-colors">Featured Projects</a></li>
                    <li><a href="careers.html" class="hover:text-white transition-colors">Join Our Team</a></li>
                    <li><a href="faqs.html" class="hover:text-white transition-colors">Help & FAQ</a></li>
                </ul>
            </div>
            <div>
                <h4 class="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Legal & Compliance</h4>
                <ul class="space-y-2 text-sm">
                    <li><a href="privacy.html" class="hover:text-white transition-colors">Privacy Policy</a></li>
                    <li><a href="terms.html" class="hover:text-white transition-colors">Terms & Conditions</a></li>
                </ul>
            </div>
            <div>
                <h4 class="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Contact Office</h4>
                <p class="text-sm text-slate-400">17 Adeola Hopewell Street,<br>Victoria Island,<br>Lagos,<br>Nigeria</p>
                <p class="text-sm mt-2 text-amber-500 font-medium">info@apexglobal.corp</p>
            </div>
        </div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-slate-800 text-center text-xs flex flex-col sm:flex-row justify-between items-center text-slate-500">
            <p>&copy; 2026 Apex Global Ltd. All rights reserved.</p>
            <div class="flex space-x-4 text-base mt-4 sm:mt-0">
                <a href="#" class="hover:text-white"><i class="fa-brands fa-linkedin"></i></a>
                <a href="#" class="hover:text-white"><i class="fa-brands fa-twitter"></i></a>
                <a href="#" class="hover:text-white"><i class="fa-brands fa-github"></i></a>
            </div>
        </div>
    </footer>
    `;

    // Prepend header to body, append footer to body
    document.body.insertAdjacentHTML("afterbegin", headerHTML);
    document.body.insertAdjacentHTML("beforeend", footerHTML);

    // Dynamic Mobile Navigation toggle logic
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener("click", () => {
            mobileMenu.classList.toggle("hidden");
            const icon = mobileMenuBtn.querySelector("i");
            icon.className = mobileMenu.classList.contains("hidden") ? "fa-solid fa-bars" : "fa-solid fa-xmark";
        });
    }
});