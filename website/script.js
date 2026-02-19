// Countdown Timer
function updateCountdown() {
    const targetDate = new Date("February 24, 2026 09:00:00").getTime();
    
    setInterval(() => {
        const now = new Date().getTime();
        const difference = targetDate - now;

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = String(days).padStart(2, '0');
        document.getElementById("hours").innerText = String(hours).padStart(2, '0');
        document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
        document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');

        if (difference < 0) {
            clearInterval();
            document.querySelector(".countdown-container").innerHTML = "<h3>EVENT STARTED</h3>";
        }
    }, 1000);
}

// Scroll Reveal
function revealSections() {
    const observerOptions = {
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(section => {
        observer.observe(section);
    });
}

// Accordion Logic
function handleAccordion() {
    const items = document.querySelectorAll('.accordion-header');
    
    items.forEach(item => {
        item.addEventListener('click', () => {
            const parent = item.parentElement;
            const isActive = parent.classList.contains('active');
            
            // Close all items
            document.querySelectorAll('.accordion-item').forEach(i => {
                i.classList.remove('active');
                i.querySelector('.icon').innerText = '+';
            });

            // Toggle clicked item
            if (!isActive) {
                parent.classList.add('active');
                item.querySelector('.icon').innerText = '-';
            }
        });
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCountdown();
    revealSections();
    handleAccordion();

    // Glitch effect subtle variation
    const glitch = document.querySelector('.glitch-text');
    if(glitch) {
        setInterval(() => {
            glitch.style.textShadow = `${Math.random()*5}px 0 rgba(188, 19, 254, 0.5), -${Math.random()*5}px 0 rgba(255, 215, 0, 0.5)`;
            setTimeout(() => {
                glitch.style.textShadow = 'none';
            }, 50);
        }, 3000);
    }
});
