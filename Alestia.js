const logoutBtn = document.getElementById('logout-btn');
const overlay = document.getElementById('transition-overlay');

logoutBtn.addEventListener('click', function () {
    // 1. Déclenche l'animation de sortie
    overlay.classList.add('active');

    // 2. Redirige vers la page de connexion après l'animation
    setTimeout(() => {
        window.location.href = "Index.html";
    }, 800);
});

