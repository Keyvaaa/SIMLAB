
// ANIMASI FADE IN DAN SLIDE UP

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(".animate-on-scroll").forEach(element => {
    observer.observe(element);
});
