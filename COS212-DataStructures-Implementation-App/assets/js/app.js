// COS212 Study App – Shared Functions
document.addEventListener('DOMContentLoaded', function() {
    const current = window.location.pathname.split('/').pop();
    document.querySelectorAll('nav a').forEach(a => {
        const href = a.getAttribute('href');
        if (href === current || href === '../' + current) {
            a.style.color = '#fff';
            a.style.fontWeight = '700';
        }
    });
});
