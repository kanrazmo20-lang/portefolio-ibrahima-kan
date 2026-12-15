// ============================================================
// veille.js - affiche les actualités de actualites.js
// (le tableau ACTUALITES doit être chargé AVANT ce fichier)
// ============================================================

// Nom affiché pour chaque catégorie
const CATEGORIES = {
  cloud: "Cloud",
  cyber: "Cybersécurité",
  ia: "Intelligence artificielle",
  infra: "Infrastructures",
  entreprise: "Mon entreprise"
};

// Transforme "2026-11-14" en "14 novembre 2026"
function formaterDate(texte) {
  const date = new Date(texte + "T12:00:00");
  return date.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

// Construit le HTML d'une actualité.
// compact = true  -> version courte (page d'accueil)
// compact = false -> version complète avec l'analyse (page veille)
// Les textes viennent de MON fichier actualites.js, donc je peux les insérer tels quels.
function creerCarte(actu, compact) {
  let html = '<article class="carte actu apparait" id="' + actu.id + '">';
  html += '<div class="actu-tete">';
  html += '<span class="etiquette etiq-' + actu.categorie + '">' + CATEGORIES[actu.categorie] + "</span>";
  html += '<span class="date">' + formaterDate(actu.date) + "</span>";
  html += "</div>";
  html += "<h3>" + actu.titre + "</h3>";

  if (compact) {
    html += '<p class="source">Source : ' + actu.source + "</p>";
    html += '<a href="veille.html#' + actu.id + '">Lire l\'analyse</a>';
  } else {
    html += "<p>" + actu.resume + "</p>";
    html += '<p class="source">Source : <a href="' + actu.lien + '" target="_blank" rel="noopener">' + actu.source + "</a></p>";
    html += "<details><summary>Pourquoi c'est important, mon analyse, les conséquences</summary>";
    html += "<h4>Pourquoi ce sujet est important</h4><p>" + actu.important + "</p>";
    html += "<h4>Mon analyse</h4><p>" + actu.analyse + "</p>";
    html += "<h4>Conséquences possibles pour les entreprises et les professionnels</h4><p>" + actu.consequences + "</p>";
    html += "</details>";
  }

  html += "</article>";
  return html;
}

// Affiche les actualités dans l'élément HTML dont l'id est donné.
//   categorie : "toutes" ou une clé de CATEGORIES
//   limite    : nombre maximum de cartes (0 = pas de limite)
function afficherActualites(idConteneur, categorie, limite, compact) {
  const conteneur = document.getElementById(idConteneur);
  if (!conteneur) {
    return;
  }

  // On travaille sur une copie triée : les plus récentes d'abord
  let liste = ACTUALITES.slice();
  liste.sort(function (a, b) {
    return b.date.localeCompare(a.date);
  });

  if (categorie !== "toutes") {
    liste = liste.filter(function (actu) {
      return actu.categorie === categorie;
    });
  }
  if (limite > 0) {
    liste = liste.slice(0, limite);
  }

  let html = "";
  liste.forEach(function (actu) {
    html += creerCarte(actu, compact);
  });
  conteneur.innerHTML = html || "<p>Aucune actualité dans cette catégorie pour le moment.</p>";

  activerApparitions(); // défini dans main.js
}

// Crée les boutons de filtre (page veille) et réagit au clic
function creerFiltres(idFiltres, idConteneur) {
  const zone = document.getElementById(idFiltres);
  if (!zone) {
    return;
  }

  const choix = [["toutes", "Toutes"]];
  Object.keys(CATEGORIES).forEach(function (cle) {
    choix.push([cle, CATEGORIES[cle]]);
  });

  choix.forEach(function (paire) {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.textContent = paire[1];
    if (paire[0] === "toutes") {
      bouton.classList.add("actif");
    }
    bouton.addEventListener("click", function () {
      zone.querySelectorAll("button").forEach(function (b) {
        b.classList.remove("actif");
      });
      bouton.classList.add("actif");
      afficherActualites(idConteneur, paire[0], 0, false);
    });
    zone.appendChild(bouton);
  });
}
