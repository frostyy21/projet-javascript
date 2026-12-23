function getPanier() {
    return JSON.parse(localStorage.getItem("atlas_panier") || "[]");
}

function savePanier(panier) {
    localStorage.setItem("atlas_panier", JSON.stringify(panier));
    if (typeof afficherHeader === "function") {
        afficherHeader(document.body.dataset.page || "");
    }
}

function compterPanier() {
    return getPanier().reduce((total, item) => total + item.qte, 0);
}

function ajouterAuPanier(id, qte = 1) {
    const st = stocks();
    const dispo = st[id] ?? 0;
    const panier = getPanier();
    const exist = panier.find(item => item.id === id);
    const nouvelleQte = (exist ? exist.qte : 0) + qte;

    if (nouvelleQte > dispo) {
        alert("Stock insuffisant pour cet article.");
        return false;
    }

    if (exist) {
        exist.qte = nouvelleQte;
    } else {
        panier.push({ id, qte });
    }
    savePanier(panier);
    return true;
}

function modifierQtePanier(id, qte) {
    const st = stocks();
    const dispo = st[id] ?? 0;
    const panier = getPanier();
    const item = panier.find(p => p.id === id);
    if (!item) return;

    const val = Math.max(1, Math.min(dispo, parseInt(qte, 10) || 1));
    item.qte = val;
    savePanier(panier);
}

function retirerDuPanier(id) {
    const panier = getPanier().filter(item => item.id !== id);
    savePanier(panier);
}

function viderPanier() {
    savePanier([]);
    localStorage.removeItem("atlas_coupon");
}

function getCouponActif() {
    return localStorage.getItem("atlas_coupon") || "";
}

function appliquerCoupon(code) {
    const c = code.trim().toUpperCase();
    if (COUPONS[c]) {
        localStorage.setItem("atlas_coupon", c);
        return { ok: true, reduction: COUPONS[c], code: c };
    }
    localStorage.removeItem("atlas_coupon");
    return { ok: false, message: "Code promo invalide." };
}

function calculerTotaux() {
    const panier = getPanier();
    const sousTotal = panier.reduce((acc, item) => {
        const p = getProduit(item.id);
        return acc + (p ? p.prix * item.qte : 0);
    }, 0);
    const code = getCouponActif();
    const taux = COUPONS[code] || 0;
    const remise = Math.round(sousTotal * taux);
    return { sousTotal, code, remise, total: sousTotal - remise };
}

function getCommandes() {
    return JSON.parse(localStorage.getItem("atlas_commandes") || "[]");
}

function creerCommande(clientInfo) {
    const panier = getPanier();
    if (panier.length === 0) return null;

    const st = stocks();
    const items = panier.map(item => {
        const p = getProduit(item.id);
        st[item.id] = Math.max(0, (st[item.id] ?? 0) - item.qte);
        return { id: item.id, nom: p.nom, prix: p.prix, qte: item.qte };
    });
    saveStocks(st);

    const totaux = calculerTotaux();
    const user = getCurrentUser();
    const tracking = "AT-" + Math.floor(100000 + Math.random() * 900000);

    const commande = {
        id: "CMD-" + Date.now().toString().slice(-6),
        tracking,
        date: new Date().toLocaleDateString("fr-FR"),
        email: user ? user.email : clientInfo.email.toLowerCase(),
        client: clientInfo,
        items,
        total: totaux.total,
        statutIndex: 1 // 0: Confirmée, 1: En préparation, 2: Expédiée, 3: Livrée
    };

    const commandes = getCommandes();
    commandes.unshift(commande);
    localStorage.setItem("atlas_commandes", JSON.stringify(commandes));
    viderPanier();
    return commande;
}
