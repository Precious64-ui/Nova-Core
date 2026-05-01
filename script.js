// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Mobile Menu Auto-Close ---
    // Closes the mobile menu when a link is clicked
    const navLinks = document.querySelectorAll('.nav-links a');
    const menuToggle = document.getElementById('menu-toggle');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.checked = false;
        });
    });

    // --- 2. Smooth Scrolling ---
    // Makes the transition to sections feel premium
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // --- 3. Form Validation & Handling ---
    const contactForm = document.getElementById('form');
    const nameInput = document.getElementById('name');
    const nameError = document.getElementById('name_error');

    contactForm.addEventListener('submit', (e) => {
        let isValid = true;

        // Basic Name Validation
        if (nameInput.value.trim().length < 3) {
            nameError.textContent = "Please enter at least 3 characters.";
            nameInput.style.borderColor = "red";
            isValid = false;
        } else {
            nameError.textContent = "";
            nameInput.style.borderColor = "#ddd";
        }

        if (!isValid) {
            e.preventDefault(); // Stop form from submitting
        } else {
            // If valid, show a success message (simulated)
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.textContent;
            
            btn.textContent = "Message Sent! ✓";
            btn.style.background = "#28a745";
            contactForm.reset();

            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = "";
            }, 3000);
        }
    });

    // --- 4. Navbar Scroll Effect ---
    // Adds a shadow to the navbar when the user scrolls down
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = "0 2px 15px rgba(0,0,0,0.1)";
            navbar.style.background = "rgba(0, 0, 0, 0.98)";
        } else {
            navbar.style.boxShadow = "none";
            navbar.style.background = "#000000";
        }
    });
});