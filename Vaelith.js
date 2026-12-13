function accueil(click) {
    if (click === "accueil") {
        window.location.href = "Alestia.html";
    }
}

function actualiser(click) {
    if (click === "actualiser")
        window.location.reload()
}

function onglets(click) {
    const divin = document.querySelector("#divin")
    if (click === "Sylkio Diopantas")
        divin.innerHTML = `<img src="Sylkio Diopantas.png" width="50%"><video id="divin_video" controls poster="Vaelith & Sylkio Diopantas.png">
    <source src="Sylkio Diopantas.mp4" type="video/mp4">
        </video>
        <br><br>
        Sylkio Diopantas est un demi-dieu : un être humain, mortel,Il est le fruit d'une volonté divine auquel Vaelith a accordé des pouvoirs dépassant ceux des hommes ordinaires. Malgré sa condition, il choisit de lui voue une loyauté absolue et est prêt à lui obéir, même au prix de sa propre vie.
<br><br>
Mais derrière cette scène se joue quelque chose de bien plus ancien. Vaelith s'adresse aux Astreyl et remet en question leur choix d'avoir accordé leurs pouvoirs à Vault. Elle leur rappelle qu'elle était présente à leur naissance et qu'elle a elle-même reconstruit le Cœur Enseveli.
<br><br>
Pour elle, la véritable nature d'un demi-dieu ne se résume pas aux pouvoirs qui lui sont accordés. Et elle entend bien leur montrer pourquoi.
<img id="tableau" src="Tableau comparatif déesse et demi-dieu.png" alt="Tableau comparatif entre Vaelith, déesse, et Sylkio Diopantas, demi-dieu"></img>
`;

}