const MARQUES = [
    { nom: "Tissot", image: "images/tissot-prx-35.jpg" },
    { nom: "Rolex", image: "images/rolex-submariner.jpg" },
    { nom: "Tudor", image: "images/tudor-bb58.jpg" },
    { nom: "Citizen", image: "images/citizen-tsuyosa.jpg" },
    { nom: "Audemars Piguet", image: "images/ap-royal-oak.jpg" },
    { nom: "Seiko", image: "images/seiko-presage-srpb41.jpg" },
    { nom: "Orient", image: "images/orient-bambino-v2.jpg" },
    { nom: "Casio", image: "images/casio-ga2100.jpg" },
    { nom: "Hamilton", image: "images/hamilton-khaki-mech.jpg" },
    { nom: "Swatch", image: "images/swatch-twice-again.jpg" },
    { nom: "Lip", image: "images/lip-himalaya-35.jpg" },
    { nom: "Mondaine", image: "images/mondaine-classic.jpg" },
    { nom: "Atlantic", image: "images/atlantic-worldmaster.jpg" }
];

const HERO_SLIDES = [
    {
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1600&q=85",
        texte: "L'élégance mécanique et contemporaine au poignet."
    },
    {
        image: "https://images.unsplash.com/photo-1548171915-e79a380a2a4b?auto=format&fit=crop&w=1600&q=85",
        texte: "Automatique, quartz ou remontage manuel : choisissez votre calibre."
    },
    {
        image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=1600&q=85",
        texte: "Livraison suivie et garantie sur toute la collection Atlas Horlogerie."
    }
];

const PRODUITS_INITIAUX = [
    { id: "m1", nom: "Casio F-91W-1YER", marque: "Casio", genre: "homme", mouvement: "quartz", prix: 250, stock: 25, image: "images/casio-f91w.jpg", description: "Icône numérique ultra-légère avec alarme chronomètre et autonomie de 7 ans." },
    { id: "m2", nom: "Casio Vintage A168WG-9EF", marque: "Casio", genre: "femme", mouvement: "quartz", prix: 650, stock: 18, image: "images/casio-a168wg.jpg", description: "Silhouette rétro dorée emblématique avec éclairage électroluminescent." },
    { id: "m3", nom: "Swatch Twice Again SUOB705", marque: "Swatch", genre: "homme", mouvement: "quartz", prix: 950, stock: 14, image: "images/swatch-twice-again.jpg", description: "Cadran noir épuré avec double guichet jour-date et boîtier léger en biosourcé." },
    { id: "m4", nom: "Swatch Gent Lady White", marque: "Swatch", genre: "femme", mouvement: "quartz", prix: 900, stock: 12, image: "images/swatch-lady-white.jpg", description: "Design suisse minimaliste blanc pur confortable au quotidien." },
    { id: "m5", nom: "Casio G-Shock GA-2100-1A1", marque: "Casio", genre: "homme", mouvement: "quartz", prix: 1350, stock: 16, image: "images/casio-ga2100.jpg", description: "Boîtier octogonal Carbon Core Guard étanche 200 m et ultra-résistant." },
    { id: "m6", nom: "Lip Himalaya Classic 35mm", marque: "Lip", genre: "femme", mouvement: "quartz", prix: 1950, stock: 9, image: "images/lip-himalaya-35.jpg", description: "Classique française élégante inspirée des modèles des années 50." },
    { id: "m7", nom: "Lip Churchill T18", marque: "Lip", genre: "femme", mouvement: "quartz", prix: 2100, stock: 8, image: "images/lip-churchill-t18.jpg", description: "Boîtier rectangulaire Art déco à petite seconde et bracelet cuir." },
    { id: "m8", nom: "Mondaine Classic 36mm", marque: "Mondaine", genre: "femme", mouvement: "quartz", prix: 2350, stock: 10, image: "images/mondaine-classic.jpg", description: "Cadran officiel des chemins de fer suisses avec trotteuse rouge iconique." },
    { id: "m9", nom: "Citizen Eco-Drive Classic EW2290", marque: "Citizen", genre: "femme", mouvement: "quartz", prix: 2450, stock: 11, image: "images/citizen-classic.jpg", description: "Recharge solaire Eco-Drive sans changement de pile et finitions acier polies." },
    { id: "m10", nom: "Orient Bambino Version 2", marque: "Orient", genre: "homme", mouvement: "automatique", prix: 2600, stock: 10, image: "images/orient-bambino-v2.jpg", description: "Montre habillée au verre minéral bombé et mouvement automatique manufacture." },
    { id: "m11", nom: "Mondaine Evo2 Big Date 40mm", marque: "Mondaine", genre: "homme", mouvement: "quartz", prix: 2900, stock: 7, image: "images/mondaine-evo2.jpg", description: "Design suisse moderne à grande date et couronne ergonomique." },
    { id: "m12", nom: "Seiko 5 Sports SRPD55", marque: "Seiko", genre: "homme", mouvement: "automatique", prix: 3100, stock: 12, image: "images/seiko-5-srpd55.jpg", description: "Plongeuse polyvalente étanche 100 m avec lunette unidirectionnelle." },
    { id: "m13", nom: "Citizen Tsuyosa NJ0150", marque: "Citizen", genre: "homme", mouvement: "automatique", prix: 3400, stock: 9, image: "images/citizen-tsuyosa.jpg", description: "Style sportif chic à bracelet intégré et fond transparent." },
    { id: "m14", nom: "Orient Helios Open Heart", marque: "Orient", genre: "femme", mouvement: "automatique", prix: 3600, stock: 7, image: "images/orient-open-heart.jpg", description: "Cadran ajouré laissant apparaître le balancier du mouvement automatique." },
    { id: "m15", nom: "Tissot PRX Quartz 35mm", marque: "Tissot", genre: "femme", mouvement: "quartz", prix: 3900, stock: 10, image: "images/tissot-prx-35.jpg", description: "Design intégré des années 70 avec verre saphir inrayable." },
    { id: "m16", nom: "Orient Sun and Moon Version 3", marque: "Orient", genre: "homme", mouvement: "automatique", prix: 4200, stock: 8, image: "images/orient-sun-moon.jpg", description: "Complication jour et nuit avec indicateur soleil-lune et chiffres romains." },
    { id: "m17", nom: "Atlantic Seabase Quartz 40mm", marque: "Atlantic", genre: "homme", mouvement: "quartz", prix: 4400, stock: 6, image: "images/atlantic-seabase.jpg", description: "Classique suisse raffinée à verre saphir et index appliqués." },
    { id: "m18", nom: "Seiko Presage Cocktail Time SRPB41", marque: "Seiko", genre: "homme", mouvement: "automatique", prix: 4800, stock: 8, image: "images/seiko-presage-srpb41.jpg", description: "Cadran bleu soleillé inspiré de la haute horlogerie japonaise." },
    { id: "m19", nom: "Hamilton Boulton Quartz", marque: "Hamilton", genre: "femme", mouvement: "quartz", prix: 5400, stock: 6, image: "images/hamilton-boulton.jpg", description: "Boîtier rectangulaire élégant inspiré du style américain classique." },
    { id: "m20", nom: "Hamilton Khaki Field Mechanical", marque: "Hamilton", genre: "homme", mouvement: "manuel", prix: 6200, stock: 7, image: "images/hamilton-khaki-mech.jpg", description: "Montre de terrain à remontage manuel avec 80 heures de réserve de marche." },
    { id: "m21", nom: "Atlantic Worldmaster Original", marque: "Atlantic", genre: "homme", mouvement: "manuel", prix: 6900, stock: 5, image: "images/atlantic-worldmaster.jpg", description: "Réédition suisse historique à remontage manuel et cadran bombé." },
    { id: "m22", nom: "Tissot Gentleman Powermatic 80", marque: "Tissot", genre: "homme", mouvement: "automatique", prix: 7800, stock: 6, image: "images/tissot-gentleman.jpg", description: "Boîtier acier 40 mm et mouvement automatique suisse de 80 h." },
    { id: "m23", nom: "Lip Panoramic Automatique", marque: "Lip", genre: "homme", mouvement: "automatique", prix: 8200, stock: 4, image: "images/lip-panoramic.jpg", description: "Cadran épuré à fond ouvert avec calibre automatique de précision." },
    { id: "m24", nom: "Hamilton Intra-Matic Chrono H", marque: "Hamilton", genre: "homme", mouvement: "manuel", prix: 19500, stock: 3, image: "images/hamilton-intramatic.jpg", description: "Chronographe panda à remontage manuel inspiré des années 60." },
    { id: "m25", nom: "Tudor Black Bay 58", marque: "Tudor", genre: "homme", mouvement: "automatique", prix: 42000, stock: 3, image: "images/tudor-bb58.jpg", description: "Plongeuse de 39 mm certifiée chronomètre avec réserve de marche de 70 h." },
    { id: "m26", nom: "Tudor Royal 28mm", marque: "Tudor", genre: "femme", mouvement: "automatique", prix: 34000, stock: 3, image: "images/tudor-royal-28.jpg", description: "Lunette cannelée signature et bracelet acier intégré à 5 maillons." },
    { id: "m27", nom: "Rolex Datejust 36", marque: "Rolex", genre: "homme", mouvement: "automatique", prix: 98000, stock: 2, image: "images/rolex-datejust-36.jpg", description: "Icône intemporelle en acier Oystersteel avec loupe Cyclope sur la date." },
    { id: "m28", nom: "Rolex Submariner Date 41", marque: "Rolex", genre: "homme", mouvement: "automatique", prix: 135000, stock: 2, image: "images/rolex-submariner.jpg", description: "Référence absolue des montres de plongée étanche à 300 m." },
    { id: "m29", nom: "Rolex Lady-Datejust 28", marque: "Rolex", genre: "femme", mouvement: "automatique", prix: 105000, stock: 2, image: "images/rolex-lady-datejust.jpg", description: "Version féminine raffinée au boîtier 28 mm et mouvement perpétuel." },
    { id: "m30", nom: "Audemars Piguet Royal Oak 15500ST", marque: "Audemars Piguet", genre: "homme", mouvement: "automatique", prix: 380000, stock: 1, image: "images/ap-royal-oak.jpg", description: "Chef-d'œuvre de haute horlogerie avec lunette octogonale et cadran Grande Tapisserie." }
];


const COUPONS = {
    ATLAS10: 0.10,
    BIENVENUE15: 0.15
};

function stocks() {
    const saved = JSON.parse(localStorage.getItem("atlas_stocks") || "null");
    if (saved) return saved;
    const init = {};
    PRODUITS_INITIAUX.forEach(p => { init[p.id] = p.stock; });
    localStorage.setItem("atlas_stocks", JSON.stringify(init));
    return init;
}

function saveStocks(st) {
    localStorage.setItem("atlas_stocks", JSON.stringify(st));
}

function getProduit(id) {
    return PRODUITS_INITIAUX.find(p => p.id === id);
}

function formatPrix(valeur) {
    return valeur.toLocaleString("fr-FR") + " DH";
}
function chargerProduitsCSV() {
    return Promise.resolve();
}
