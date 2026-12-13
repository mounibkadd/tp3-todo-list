// TP3 · Partie B : la liste de tâches
// ==========================================
// ÉTAPE 6 : Accueillir l'utilisateur
// ==========================================
const urlParams = new URLSearchParams(window.location.search);
const username = urlParams.get("username");

// Redirection si l'utilisateur arrive sans nom dans l'URL
if (!username) {
    window.location.href = "login.html";
}

// Sélection des éléments de todo.html
const bienvenue = document.querySelector("#bienvenue");
const lienDeconnexion = document.querySelector("#deconnexion");
const formTache = document.querySelector("#form-tache");
const inputNouvelleTache = document.querySelector("#nouvelle-tache");
const message = document.querySelector("#message");
const chargement = document.querySelector("#chargement");
const liste = document.querySelector("#liste");
const compteur = document.querySelector("#compteur");
const boutonsFiltre = document.querySelectorAll(".filtre");
const btnSupprimer = document.querySelector("#btn-supprimer");

bienvenue.textContent = `Bienvenue, ${username} !`;

let taches = [];
let filtreActuel = "toutes";


// ==========================================
// ÉTAPE 7 : Charger les tâches avec fetch
// ==========================================
async function chargerTaches() {
    try {
        const reponse = await fetch("data/taches.json");
        
        if (!reponse.ok) {
            throw new Error("Fichier introuvable");
        }

        taches = await reponse.json();
        afficherTaches();

    } catch (erreur) {
        message.textContent = "Impossible de charger les tâches.";
        message.classList.add("erreur");
    } finally {
        chargement.hidden = true;
    }
}


// ==========================================
// ÉTAPES 8, 11 & 12 : Afficher, Compter et Filtrer
// ==========================================
function afficherTaches() {
    // Vider la liste HTML
    liste.innerHTML = "";

    // Filtrer les tâches selon le bouton actif (Étape 12)
    const tachesFiltrees = taches.filter(tache => {
        if (filtreActuel === "afaire") return !tache.terminee;
        if (filtreActuel === "terminees") return tache.terminee;
        return true; // "toutes"
    });

    // Créer les <li> pour chaque tâche (Étape 8)
    tachesFiltrees.forEach(tache => {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = tache.terminee;
        checkbox.dataset.index = taches.indexOf(tache);

        const span = document.createElement("span");
        span.textContent = tache.texte;

        if (tache.terminee) {
            li.classList.add("terminee");
        }

        li.appendChild(checkbox);
        li.appendChild(span);
        liste.appendChild(li);
    });

    // Compter les tâches terminées avec reduce (Étape 11)
    const nbTerminees = taches.reduce((total, t) => t.terminee ? total + 1 : total, 0);
    compteur.textContent = `${nbTerminees} tâche(s) terminée(s) sur ${taches.length}`;
}


// ==========================================
// ÉTAPE 9 : Ajouter une tâche
// ==========================================
formTache.addEventListener("submit", (e) => {
    e.preventDefault();
    const texte = inputNouvelleTache.value.trim();

    if (texte === "") return;

    // Vérifier si la tâche existe déjà (en majuscules)
    const existeDeja = taches.find(t => t.texte.toUpperCase() === texte.toUpperCase());

    if (existeDeja) {
        message.textContent = "Cette tâche existe déjà.";
        message.classList.add("erreur");
        return;
    }

    // Ajouter la tâche et réafficher
    taches.push({ texte: texte, terminee: false });
    inputNouvelleTache.value = "";
    afficherTaches();

    // Message vert pendant 2 secondes
    message.classList.remove("erreur");
    message.textContent = "Tâche ajoutée ✔";
    setTimeout(() => {
        message.textContent = "";
    }, 2000);
});


// ==========================================
// ÉTAPE 10 : Cocher une tâche (Délégation)
// ==========================================
liste.addEventListener("change", (e) => {
    if (e.target.type === "checkbox") {
        const index = e.target.dataset.index;
        taches[index].terminee = e.target.checked;
        afficherTaches();
    }
});


// ==========================================
// ÉTAPE 12 : Filtrer les tâches
// ==========================================
boutonsFiltre.forEach(bouton => {
    bouton.addEventListener("click", () => {
        boutonsFiltre.forEach(b => b.classList.remove("actif"));
        bouton.classList.add("actif");

        filtreActuel = bouton.dataset.filtre;
        afficherTaches();
    });
});


// ==========================================
// BONUS : Déconnexion et Suppression
// ==========================================
// 1. Déconnexion avec message et délai de 1s
lienDeconnexion.addEventListener("click", (e) => {
    e.preventDefault(); // Empêche le lien <a> de quitter immédiatement
    bienvenue.textContent = `À bientôt, ${username} !`;
    setTimeout(() => {
        window.location.href = "login.html";
    }, 1000);
});

// 2. Supprimer les tâches terminées (si le bouton est ajouté dans le HTML)
if (btnSupprimer) {
    btnSupprimer.addEventListener("click", () => {
        taches = taches.filter(t => !t.terminee);
        afficherTaches();
    });
}


// Lancement au démarrage de la page
chargerTaches();
