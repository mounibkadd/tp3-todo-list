// TP3 · Partie A : la page de connexion
// ==========================================
// ÉTAPE 1 : Préparer le script
// ==========================================
const formulaire = document.querySelector("#formulaire");
const inputUsername = document.querySelector("#username");
const inputPassword = document.querySelector("#password");
const erreurPassword = document.querySelector("#erreur-password");
const bouton = document.querySelector("#bouton");
const message = document.querySelector("#message");

const MOT_DE_PASSE = "javascript2026";

// Fonction fléchée : vérifie si le mot de passe fait au moins 8 caractères
const longueurValide = password => password.length >= 8;


// ==========================================
// ÉTAPE 2 : Valider le mot de passe en direct
// ==========================================
inputPassword.addEventListener("input", () => {
    if (!longueurValide(inputPassword.value)) {
        erreurPassword.textContent = "Le mot de passe doit contenir au moins 8 caractères.";
    } else {
        erreurPassword.textContent = "";
    }
});


// ==========================================
// ÉTAPE 3 : Vérifier la saisie avec throw
// ==========================================
function verifierSaisie(username, password) {
    if (username.trim() === "" || password.trim() === "") {
        throw new Error("Veuillez remplir tous les champs.");
    }
    if (!longueurValide(password)) {
        throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
    }
}


// ==========================================
// ÉTAPE 4 (+ Bonus) : Simuler le serveur avec une Promise
// ==========================================
const attendre = ms => new Promise(resolve => setTimeout(resolve, ms));

async function verifierConnexion(username, password) {
    await attendre(1500);
    if (password !== MOT_DE_PASSE) {
        throw new Error("Nom d'utilisateur ou mot de passe incorrect.");
    }
}


// ==========================================
// ÉTAPE 5 : Se connecter avec async / await
// ==========================================
formulaire.addEventListener("submit", async (e) => {
    e.preventDefault(); // Empêche le rechargement de la page
    message.textContent = "";

    const username = inputUsername.value;
    const password = inputPassword.value;

    try {
        // 1. Vérifier les champs
        verifierSaisie(username, password);

        // 2. Désactiver le bouton
        bouton.disabled = true;
        bouton.textContent = "Connexion…";

        // 3. Attendre la réponse du serveur (1,5 s)
        await verifierConnexion(username, password);

        // 4. Rediriger vers todo.html avec le nom dans l'URL
        window.location.href = `todo.html?username=${encodeURIComponent(username.trim())}`;

    } catch (erreur) {
        // Afficher le message d'erreur
        message.textContent = erreur.message;
    } finally {
        // Réactiver le bouton quoi qu'il arrive
        bouton.disabled = false;
        bouton.textContent = "Se connecter";
    }
});
