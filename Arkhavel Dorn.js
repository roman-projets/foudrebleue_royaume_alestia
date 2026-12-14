function accueil(click) {
    if (click === "accueil") {
        window.location.href = "Alestia.html";
    }
}

function armée(grade) {
    const corps = document.querySelector("main")
    if (grade === "détails_armée") {
        corps.innerHTML = `<h2>Grades de l'Armée Royale d'Alestia</h2><img src="Armée royale d'Alestia.jpeg" alt="Armée Royale d'Alestia" style="max-width: 100%; height: auto;"><ol><li>Chef Militaire : Alaric IV Valenor d'Alestia</li><li>Généraux : 4</li> <li>Colonels : 8</li> <li>Sergents : 16</li> <li>Capitaines: 32</li> <li>Commandants : 64</li> <li>Caporals : 128</li> <li>Adjudants : 256</li> <li>Aspirants : 512</li> <li>Officers : ≈ 250 000</li></ol>`
    }
}

function reload(reload) {
    if (reload === "Actualiser") {
        window.location.reload()
    }
}

function vaeldyn(diciple) {
    if (diciple === "apprenti") {
        window.location.href = "Vaeldyn.html";
    }
}
