// Smooth scrolling for navigation links 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Simple console log to verify JS is working
console.log("Portfolio loaded for Mallikarjunaswamy R");