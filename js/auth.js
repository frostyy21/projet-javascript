function getUsers() {
    return JSON.parse(localStorage.getItem("atlas_users") || "[]");
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem("atlas_session") || "null");
}

function registerUser(nom, email, password) {
    const users = getUsers();
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        return { ok: false, message: "Cet email est déjà utilisé." };
    }
    const user = { nom, email: email.toLowerCase(), password };
    users.push(user);
    localStorage.setItem("atlas_users", JSON.stringify(users));
    localStorage.setItem("atlas_session", JSON.stringify({ nom, email: user.email }));
    return { ok: true };
}

function loginUser(email, password) {
    const users = getUsers();
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found) {
        return { ok: false, message: "Email ou mot de passe incorrect." };
    }
    localStorage.setItem("atlas_session", JSON.stringify({ nom: found.nom, email: found.email }));
    return { ok: true };
}

function logoutUser() {
    localStorage.removeItem("atlas_session");
    window.location.href = "index.html";
}

function afficherHeader(pageActive = "") {
    const header = document.getElementById("entete");
    if (!header) return;
    const user = getCurrentUser();
    const nbArticles = typeof compterPanier === "function" ? compterPanier() : 0;

    header.innerHTML = `
        <div class="wrap nav">
            <a href="index.html" class="logo">Atlas <span>Horlogerie</span></a>
            <nav class="nav-links">
                <a href="index.html" class="${pageActive === "accueil" ? "active" : ""}">Accueil</a>
                <a href="catalogue.html" class="${pageActive === "catalogue" ? "active" : ""}">Catalogue</a>
                <a href="commandes.html" class="${pageActive === "commandes" ? "active" : ""}">Suivi colis</a>
                <a href="panier.html" class="${pageActive === "panier" ? "active" : ""}">Panier <span class="badge">${nbArticles}</span></a>
                ${user
                    ? `<a href="#" onclick="logoutUser(); return false;">Déconnexion (${user.nom})</a>`
                    : `<a href="login.html" class="${pageActive === "login" ? "active" : ""}">Connexion</a>`
                }
            </nav>
        </div>
    `;
}
