// ============================================================
// main.js - petits effets communs à toutes les pages
// (3 fonctions, aucune bibliothèque externe)
// ============================================================

// 1) Écrire l'année en cours dans le pied de page
const annee = document.getElementById("annee");
if (annee) {
  annee.textContent = new Date().getFullYear();
}

// 2) Souligner dans le menu le lien de la page affichée
//    (location.pathname = "/veille.html" -> on garde "veille.html")
const page = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".liens a").forEach(function (lien) {
  if (lien.getAttribute("href") === page) {
    lien.classList.add("actif");
  }
});

// 3) Faire apparaître les blocs en douceur quand ils entrent dans l'écran.
//    Les blocs ont la classe "apparait" ; on leur ajoute "visible" au bon moment.
//    La fonction est réutilisable : veille.js la rappelle après avoir créé les cartes.
function activerApparitions() {
  const elements = document.querySelectorAll(".apparait:not(.visible)");

  // Vieux navigateur : on affiche tout, sans animation
  if (!("IntersectionObserver" in window)) {
    elements.forEach(function (element) {
      element.classList.add("visible");
    });
    return;
  }

  const observateur = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (entree) {
      if (entree.isIntersecting) {
        entree.target.classList.add("visible");
        observateur.unobserve(entree.target); // on n'anime qu'une fois
      }
    });
  }, { threshold: 0.12 });

  elements.forEach(function (element) {
    observateur.observe(element);
  });
}

activerApparitions();
