document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const togglePassword = document.querySelector('#togglePassword');
    const passwordInput = document.querySelector('#password');
    const overlay = document.getElementById('transition-overlay');
    const message = document.getElementById('message');

    // 1. Gestion de la liste des utilisateurs
    const authorizedUsers = [
        { name: "Valentin.Latin", pass: "18/04/1999" },
        { name: "Kaelan.Valenor", pass: "27/05/1997" },
        { name: "Alaric.Valenor", pass: "Lumière, Honneur, Destin" },
        { name: "Vinicius.Nocteirs", pass: "06/12/1996" },
        { name: "Arkhaval.Dorn", pass: "19/02/1985" },
        { name: "Elyndra.Valenor", pass: "Aelyra&Kaelan" },
        { name: "Aelyra.Valenor", pass: "04/05/1994" },
    ];

    // 2. Bascule de visibilité du mot de passe
    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function () {
            const isPassword = passwordInput.getAttribute('type') === 'password';

            // Change le type de l'input
            passwordInput.setAttribute('type', isPassword ? 'text' : 'password');

            // Change l'icône (Œil ouvert ou Œil barré)
            this.textContent = isPassword ? 'Ø' : '👁️';

            // Garde le focus sur le champ pour continuer la saisie
            passwordInput.focus();
        });
    }

    // 3. Gestion de la soumission du formulaire
    if (loginForm) {
        loginForm.addEventListener('submit', function (event) {
            event.preventDefault();

            const usernameValue = document.getElementById('username').value;
            const passwordValue = passwordInput.value;

            // Recherche d'une correspondance dans la liste
            const userFound = authorizedUsers.find(user =>
                user.name === usernameValue && user.pass === passwordValue
            );

            if (userFound) {
                // Succès : Curseur en mode chargement
                document.body.style.cursor = 'wait';

                // Active l'animation de rotation/zoom
                overlay.classList.add('active');

                // Efface les champs immédiatement pour la sécurité
                this.reset();

                // Redirection vers la page d'accueil après l'animation (800ms)
                setTimeout(() => {
                    window.location.href = "Alestia.html";
                }, 800);
            } else {
                // Échec : Message d'erreur
                message.textContent = "IDENTIFIANTS INVALIDES !";
                message.style.color = "#ff0000"; // Rouge royal

                // Efface les champs pour permettre une nouvelle tentative
                this.reset();

                // Remet l'input en mode masqué par défaut
                passwordInput.setAttribute('type', 'password');
                togglePassword.textContent = '👁️';
            }
        });
    }
});

function fermerProjet(fermer) {
    if (fermer === 'projet') {
        window.close();
    }
}