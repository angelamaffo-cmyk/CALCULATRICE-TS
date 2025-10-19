let screen = document.getElementById("screen") as HTMLInputElement;
let scientificPart = document.getElementById("scientificPart") as HTMLElement;
let isScientificVisible = false;

// ✅ Fonction d'affichage à l'écran
function afficher(valeur: string): void {
  screen.value += valeur;
}

// ✅ Fonction pour effacer tout
function effacer(): void {
  screen.value = "";
}

// ✅ Fonction pour supprimer le dernier caractère
function supprimer(): void {
  screen.value = screen.value.slice(0, -1);
}

// ✅ Fonction pour évaluer une expression mathématique simple
function calculer(): void {
  try {
    screen.value = eval(screen.value);
  } catch {
    screen.value = "Erreur";
  }
}

// ✅ Fonction pour basculer la partie scientifique
function toggleScientific(): void {
  isScientificVisible = !isScientificVisible;
  scientificPart.classList.toggle("show");
}

// ✅ Fonctions scientifiques
function sin(): void {
  screen.value = Math.sin(Number(screen.value)).toString();
}

function cos(): void {
  screen.value = Math.cos(Number(screen.value)).toString();
}

function tan(): void {
  screen.value = Math.tan(Number(screen.value)).toString();
}

function log(): void {
  screen.value = Math.log10(Number(screen.value)).toString();
}

function exp(): void {
  screen.value = Math.exp(Number(screen.value)).toString();
}

function racine(): void {
  screen.value = Math.sqrt(Number(screen.value)).toString();
}

// ✅ Gestion des clics sur les boutons
function initialiser(): void {
  document.querySelectorAll(".buttons button").forEach((btn) => {
    let texte = btn.textContent!;
    if (texte === "=") btn.addEventListener("click", calculer);
    else if (texte === "AC") btn.addEventListener("click", effacer);
    else if (texte === "DEL") btn.addEventListener("click", supprimer);
    else btn.addEventListener("click", () => afficher(texte));
  });

  // Bouton scientific
  (document.getElementById("btnScientific") as HTMLElement).addEventListener("click", toggleScientific);

  // Boutons scientifiques
  document.querySelectorAll(".scientific button").forEach((btn) => {
    let t = btn.textContent!;
    if (t === "sin") btn.addEventListener("click", sin);
    else if (t === "cos") btn.addEventListener("click", cos);
    else if (t === "tan") btn.addEventListener("click", tan);
    else if (t === "log") btn.addEventListener("click", log);
    else if (t === "exp") btn.addEventListener("click", exp);
    else if (t === "√") btn.addEventListener("click", racine);
  });
}

initialiser();