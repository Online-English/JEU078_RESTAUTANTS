// =========================================================================
// --- BASE DE DONNÉES RESTAURANT (140 Mots de la Restauration sur 7 Niveaux) ---
// =========================================================================
const restaurantData = [
    // NIVEAU 1 : Les Acteurs du Restaurant & Mobilier de Base (20 mots)
    { en: "Restaurant", fr: "Restaurant", emoji: "🍽️", level: 1 },
    { en: "Table", fr: "Table", emoji: "🪑", level: 1 },
    { en: "Chair", fr: "Chaise", emoji: "🪑", level: 1 },
    { en: "Customer", fr: "Client / Cliente", emoji: "🧍", level: 1 },
    { en: "Waiter", fr: "Serveur", emoji: "🧑‍🍳", level: 1 },
    { en: "Waitress", fr: "Serveuse", emoji: "👩‍🍳", level: 1 },
    { en: "Chef", fr: "Chef de cuisine", emoji: "🧑‍🍳", level: 1 },
    { en: "Cook", fr: "Cuisinier / Cuisinière", emoji: "🧑‍🍳", level: 1 },
    { en: "Kitchen", fr: "Cuisine", emoji: "🍳", level: 1 },
    { en: "Counter", fr: "Comptoir / Bar", emoji: "🔲", level: 1 },
    { en: "Bar", fr: "Bar (Lieu)", emoji: "🍺", level: 1 },
    { en: "Manager", fr: "Gérant / Directeur", emoji: "🧑‍💼", level: 1 },
    { en: "Menu", fr: "Menu / Carte", emoji: "📜", level: 1 },
    { en: "Order", fr: "Commande / Commander", emoji: "📝", level: 1 },
    { en: "Meal", fr: "Repas", emoji: "🍽️", level: 1 },
    { en: "Food", fr: "Nourriture / Plat", emoji: "🍔", level: 1 },
    { en: "Drink", fr: "Boisson / Boire", emoji: "🥤", level: 1 },
    { en: "Bill", fr: "Addition / Note", emoji: "🧾", level: 1 },
    { en: "Tip", fr: "Pourboire", emoji: "💰", level: 1 },
    { en: "Cashier", fr: "Caissier / Caissière", emoji: "🧑‍💼", level: 1 },

    // NIVEAU 2 : Le Couvert, la Vaisselle & Ustensiles (20 mots)
    { en: "Plate", fr: "Assiette", emoji: "🍽️", level: 2 },
    { en: "Glass", fr: "Verre", emoji: "🍷", level: 2 },
    { en: "Cup", fr: "Tasse", emoji: "☕", level: 2 },
    { en: "Fork", fr: "Fourchette", emoji: "🍴", level: 2 },
    { en: "Knife", fr: "Couteau", emoji: "🔪", level: 2 },
    { en: "Spoon", fr: "Cuillère", emoji: "🥄", level: 2 },
    { en: "Teaspoon", fr: "Petite cuillère", emoji: "🥄", level: 2 },
    { en: "Napkin", fr: "Serviette de table", emoji: "🧻", level: 2 },
    { en: "Tablecloth", fr: "Nappe", emoji: "🔲", level: 2 },
    { en: "Bowl", fr: "Bol / Jatte", emoji: "🥣", level: 2 },
    { en: "Bottle", fr: "Bouteille", emoji: "🍾", level: 2 },
    { en: "Jug", fr: "Carafe / Pichet", emoji: "🫗", level: 2 },
    { en: "Tray", fr: "Plateau de service", emoji: "🔲", level: 2 },
    { en: "Pan", fr: "Poêle (Cuisine)", emoji: "🍳", level: 2 },
    { en: "Pot", fr: "Marmite / Casserole", emoji: "🍲", level: 2 },
    { en: "Salt shaker", fr: "Salière", emoji: "🧂", level: 2 },
    { en: "Pepper shaker", fr: "Poivrière", emoji: "🧂", level: 2 },
    { en: "Straw", fr: "Paille (Boisson)", emoji: "🥤", level: 2 },
    { en: "Corkscrew", fr: "Tire-bouchon", emoji: "🍾", level: 2 },
    { en: "Toothpick", fr: "Cure-dent", emoji: "🥢", level: 2 },

    // NIVEAU 3 : La Carte, Les Boissons & Commandes (20 mots)
    { en: "Wine list", fr: "Carte des vins", emoji: "📜", level: 3 },
    { en: "Appetizer", fr: "Apéritif / Mise en bouche", emoji: "🍹", level: 3 },
    { en: "Water", fr: "Eau", emoji: "💧", level: 3 },
    { en: "Sparkling water", fr: "Eau pétillante", emoji: "💧", level: 3 },
    { en: "Still water", fr: "Eau plate", emoji: "💧", level: 3 },
    { en: "Wine", fr: "Vin", emoji: "🍷", level: 3 },
    { en: "Beer", fr: "Bière", emoji: "🍺", level: 3 },
    { en: "Soda", fr: "Soda / Limonade", emoji: "🥤", level: 3 },
    { en: "Fruit juice", fr: "Jus de fruits", emoji: "🧃", level: 3 },
    { en: "Coffee", fr: "Café", emoji: "☕", level: 3 },
    { en: "Tea", fr: "Thé", emoji: "🫖", level: 3 },
    { en: "Ice cube", fr: "Glaçon", emoji: "🧊", level: 3 },
    { en: "Cocktail", fr: "Cocktail", emoji: "🍹", level: 3 },
    { en: "Recommendation", fr: "Suggestion du chef", emoji: "📋", level: 3 },
    { en: "Special", fr: "Plat du jour", emoji: "🍽️", level: 3 },
    { en: "Recipe", fr: "Recette", emoji: "📜", level: 3 },
    { en: "Ingredient", fr: "Ingrédient", emoji: "🥕", level: 3 },
    { en: "Allergy", fr: "Allergie alimentaire", emoji: "⚠️", level: 3 },
    { en: "Diet", fr: "Régime / Diète", emoji: "🥗", level: 3 },
    { en: "Request", fr: "Demande / Commande spéciale", emoji: "📝", level: 3 },

    // NIVEAU 4 : Les Plats, Entrées, Desserts & Goûts (20 mots)
    { en: "Starter", fr: "Entrée", emoji: "🥗", level: 4 },
    { en: "Main course", fr: "Plat principal", emoji: "🥩", level: 4 },
    { en: "Dessert", fr: "Dessert", emoji: "🍰", level: 4 },
    { en: "Side dish", fr: "Accompagnement", emoji: "🍟", level: 4 },
    { en: "Soup", fr: "Soupe / Potage", emoji: "🥣", level: 4 },
    { en: "Salad", fr: "Salade", emoji: "🥗", level: 4 },
    { en: "Meat", fr: "Viande", emoji: "🥩", level: 4 },
    { en: "Fish", fr: "Poisson", emoji: "🐟", level: 4 },
    { en: "Vegetarian", fr: "Végétarien", emoji: "🥦", level: 4 },
    { en: "Vegan", fr: "Végétalien / Végan", emoji: "🌱", level: 4 },
    { en: "Sweet", fr: "Sucré", emoji: "🍬", level: 4 },
    { en: "Savory", fr: "Salé / Savoureux", emoji: "🍕", level: 4 },
    { en: "Spicy", fr: "Épicé / Pimenté", emoji: "🌶️", level: 4 },
    { en: "Bitter", fr: "Amer", emoji: "🍋", level: 4 },
    { en: "Sour", fr: "Acide", emoji: "🍋", level: 4 },
    { en: "Hot", fr: "Chaud", emoji: "🔥", level: 4 },
    { en: "Cold", fr: "Froid", emoji: "❄️", level: 4 },
    { en: "Delicious", fr: "Délicieux", emoji: "🤤", level: 4 },
    { en: "Tasty", fr: "Goûteux / Savoureux", emoji: "😋", level: 4 },
    { en: "Disgusting", fr: "Mauvais / Dégoûtant", emoji: "🤢", level: 4 },

    // NIVEAU 5 : Techniques de Cuisson, Préparation & Actions (20 mots)
    { en: "Raw", fr: "Cru", emoji: "🥩", level: 5 },
    { en: "Cooked", fr: "Cuit", emoji: "🍳", level: 5 },
    { en: "Rare", fr: "Saignant (Viande)", emoji: "🥩", level: 5 },
    { en: "Medium", fr: "À point (Viande)", emoji: "🥩", level: 5 },
    { en: "Well-done", fr: "Bien cuit", emoji: "🥩", level: 5 },
    { en: "Grilled", fr: "Grillé", emoji: "🔥", level: 5 },
    { en: "Roasted", fr: "Rôti", emoji: "🍗", level: 5 },
    { en: "Fried", fr: "Frit", emoji: "🍟", level: 5 },
    { en: "Boiled", fr: "Bouilli", emoji: "💧", level: 5 },
    { en: "Steamed", fr: "Cuit à la vapeur", emoji: "💨", level: 5 },
    { en: "Baked", fr: "Cuit au four", emoji: "🥖", level: 5 },
    { en: "Slice", fr: "Tranche / Trancher", emoji: "🍕", level: 5 },
    { en: "Chop", fr: "Hacher / Couper fin", emoji: "🔪", level: 5 },
    { en: "Mix", fr: "Mélanger", emoji: "🔄", level: 5 },
    { en: "Stir", fr: "Remuer", emoji: "🔄", level: 5 },
    { en: "Pour", fr: "Verser", emoji: "🫗", level: 5 },
    { en: "Serve", fr: "Servir", emoji: "🤝", level: 5 },
    { en: "Prepare", fr: "Préparer / Dresser", emoji: "🛠️", level: 5 },
    { en: "Taste", fr: "Goûter / Déguster", emoji: "👅", level: 5 },
    { en: "Seasoning", fr: "Assaisonnement", emoji: "🌿", level: 5 },

    // NIVEAU 6 : L'Addition, Paiement, Réservations & Service (20 mots)
    { en: "Reservation", fr: "Réservation", emoji: "📅", level: 6 },
    { en: "Book a table", fr: "Réserver une table", emoji: "📅", level: 6 },
    { en: "Check-in", fr: "S'annoncer à l'accueil", emoji: "🚪", level: 6 },
    { en: "Waiting list", fr: "File d'attente / Liste", emoji: "🚶‍♂️", level: 6 },
    { en: "Fully booked", fr: "Complet (Comptoir/Salle)", emoji: "🚫", level: 6 },
    { en: "Service charge", fr: "Frais de service", emoji: "🧾", level: 6 },
    { en: "Tax inclusion", fr: "Taxes comprises", emoji: "📜", level: 6 },
    { en: "Credit card", fr: "Carte de crédit", emoji: "💳", level: 6 },
    { en: "Cash", fr: "Espèces / Liquide", emoji: "💵", level: 6 },
    { en: "Receipt", fr: "Ticket de caisse / Reçu", emoji: "📄", level: 6 },
    { en: "Change", fr: "Monnaie (Rendue)", emoji: "🪙", level: 6 },
    { en: "Split the bill", fr: "Partager l'addition", emoji: "✂️", level: 6 },
    { en: "Complain", fr: "Réclamer / Faire une réclamation", emoji: "🗣️", level: 6 },
    { en: "Feedback", fr: "Avis / Commentaire", emoji: "💬", level: 6 },
    { en: "Review", fr: "Critique (Avis en ligne)", emoji: "⭐", level: 6 },
    { en: "Takeaway", fr: "Plat à emporter", emoji: "🛍️", level: 6 },
    { en: "Delivery", fr: "Livraison à domicile", emoji: "🛵", level: 6 },
    { en: "Leftovers", fr: "Restes (Repas)", emoji: "🥡", level: 6 },
    { en: "Doggy bag", fr: "Boîte pour les restes", emoji: "🥡", level: 6 },
    { en: "Opening hours", fr: "Heures d'ouverture", emoji: "⏰", level: 6 },

    // NIVEAU 7 : Haute Gastronomie, Critiques & Étoiles Michelin (20 mots)
    { en: "Gastronomy", fr: "Gastronomie", emoji: "👑", level: 7 },
    { en: "Gourmet", fr: "Gourmet / Fin gourmet", emoji: "💎", level: 7 },
    { en: "Michelin star", fr: "Étoile Michelin", emoji: "⭐", level: 7 },
    { en: "Tasting menu", fr: "Menu dégustation", emoji: "✨", level: 7 },
    { en: "Sommelier", fr: "Sommelier / Sommelière", emoji: "🧑‍🔬", level: 7 },
    { en: "Fine dining", fr: "Restauration haut de gamme", emoji: "🏛️", level: 7 },
    { en: "Signature dish", fr: "Plat signature / Spécialité", emoji: "💯", level: 7 },
    { en: "Course meal", fr: "Repas à plusieurs services", emoji: "🥞", level: 7 },
    { en: "Culinary", fr: "Culinaire / De cuisine", emoji: "🧠", level: 7 },
    { en: "Food critic", fr: "Critique gastronomique", emoji: "🧑‍💻", level: 7 },
    { en: "Hospitality", fr: "Art de recevoir / Hospitalité", emoji: "🤝", level: 7 },
    { en: "Cuisine", fr: "Cuisine (Style régional/national)", emoji: "🌍", level: 7 },
    { en: "Apprentice", fr: "Apprenti / Commis", emoji: "👶", level: 7 },
    { en: "Sous-chef", fr: "Sous-chef de cuisine", emoji: "🧑‍💼", level: 7 },
    { en: "Head chef", fr: "Chef de brigade", emoji: "👑", level: 7 },
    { en: "Plating", fr: "Dressage de l'assiette (Art)", emoji: "🎨", level: 7 },
    { en: "Delicacy", fr: "Plat raffiné / Délicatesse", emoji: "💎", level: 7 },
    { en: "Vintage wine", fr: "Grand cru / Vin de garde", emoji: "🍇", level: 7 },
    { en: "Maitre d", fr: "Maître d'hôtel", emoji: "🤵", level: 7 },
    { en: "Perfection", fr: "Perfection culinaire", emoji: "💯", level: 7 }
];

// --- ÉTATS GÉNÉRAUX & STATISTIQUES ---
let currentStreak = 0, maxStreak = 0, totalPoints = 0;
let highScores = { quiz: 0, speak: 0, timeattack: 0 };
let favoriteComponents = [];
let errorHistory = []; 
let unlockedBadges = []; 
let audioSpeed = 1.0;
let filterOnlyFavs = false;
let searchDirection = 'EN_FR';
let globalAudioCtx = null; 
let selectedVocabularyLevel = 1; 

// --- CONFIGURATION DES BADGES DE CUISINE ---
const badgesDatabase = [
    { id: "first_perfect", title: "Service Sans Faute ! 🎯", desc: "Un perfect de 10/10 en Examen de Recettes. Zéro assiette renvoyée.", icon: "🍽️", color: "bg-amber-500 shadow-[0_4px_10px_rgba(245,158,11,0.4)]" },
    { id: "streak_15", title: "Maître du Pass ! 🔥", desc: "Série mythique de 15 commandes envoyées d'affilée sans aucun coup de feu.", icon: "🔥", color: "bg-red-500 shadow-[0_4px_10px_rgba(239,68,68,0.4)]" },
    { id: "time_20", title: "Coup de Feu Sniper 🕒", desc: "20 plats dressés au pas de course en mode Rush Chrono !", icon: "🚀", color: "bg-cyan-500 shadow-[0_4px_10px_rgba(0,255,136,0.4)]" },
    { id: "polyglotte", title: "Chef 3 Étoiles 🦾", desc: "Tu as ouvert l'accès complet aux cuisines de la haute gastronomie de niveau 7.", icon: "🔑", color: "bg-purple-500 shadow-[0_4px_10px_rgba(168,85,247,0.4)]" }
];

function getNextExerciseWord() {
    const currentLevelWords = restaurantData.filter(f => f.level === parseInt(selectedVocabularyLevel));
    const currentLevelErrors = errorHistory.filter(err => err.level === parseInt(selectedVocabularyLevel));
    if (currentLevelErrors.length > 0 && Math.random() < 0.35) {
        return currentLevelErrors[Math.floor(Math.random() * currentLevelErrors.length)];
    }
    return currentLevelWords[Math.floor(Math.random() * currentLevelWords.length)];
}

function checkAndUnlockBadge(badgeId) {
    if (!unlockedBadges.includes(badgeId)) {
        unlockedBadges.push(badgeId);
        localStorage.setItem('oe_unlocked_badges_rest', JSON.stringify(unlockedBadges));
        triggerConfetti();
        if(typeof renderBadgesUI === 'function') renderBadgesUI();
    }
}

// --- GESTION INTERACTIVE DU DARK MODE ---
function toggleDarkMode() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        if (icon) icon.className = "fa-solid fa-bell text-brandOrange";
    } else {
        html.classList.add('dark');
        if (icon) icon.className = "fa-solid fa-bell text-brandGreen";
    }
}

// --- MODULE AUDIO SYNC ---
let preferredVoice = null;
function initVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;
    let bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && (voice.name.includes('Google') || voice.name.includes('Natural') || voice.name.includes('Neural') || voice.name.includes('Premium')));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && !voice.name.includes('Desktop'));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en'));
    if (bestVoice) preferredVoice = bestVoice;
}
if ('speechSynthesis' in window) {
    if (window.speechSynthesis.onvoiceschanged !== undefined) window.speechSynthesis.onvoiceschanged = initVoices;
    initVoices();
}

function setAudioSpeed(speed) {
    audioSpeed = speed;
    const btnNormal = document.getElementById('speed-normal');
    const btnSlow = document.getElementById('speed-slow');
    if (btnNormal && btnSlow) {
        if (speed === 1.0) {
            btnNormal.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg font-black shadow-sm border border-brandGreen";
            btnSlow.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg flex items-center gap-1 hover:bg-gray-800 font-bold border border-white/10";
        } else {
            btnNormal.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg font-bold hover:bg-gray-800 border border-white/10";
            btnSlow.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg flex items-center gap-1 font-black shadow-sm border border-brandGreen";
        }
    }
}

function playAudio(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = audioSpeed;
        if (!preferredVoice) initVoices();
        if (preferredVoice) utterance.voice = preferredVoice;
        window.speechSynthesis.speak(utterance);
    } else {
        const encodedText = encodeURIComponent(text.toLowerCase());
        const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodedText}`;
        const audio = new Audio(audioUrl);
        audio.playbackRate = audioSpeed;
        audio.play().catch(e => console.log("Audio breakdown:", e));
    }
}

function playSoundEffect(type) {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    if (!globalAudioCtx) globalAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (globalAudioCtx.state === 'suspended') globalAudioCtx.resume();
    const osc = globalAudioCtx.createOscillator();
    const gain = globalAudioCtx.createGain();
    osc.connect(gain); gain.connect(globalAudioCtx.destination);
    if (type === 'success') {
        osc.frequency.setValueAtTime(587.33, globalAudioCtx.currentTime); 
        osc.frequency.setValueAtTime(880.00, globalAudioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.3);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.3);
    } else if (type === 'fail') {
        osc.frequency.setValueAtTime(220.00, globalAudioCtx.currentTime);
        osc.frequency.setValueAtTime(130.81, globalAudioCtx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.12, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.4);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.4);
    }
}

function triggerConfetti() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = ['#FF5500', '#00FF88', '#6C5CE7', '#FFD166'][Math.floor(Math.random() * 4)];
        confetti.style.transform = `scale(${Math.random() * 0.8 + 0.5})`;
        confetti.style.animationDelay = Math.random() * 1.2 + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// --- HISTORIQUE DES ENREGISTREMENTS ERRONÉS ---
function registerError(compObj) {
    if (!errorHistory.some(f => f.en === compObj.en)) {
        errorHistory.push(compObj);
        localStorage.setItem('oe_error_history_rest', JSON.stringify(errorHistory));
    }
}
function removeError(englishName) {
    errorHistory = errorHistory.filter(f => f.en !== englishName);
    localStorage.setItem('oe_error_history_rest', JSON.stringify(errorHistory));
}

function getUserPlayerLevel() {
    return Math.floor(totalPoints / 150) + 1;
}

// --- TITRES ET GRADES DE LA BRIGADE ---
function updateLevelAndTitle() {
    const pLevel = getUserPlayerLevel();
    const levelEl = document.getElementById('user-level');
    const titleEl = document.getElementById('user-title');
    if (levelEl) levelEl.innerText = pLevel;

    let title = "Commis de Cuisine 🧑‍🍳";
    if (pLevel >= 3) title = "Chef de Partie Évolué 🍳";
    if (pLevel >= 6) title = "Sous-Chef de la Trame Culinaires 🔬";
    if (pLevel >= 5) checkAndUnlockBadge("polyglotte"); 
    if (pLevel >= 9) title = "Chef de Cuisine Exécutif 🚀";
    if (pLevel >= 12) title = "Directeur de Grand Palace 🏢";
    if (pLevel >= 15) title = "Chef 3 Étoiles Michelin G.O.A.T 👑";

    if (titleEl) titleEl.innerText = title;
    if (typeof updateLevelLockUI === 'function') updateLevelLockUI();
}

function resetStats() {
    if (confirm("Confirmer la purge complète de la console et la réinitialisation de tes grades de brigade ?")) {
        const keysToRemove = ['oe_total_points_rest', 'oe_high_quiz_rest', 'oe_high_speak_rest', 'oe_high_timeattack_rest', 'oe_max_streak_rest', 'oe_fav_rest', 'oe_error_history_rest', 'oe_unlocked_badges_rest'];
        keysToRemove.forEach(key => localStorage.removeItem(key));
        totalPoints = 0; highScores = { quiz: 0, speak: 0, timeattack: 0 }; maxStreak = 0; currentStreak = 0; errorHistory = []; unlockedBadges = []; favoriteComponents = [];
        document.getElementById('total-points').innerText = totalPoints;
        document.getElementById('streak-count').innerText = currentStreak;
        document.getElementById('stat-high-quiz').innerText = 0;
        document.getElementById('stat-high-speak').innerText = 0;
        document.getElementById('stat-high-timeattack').innerText = 0;
        document.getElementById('stat-max-streak').innerText = 0;
        updateLevelAndTitle();
        if (typeof renderDict === 'function') renderDict();
        if (typeof updateFlashcard === 'function') updateFlashcard();
        if (typeof renderBadgesUI === 'function') renderBadgesUI();
        if (typeof renderErrorHistory === 'function') renderErrorHistory();
        alert("Console réinitialisée ! Noyau d'usine restauré.");
    }
}

function saveStats() {
    localStorage.setItem('oe_total_points_rest', totalPoints);
    localStorage.setItem('oe_high_quiz_rest', highScores.quiz);
    localStorage.setItem('oe_high_speak_rest', highScores.speak); 
    localStorage.setItem('oe_high_timeattack_rest', highScores.timeattack);
    localStorage.setItem('oe_max_streak_rest', maxStreak);
}

function loadStats() {
    totalPoints = parseInt(localStorage.getItem('oe_total_points_rest')) || 0;
    highScores.quiz = parseInt(localStorage.getItem('oe_high_quiz_rest')) || 0;
    highScores.speak = parseInt(localStorage.getItem('oe_high_speak_rest')) || 0; 
    highScores.timeattack = parseInt(localStorage.getItem('oe_high_timeattack_rest')) || 0;
    maxStreak = parseInt(localStorage.getItem('oe_max_streak_rest')) || 0;
    favoriteComponents = JSON.parse(localStorage.getItem('oe_fav_rest')) || [];
    errorHistory = JSON.parse(localStorage.getItem('oe_error_history_rest')) || [];
    unlockedBadges = JSON.parse(localStorage.getItem('oe_unlocked_badges_rest')) || [];
    
    document.documentElement.classList.add('dark');
    
    const totalPointsEl = document.getElementById('total-points');
    if (totalPointsEl) totalPointsEl.innerText = totalPoints;
    updateLevelAndTitle();
}