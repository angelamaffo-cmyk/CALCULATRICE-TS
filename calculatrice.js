var screen = document.getElementById("screen");
var scientificPart = document.getElementById("scientificPart");
var isScientificVisible = false;
// ✅ Fonction d'affichage à l'écran
function afficher(valeur) {
    screen.value += valeur;
}
// ✅ Fonction pour effacer tout
function effacer() {
    screen.value = "";
}
// ✅ Fonction pour supprimer le dernier caractère
function supprimer() {
    screen.value = screen.value.slice(0, -1);
}
// ✅ Fonction pour évaluer une expression mathématique simple
function calculer() {
    try {
        screen.value = eval(screen.value);
    }
    catch (_a) {
        screen.value = "Erreur";
    }
}
// ✅ Fonction pour basculer la partie scientifique
function toggleScientific() {
    isScientificVisible = !isScientificVisible;
    scientificPart.classList.toggle("show");
}
// ✅ Fonctions scientifiques
function sin() {
    screen.value = Math.sin(Number(screen.value)).toString();
}
function cos() {
    screen.value = Math.cos(Number(screen.value)).toString();
}
function tan() {
    screen.value = Math.tan(Number(screen.value)).toString();
}
function log() {
    screen.value = Math.log10(Number(screen.value)).toString();
}
function exp() {
    screen.value = Math.exp(Number(screen.value)).toString();
}
function racine() {
    screen.value = Math.sqrt(Number(screen.value)).toString();
}
// ✅ Gestion des clics sur les boutons
function initialiser() {
    document.querySelectorAll(".buttons button").forEach(function (btn) {
        var texte = btn.textContent;
        if (texte === "=")
            btn.addEventListener("click", calculer);
        else if (texte === "AC")
            btn.addEventListener("click", effacer);
        else if (texte === "DEL")
            btn.addEventListener("click", supprimer);
        else
            btn.addEventListener("click", function () { return afficher(texte); });
    });
    // Bouton scientific
    document.getElementById("btnScientific").addEventListener("click", toggleScientific);
    // Boutons scientifiques
    document.querySelectorAll(".scientific button").forEach(function (btn) {
        var t = btn.textContent;
        if (t === "sin")
            btn.addEventListener("click", sin);
        else if (t === "cos")
            btn.addEventListener("click", cos);
        else if (t === "tan")
            btn.addEventListener("click", tan);
        else if (t === "log")
            btn.addEventListener("click", log);
        else if (t === "exp")
            btn.addEventListener("click", exp);
        else if (t === "√")
            btn.addEventListener("click", racine);
    });
}
initialiser();
