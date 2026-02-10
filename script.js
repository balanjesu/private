// Language Switcher
let currentLang = 'fr';

function switchLanguage(lang) {
    currentLang = lang;
    
    // Hide all language elements
    document.querySelectorAll('.lang-fr, .lang-en').forEach(el => {
        el.style.display = 'none';
    });
    
    // Show selected language elements
    document.querySelectorAll(`.lang-${lang}`).forEach(el => {
        el.style.display = el.tagName === 'OPTION' ? 'block' : 
                           el.tagName === 'BUTTON' || el.tagName === 'SPAN' ? 'inline-block' : 
                           'block';
    });
    
    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(`${lang}-btn`).classList.add('active');
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
}

// Modal functionality
const modal = document.getElementById('offerModal');
const closeBtn = document.querySelector('.close');

// Show modal on page load after 2 seconds
setTimeout(() => {
    if (modal) {
        modal.style.display = 'block';
    }
}, 2000);

// Close modal when clicking X
if (closeBtn) {
    closeBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        modal.style.display = 'none';
    });
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Scroll to booking section
function scrollToBooking() {
    if (modal) {
        modal.style.display = 'none';
    }
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Form submission - Formspree handles it automatically
// Just add success/error handling if needed
document.querySelector('form').addEventListener('submit', function(e) {
    // Formspree will handle the submission
    // Form will redirect on success
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Initialize with French
switchLanguage('fr');
