// Elementlar ekranda ko'ringanda paydo bo'lish effekti
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.glass-card, h1, p').forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
    observer.observe(el);
});

// CSS-ga buni ham qo'shib qo'ying: 
// .show { opacity: 1 !important; transform: translateY(0) !important; }