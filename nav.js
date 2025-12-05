// Reusable Navigation Component
function loadNavigation() {
    // Get the current page filename to set active state
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Navigation HTML structure
    const navHTML = `
        <header>
            <a href="index.html" class="logo">John Rey Alabat</a>
            <div class="menu-btn">
                <div class="bar"></div>
                <div class="bar"></div>
                <div class="bar"></div>
            </div>
            <nav>
                <a href="index.html" class="nav-link ${currentPage === 'index.html' ? 'active' : ''}">Home</a>
                <a href="about.html" class="nav-link ${currentPage === 'about.html' ? 'active' : ''}">About Me</a>
                <a href="skills.html" class="nav-link ${currentPage === 'skills.html' ? 'active' : ''}">Skills</a>
                <a href="experience.html" class="nav-link ${currentPage === 'experience.html' ? 'active' : ''}">Experience</a>
                <a href="gallery.html" class="nav-link ${currentPage === 'gallery.html' ? 'active' : ''}">Gallery</a>
                <a href="certifications.html" class="nav-link ${currentPage === 'certifications.html' ? 'active' : ''}">Certifications</a>
                <a href="journal.html" class="nav-link ${currentPage === 'journal.html' ? 'active' : ''}">Journal</a>
            </nav>
        </header>
    `;
    
    // Find the navigation placeholder or insert at the beginning of body
    const navPlaceholder = document.getElementById('nav-placeholder');
    if (navPlaceholder) {
        navPlaceholder.innerHTML = navHTML;
    } else {
        // If no placeholder, insert at the beginning of body
        document.body.insertAdjacentHTML('afterbegin', navHTML);
    }
    
    // Initialize menu button functionality after navigation is loaded
    initMenuButton();
}

// Initialize menu button toggle functionality
function initMenuButton() {
    const menuBtn = document.querySelector(".menu-btn");
    const nav = document.querySelector("nav");
    
    if (menuBtn && nav) {
        // Remove existing event listeners by cloning
        const newMenuBtn = menuBtn.cloneNode(true);
        menuBtn.parentNode.replaceChild(newMenuBtn, menuBtn);
        
        const newNav = nav.cloneNode(true);
        nav.parentNode.replaceChild(newNav, nav);
        
        // Re-query after cloning
        const freshMenuBtn = document.querySelector(".menu-btn");
        const freshNav = document.querySelector("nav");
        
        freshMenuBtn.addEventListener("click", () => {
            freshNav.classList.toggle("active");
            freshMenuBtn.classList.toggle("open");
        });
        
        freshNav.querySelectorAll('a').forEach(link => {
            link.addEventListener("click", function(e) {
                freshNav.classList.remove("active");
                freshMenuBtn.classList.remove("open");
            });
        });
    }
}

// Load navigation when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadNavigation);
} else {
    loadNavigation();
}

