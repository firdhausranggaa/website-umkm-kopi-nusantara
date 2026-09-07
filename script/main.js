document.addEventListener('DOMContentLoaded', () => {
    if (typeof AOS !== 'undefined') {
        AOS.init({ duration: 800, once: true, offset: 100 });
    }

    const darkModeBtn = document.getElementById('darkModeToggle');
    const body = document.body;

    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-mode');
        if (darkModeBtn) darkModeBtn.innerHTML = '☀️ Light Mode';
    }

    if (darkModeBtn) {
        darkModeBtn.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
                darkModeBtn.innerHTML = '☀️ Light Mode';
            } else {
                localStorage.setItem('theme', 'light');
                darkModeBtn.innerHTML = '🌙 Dark Mode';
            }
        });
    }

    document.querySelectorAll('a').forEach(link => {
        if (link.hostname === window.location.hostname && link.target !== '_blank' && !link.hasAttribute('data-bs-toggle') && link.getAttribute('href') !== '#') {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                const href = this.getAttribute('href');
                document.body.classList.add('fade-out');
                setTimeout(() => window.location.href = href, 400);
            });
        }
    });
});