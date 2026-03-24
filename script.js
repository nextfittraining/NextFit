/* ================================================================
   NEXTFIT — script.js
   Logique complète : quiz, matching de programme, affichage résultat

   STRUCTURE :
   1. QUIZ  — définition des questions et réponses
   2. PROGRAMMES  — bibliothèque de programmes (facilement extensible)
   3. MOTEUR DE QUIZ  — gestion écrans, progression, réponses
   4. MOTEUR DE MATCHING  — calcul du programme selon les réponses
   5. AFFICHAGE RÉSULTAT  — injection dans le DOM
   ================================================================ */

/* ================================================================
   1. QUIZ — Questions et réponses
   
   Chaque question possède :
     id       : identifiant unique utilisé pour le matching
     question : texte affiché en titre
     subtitle : texte secondaire (optionnel)
     answers  : tableau de choix
       - value   : valeur utilisée dans le matching
       - label   : texte affiché
       - emoji   : icône visuelle
       - desc    : description courte (optionnel)
   
   Pour AJOUTER une question :
     → Ajouter un objet dans le tableau QUESTIONS ci-dessous
     → Ajouter la clé correspondante dans la logique matchProgram()
================================================================ */
const QUESTIONS = [
  {
    id: "goal",
    question: "Quel est ton objectif ?",
    subtitle: "Choisis ce qui te correspond le mieux",
    cols: 3,
    answers: [
      { value: "muscle",   label: "Prise de muscle",    emoji: "💪", desc: "Gagner en masse et en force" },
      { value: "loss",     label: "Perte de poids",     emoji: "🔥", desc: "Brûler les graisses" },
      { value: "strength", label: "Renforcement",       emoji: "⚡", desc: "Tonifier et se raffermir" },
    ]
  },
  {
    id: "location",
    question: "Où t'entraînes-tu ?",
    subtitle: "L'équipement disponible détermine ton programme",
    cols: 2,
    answers: [
      { value: "home", label: "À la maison", emoji: "🏠", desc: "Peu ou pas d'équipement" },
      { value: "gym",  label: "En salle",    emoji: "🏋️", desc: "Équipement complet" },
    ]
  },
  {
    id: "level",
    question: "Quel est ton niveau ?",
    subtitle: "Sois honnête, c'est pour toi !",
    cols: 3,
    answers: [
      { value: "beginner",     label: "Débutant",      emoji: "🌱", desc: "Je commence ou reprends" },
      { value: "intermediate", label: "Intermédiaire", emoji: "🚀", desc: "Je m'entraîne régulièrement" },
      { value: "advanced",     label: "Avancé",        emoji: "🏆", desc: "Je m'entraîne depuis longtemps" },
    ]
  },
  {
    id: "bodypart",
    question: "Quelle zone veux-tu cibler ?",
    subtitle: "Tu peux choisir une zone spécifique ou tout le corps",
    cols: 4,
    answers: [
      { value: "chest",       label: "Pectoraux",         emoji: "🦸" },
      { value: "arms",        label: "Bras",              emoji: "💪" },
      { value: "back",        label: "Dos",               emoji: "🔙" },
      { value: "legs",        label: "Jambes",            emoji: "🦵" },
      { value: "abs",         label: "Abdominaux",        emoji: "🎯" },
      { value: "lower",       label: "Bas du corps",      emoji: "⬇️" },
      { value: "upper",       label: "Haut du corps",     emoji: "⬆️" },
      { value: "full",        label: "Corps entier",      emoji: "🌟" },
    ]
  },
];


/* ================================================================
   2. PROGRAMMES — Bibliothèque extensible
   
   Chaque programme possède :
     name        : nom du programme (affiché sur la page résultat)
     goal        : "muscle" | "loss" | "strength"
     location    : "home" | "gym"
     level       : "beginner" | "intermediate" | "advanced"
     bodypart    : "chest" | "arms" | "back" | "legs" | "abs" 
                   | "lower" | "upper" | "full"
     description : texte court présentant le programme
     image       : chemin vers l'image (dans /images/)
     paymentLink : URL vers la page de paiement externe (ex: Gumroad)
   
   ✅ COMMENT AJOUTER UN PROGRAMME :
     Copier-coller un des objets ci-dessous, modifier les valeurs,
     et ajouter votre objet dans le tableau programs[].
     Le moteur de matching le prendra automatiquement en compte.
   
   ℹ️ LOGIQUE DE MATCHING :
     Le moteur compare goal + location + level + bodypart.
     Si aucun programme exact n'est trouvé, il cherche un programme
     sans contrainte de bodypart (fallback "full").
================================================================ */
const programs = [

  /* ──────────────────────────────────────────
     PRISE DE MUSCLE — MAISON
  ────────────────────────────────────────── */
  {
    name: "Force Naturelle — Prise de muscle maison débutant",
    goal: "muscle", location: "home", level: "beginner", bodypart: "full",
    description: "Un programme sans matériel pour construire tes bases musculaires chez toi. Exercices au poids du corps progressifs, 3 séances/semaine.",
    image: "images/muscle-home-beginner-full.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Iron Home — Prise de muscle maison intermédiaire",
    goal: "muscle", location: "home", level: "intermediate", bodypart: "full",
    description: "Propulse ta progression avec des exercices intensifiés au poids du corps et élastiques. 4 séances/semaine.",
    image: "images/muscle-home-intermediate-full.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Beast Mode Home — Prise de muscle maison avancé",
    goal: "muscle", location: "home", level: "advanced", bodypart: "full",
    description: "Programme haute intensité pour bodybuilders à domicile. Techniques de surcharge progressive sans haltères. 5 séances/semaine.",
    image: "images/muscle-home-advanced-full.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },

  /* Haut du corps maison */
  {
    name: "Upper Power Home — Haut du corps maison débutant",
    goal: "muscle", location: "home", level: "beginner", bodypart: "upper",
    description: "Concentré sur le torse, les bras et le dos. Programme ciblé 3 séances/semaine au poids du corps.",
    image: "images/muscle-home-beginner-upper.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Upper Power Home — Intermédiaire",
    goal: "muscle", location: "home", level: "intermediate", bodypart: "upper",
    description: "Développe un physique athlétique du haut du corps avec des variantes de pompes et de tractions. 4 séances/semaine.",
    image: "images/muscle-home-intermediate-upper.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Upper Power Home — Avancé",
    goal: "muscle", location: "home", level: "advanced", bodypart: "upper",
    description: "Intensité maximale pour le haut du corps. Techniques avancées : archer push-ups, pseudo planche, etc. 5 séances/semaine.",
    image: "images/muscle-home-advanced-upper.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },

  /* Pectoraux maison */
  {
    name: "Chest Sculptor Home — Débutant",
    goal: "muscle", location: "home", level: "beginner", bodypart: "chest",
    description: "Programme spécial pectoraux sans matériel. Progressif et efficace pour débutants.",
    image: "images/muscle-home-beginner-chest.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Chest Sculptor Home — Intermédiaire",
    goal: "muscle", location: "home", level: "intermediate", bodypart: "chest",
    description: "Développe une poitrine large et musclée avec des variantes de pompes intensifiées.",
    image: "images/muscle-home-intermediate-chest.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Chest Sculptor Home — Avancé",
    goal: "muscle", location: "home", level: "advanced", bodypart: "chest",
    description: "Pompes lestées, dips hauts, techniques de surcharge pour des pectoraux impressionnants.",
    image: "images/muscle-home-advanced-chest.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },

  /* Bras maison */
  {
    name: "Big Arms Home — Débutant",
    goal: "muscle", location: "home", level: "beginner", bodypart: "arms",
    description: "Développe tes biceps et triceps avec des exercices au poids du corps et élastiques.",
    image: "images/muscle-home-beginner-arms.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Big Arms Home — Intermédiaire",
    goal: "muscle", location: "home", level: "intermediate", bodypart: "arms",
    description: "Programme intermédiaire pour des bras volumineux sans salle de sport.",
    image: "images/muscle-home-intermediate-arms.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Big Arms Home — Avancé",
    goal: "muscle", location: "home", level: "advanced", bodypart: "arms",
    description: "Techniques d'isolation avancées pour maximiser le volume des bras à domicile.",
    image: "images/muscle-home-advanced-arms.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },

  /* Dos maison */
  {
    name: "Strong Back Home — Débutant",
    goal: "muscle", location: "home", level: "beginner", bodypart: "back",
    description: "Renforce et développe ton dos avec tractions et exercices isométriques. 3 séances/semaine.",
    image: "images/muscle-home-beginner-back.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Strong Back Home — Intermédiaire",
    goal: "muscle", location: "home", level: "intermediate", bodypart: "back",
    description: "Élargis ton dos avec des variantes de tractions et exercices au poids du corps.",
    image: "images/muscle-home-intermediate-back.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Strong Back Home — Avancé",
    goal: "muscle", location: "home", level: "advanced", bodypart: "back",
    description: "Programme avancé de dos à domicile pour un V-taper impressionnant.",
    image: "images/muscle-home-advanced-back.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },

  /* Jambes maison */
  {
    name: "Leg Day Home — Débutant",
    goal: "muscle", location: "home", level: "beginner", bodypart: "legs",
    description: "Programme jambes complet sans matériel : squats, fentes, pont fessier. 3 séances/semaine.",
    image: "images/muscle-home-beginner-legs.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Leg Day Home — Intermédiaire",
    goal: "muscle", location: "home", level: "intermediate", bodypart: "legs",
    description: "Intensifie le travail des jambes avec squats bulgares, pistols et sauts pliométriques.",
    image: "images/muscle-home-intermediate-legs.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Leg Day Home — Avancé",
    goal: "muscle", location: "home", level: "advanced", bodypart: "legs",
    description: "Programme jambes haute intensité pour des cuisses puissantes à domicile.",
    image: "images/muscle-home-advanced-legs.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },

  /* Abdos maison */
  {
    name: "Core Steel Home — Débutant",
    goal: "muscle", location: "home", level: "beginner", bodypart: "abs",
    description: "Programme abdos pour débutants : planches, crunchs, relevés de jambes. 15 min/jour.",
    image: "images/muscle-home-beginner-abs.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Core Steel Home — Intermédiaire",
    goal: "muscle", location: "home", level: "intermediate", bodypart: "abs",
    description: "Sangle abdominale en béton avec des exercices intensifiés et du gainage dynamique.",
    image: "images/muscle-home-intermediate-abs.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Core Steel Home — Avancé",
    goal: "muscle", location: "home", level: "advanced", bodypart: "abs",
    description: "Programme avancé abdos/gainage : dragon flag, L-sit, windshield wipers.",
    image: "images/muscle-home-advanced-abs.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },

  /* Bas du corps maison */
  {
    name: "Lower Body Home — Débutant",
    goal: "muscle", location: "home", level: "beginner", bodypart: "lower",
    description: "Programme bas du corps complet (jambes + fessiers + abdos bas) sans matériel. Débutant.",
    image: "images/muscle-home-beginner-lower.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Lower Body Home — Intermédiaire",
    goal: "muscle", location: "home", level: "intermediate", bodypart: "lower",
    description: "Renforce et muscle jambes, fessiers et abdominaux bas en 4 séances/semaine.",
    image: "images/muscle-home-intermediate-lower.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Lower Body Home — Avancé",
    goal: "muscle", location: "home", level: "advanced", bodypart: "lower",
    description: "Programme bas du corps avancé avec pliométrie et techniques d'intensification.",
    image: "images/muscle-home-advanced-lower.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },

  /* ──────────────────────────────────────────
     PRISE DE MUSCLE — SALLE
  ────────────────────────────────────────── */
  {
    name: "Mass Builder Gym — Débutant",
    goal: "muscle", location: "gym", level: "beginner", bodypart: "full",
    description: "Programme full body en salle pour poser des bases solides. 3 séances/semaine. Idéal pour débuter avec les poids.",
    image: "images/muscle-gym-beginner-full.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Hypertrophy Gym — Intermédiaire",
    goal: "muscle", location: "gym", level: "intermediate", bodypart: "full",
    description: "Programme PPL (Push Pull Legs) optimisé pour la prise de masse. 4-5 séances/semaine.",
    image: "images/muscle-gym-intermediate-full.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Elite Mass — Avancé",
    goal: "muscle", location: "gym", level: "advanced", bodypart: "full",
    description: "Programme avancé avec techniques de périodisation, drop sets et suprasets. 5-6 séances/semaine.",
    image: "images/muscle-gym-advanced-full.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Chest & Shoulders Gym — Débutant",
    goal: "muscle", location: "gym", level: "beginner", bodypart: "chest",
    description: "Développe tes pectoraux avec développé couché, écarté et dips. 3 séances/semaine.",
    image: "images/muscle-gym-beginner-chest.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Chest & Shoulders Gym — Intermédiaire",
    goal: "muscle", location: "gym", level: "intermediate", bodypart: "chest",
    description: "Programme spécialisé pectoraux avec techniques d'intensification. 4 séances/semaine.",
    image: "images/muscle-gym-intermediate-chest.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Chest & Shoulders Gym — Avancé",
    goal: "muscle", location: "gym", level: "advanced", bodypart: "chest",
    description: "Programme avancé pectoraux avec périodisation ondulante et techniques de surcharge.",
    image: "images/muscle-gym-advanced-chest.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Big Arms Gym — Débutant",
    goal: "muscle", location: "gym", level: "beginner", bodypart: "arms",
    description: "Curls, dips, extensions triceps : le programme pour des bras qui s'imposent dès le départ.",
    image: "images/muscle-gym-beginner-arms.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Big Arms Gym — Intermédiaire",
    goal: "muscle", location: "gym", level: "intermediate", bodypart: "arms",
    description: "Spécialisation bras avec supersets biceps/triceps pour un volume maximal.",
    image: "images/muscle-gym-intermediate-arms.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Big Arms Gym — Avancé",
    goal: "muscle", location: "gym", level: "advanced", bodypart: "arms",
    description: "Programme avancé isolation bras avec techniques 21s, drop sets et occlusion.",
    image: "images/muscle-gym-advanced-arms.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "V-Back Gym — Débutant",
    goal: "muscle", location: "gym", level: "beginner", bodypart: "back",
    description: "Tractions assistées, rowing barre, tirage : construis un dos large dès le départ.",
    image: "images/muscle-gym-beginner-back.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "V-Back Gym — Intermédiaire",
    goal: "muscle", location: "gym", level: "intermediate", bodypart: "back",
    description: "Développe un V-taper impressionnant avec des exercices de dos variés et intensifiés.",
    image: "images/muscle-gym-intermediate-back.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "V-Back Gym — Avancé",
    goal: "muscle", location: "gym", level: "advanced", bodypart: "back",
    description: "Programme dos avancé avec techniques de Yates row, pendlay row, et périodisation.",
    image: "images/muscle-gym-advanced-back.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Leg Power Gym — Débutant",
    goal: "muscle", location: "gym", level: "beginner", bodypart: "legs",
    description: "Squat, presse, leg extension : le programme pour des jambes puissantes en salle.",
    image: "images/muscle-gym-beginner-legs.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Leg Power Gym — Intermédiaire",
    goal: "muscle", location: "gym", level: "intermediate", bodypart: "legs",
    description: "Programme jambes intensif avec squats bulgares, soulevé de terre roumain et hack squat.",
    image: "images/muscle-gym-intermediate-legs.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Leg Power Gym — Avancé",
    goal: "muscle", location: "gym", level: "advanced", bodypart: "legs",
    description: "Programme avancé jambes avec 20-rep squats, rest-pause et périodisation par blocs.",
    image: "images/muscle-gym-advanced-legs.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Six Pack Gym — Débutant",
    goal: "muscle", location: "gym", level: "beginner", bodypart: "abs",
    description: "Construis tes abdominaux en salle : cable crunch, relevé de jambes suspendu, planche.",
    image: "images/muscle-gym-beginner-abs.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Six Pack Gym — Intermédiaire",
    goal: "muscle", location: "gym", level: "intermediate", bodypart: "abs",
    description: "Programme abdominaux spécialisé avec exercices lestés pour une sangle en béton.",
    image: "images/muscle-gym-intermediate-abs.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Six Pack Gym — Avancé",
    goal: "muscle", location: "gym", level: "advanced", bodypart: "abs",
    description: "Programme avancé abdos avec dragon flag, human flag progression et ab wheel.",
    image: "images/muscle-gym-advanced-abs.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Upper Pump Gym — Débutant",
    goal: "muscle", location: "gym", level: "beginner", bodypart: "upper",
    description: "Développe le haut du corps en salle : poitrine, dos, épaules, bras en 3 séances.",
    image: "images/muscle-gym-beginner-upper.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Upper Pump Gym — Intermédiaire",
    goal: "muscle", location: "gym", level: "intermediate", bodypart: "upper",
    description: "Programme haut du corps intensif avec split push/pull. 4 séances/semaine.",
    image: "images/muscle-gym-intermediate-upper.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Upper Pump Gym — Avancé",
    goal: "muscle", location: "gym", level: "advanced", bodypart: "upper",
    description: "Programme avancé haut du corps avec clusters, supersets et techniques DTP.",
    image: "images/muscle-gym-advanced-upper.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Lower Strength Gym — Débutant",
    goal: "muscle", location: "gym", level: "beginner", bodypart: "lower",
    description: "Bas du corps complet en salle pour débutants : fessiers, cuisses, mollets, abdos bas.",
    image: "images/muscle-gym-beginner-lower.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Lower Strength Gym — Intermédiaire",
    goal: "muscle", location: "gym", level: "intermediate", bodypart: "lower",
    description: "Programme bas du corps intensif pour développer force et volume. 4 séances/semaine.",
    image: "images/muscle-gym-intermediate-lower.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Lower Strength Gym — Avancé",
    goal: "muscle", location: "gym", level: "advanced", bodypart: "lower",
    description: "Programme avancé bas du corps avec techniques de périodisation et volumes élevés.",
    image: "images/muscle-gym-advanced-lower.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },

  /* ──────────────────────────────────────────
     PERTE DE POIDS — MAISON
  ────────────────────────────────────────── */
  {
    name: "Fat Burn Home — Débutant",
    goal: "loss", location: "home", level: "beginner", bodypart: "full",
    description: "Programme cardio + renforcement à la maison pour brûler les graisses durablement. 3-4 séances/semaine.",
    image: "images/loss-home-beginner-full.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Shred Home — Intermédiaire",
    goal: "loss", location: "home", level: "intermediate", bodypart: "full",
    description: "HIIT et circuit training à domicile pour fondre rapidement tout en préservant le muscle. 4 séances/semaine.",
    image: "images/loss-home-intermediate-full.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Inferno Home — Avancé",
    goal: "loss", location: "home", level: "advanced", bodypart: "full",
    description: "Programme haute intensité pour brûler un maximum de calories à domicile. 5 séances/semaine.",
    image: "images/loss-home-advanced-full.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Lower Burn Home — Débutant",
    goal: "loss", location: "home", level: "beginner", bodypart: "lower",
    description: "Affine jambes et fessiers avec des exercices cardio et renforcement bas du corps à domicile.",
    image: "images/loss-home-beginner-lower.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Lower Burn Home — Intermédiaire",
    goal: "loss", location: "home", level: "intermediate", bodypart: "lower",
    description: "Programme intensif bas du corps perte de poids : HIIT jambes et fessiers à domicile.",
    image: "images/loss-home-intermediate-lower.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Lower Burn Home — Avancé",
    goal: "loss", location: "home", level: "advanced", bodypart: "lower",
    description: "Programme avancé perte de poids bas du corps avec circuits et pliométrie intensive.",
    image: "images/loss-home-advanced-lower.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Core Burn Home — Débutant",
    goal: "loss", location: "home", level: "beginner", bodypart: "abs",
    description: "Brûle les graisses abdominales et tonifie ta sangle grâce à ce programme cardio-abdos.",
    image: "images/loss-home-beginner-abs.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Core Burn Home — Intermédiaire",
    goal: "loss", location: "home", level: "intermediate", bodypart: "abs",
    description: "Perte de masse graisseuse et définition abdominale avec ce programme cardio-core intensif.",
    image: "images/loss-home-intermediate-abs.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Core Burn Home — Avancé",
    goal: "loss", location: "home", level: "advanced", bodypart: "abs",
    description: "Programme avancé de fonte graisseuse abdominale avec entraînements haute intensité.",
    image: "images/loss-home-advanced-abs.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Upper Slim Home — Débutant",
    goal: "loss", location: "home", level: "beginner", bodypart: "upper",
    description: "Affine le haut du corps à domicile avec des exercices cardio et tonification.",
    image: "images/loss-home-beginner-upper.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Upper Slim Home — Intermédiaire",
    goal: "loss", location: "home", level: "intermediate", bodypart: "upper",
    description: "Programme perte de poids haut du corps avec circuits cardio-musculaires.",
    image: "images/loss-home-intermediate-upper.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Upper Slim Home — Avancé",
    goal: "loss", location: "home", level: "advanced", bodypart: "upper",
    description: "Programme avancé perte de poids haut du corps : HIIT, tabata, et cardio intense.",
    image: "images/loss-home-advanced-upper.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },

  /* ──────────────────────────────────────────
     PERTE DE POIDS — SALLE
  ────────────────────────────────────────── */
  {
    name: "Cardio Shred Gym — Débutant",
    goal: "loss", location: "gym", level: "beginner", bodypart: "full",
    description: "Combine cardio machine et musculation légère pour une perte de poids rapide en salle. 3 séances/semaine.",
    image: "images/loss-gym-beginner-full.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "MetaCon Gym — Intermédiaire",
    goal: "loss", location: "gym", level: "intermediate", bodypart: "full",
    description: "Métabolique conditioning : circuits à haute intensité en salle pour brûler un max. 4-5 séances/semaine.",
    image: "images/loss-gym-intermediate-full.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Shred Elite Gym — Avancé",
    goal: "loss", location: "gym", level: "advanced", bodypart: "full",
    description: "Programme de sèche avancé : suprasets, circuits de force et HIIT en salle. 5-6 séances/semaine.",
    image: "images/loss-gym-advanced-full.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Legs & Glutes Burn Gym — Débutant",
    goal: "loss", location: "gym", level: "beginner", bodypart: "lower",
    description: "Affine et tonifie jambes et fessiers en salle avec cardio et musculation ciblée.",
    image: "images/loss-gym-beginner-lower.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Legs & Glutes Burn Gym — Intermédiaire",
    goal: "loss", location: "gym", level: "intermediate", bodypart: "lower",
    description: "Programme intensif perte de poids bas du corps en salle. Circuits et supersets.",
    image: "images/loss-gym-intermediate-lower.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Legs & Glutes Burn Gym — Avancé",
    goal: "loss", location: "gym", level: "advanced", bodypart: "lower",
    description: "Programme avancé perte de poids bas du corps avec techniques métaboliques.",
    image: "images/loss-gym-advanced-lower.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },

  /* ──────────────────────────────────────────
     RENFORCEMENT — MAISON
  ────────────────────────────────────────── */
  {
    name: "Tone & Firm Home — Débutant",
    goal: "strength", location: "home", level: "beginner", bodypart: "full",
    description: "Programme de tonification corpo entier à la maison. Doux mais efficace pour se raffermir. 3 séances/semaine.",
    image: "images/strength-home-beginner-full.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Sculpt Home — Intermédiaire",
    goal: "strength", location: "home", level: "intermediate", bodypart: "full",
    description: "Affermissez et sculptez votre corps entier avec ce programme home fitness complet. 4 séances/semaine.",
    image: "images/strength-home-intermediate-full.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Athletic Body Home — Avancé",
    goal: "strength", location: "home", level: "advanced", bodypart: "full",
    description: "Programme de renforcement athlétique complet à domicile. Haute intensité. 5 séances/semaine.",
    image: "images/strength-home-advanced-full.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Core & Posture Home — Débutant",
    goal: "strength", location: "home", level: "beginner", bodypart: "abs",
    description: "Renforce ta sangle abdominale et améliore ta posture avec ce programme doux à domicile.",
    image: "images/strength-home-beginner-abs.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Core & Posture Home — Intermédiaire",
    goal: "strength", location: "home", level: "intermediate", bodypart: "abs",
    description: "Stabilisation du tronc et renforcement abdominal progressif pour un centre solide.",
    image: "images/strength-home-intermediate-abs.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Core & Posture Home — Avancé",
    goal: "strength", location: "home", level: "advanced", bodypart: "abs",
    description: "Programme avancé renforcement core et gainage avec exercices de stabilité complexes.",
    image: "images/strength-home-advanced-abs.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Lower Tone Home — Débutant",
    goal: "strength", location: "home", level: "beginner", bodypart: "lower",
    description: "Raffermir jambes et fessiers à domicile. Programme tonification bas du corps débutant.",
    image: "images/strength-home-beginner-lower.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Lower Tone Home — Intermédiaire",
    goal: "strength", location: "home", level: "intermediate", bodypart: "lower",
    description: "Tonification et renforcement bas du corps à domicile. Programme progressif intermédiaire.",
    image: "images/strength-home-intermediate-lower.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Upper Tone Home — Débutant",
    goal: "strength", location: "home", level: "beginner", bodypart: "upper",
    description: "Tonification haut du corps à domicile pour débutants. Doux et progressif.",
    image: "images/strength-home-beginner-upper.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Upper Tone Home — Intermédiaire",
    goal: "strength", location: "home", level: "intermediate", bodypart: "upper",
    description: "Raffermir et renforcer le haut du corps à domicile. Programme intermédiaire.",
    image: "images/strength-home-intermediate-upper.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Upper Tone Home — Avancé",
    goal: "strength", location: "home", level: "advanced", bodypart: "upper",
    description: "Programme avancé de tonification haut du corps à domicile avec intensité élevée.",
    image: "images/strength-home-advanced-upper.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },

  /* ──────────────────────────────────────────
     RENFORCEMENT — SALLE
  ────────────────────────────────────────── */
  {
    name: "Functional Strength Gym — Débutant",
    goal: "strength", location: "gym", level: "beginner", bodypart: "full",
    description: "Renforce tout ton corps en salle avec des exercices fonctionnels de base. 3 séances/semaine.",
    image: "images/strength-gym-beginner-full.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Sculpt & Tone Gym — Intermédiaire",
    goal: "strength", location: "gym", level: "intermediate", bodypart: "full",
    description: "Programme de sculpture musculaire en salle : renforcement, définition et esthétique. 4 séances/semaine.",
    image: "images/strength-gym-intermediate-full.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Peak Performance Gym — Avancé",
    goal: "strength", location: "gym", level: "advanced", bodypart: "full",
    description: "Programme de performance physique globale en salle. Force, endurance, agilité. 5-6 séances/semaine.",
    image: "images/strength-gym-advanced-full.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Back & Core Gym — Débutant",
    goal: "strength", location: "gym", level: "beginner", bodypart: "back",
    description: "Renforce le dos et le core en salle. Idéal pour corriger la posture et prévenir les douleurs.",
    image: "images/strength-gym-beginner-back.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Back & Core Gym — Intermédiaire",
    goal: "strength", location: "gym", level: "intermediate", bodypart: "back",
    description: "Programme dos et core intermédiaire pour un renforcement profond et fonctionnel.",
    image: "images/strength-gym-intermediate-back.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Glute & Leg Tone Gym — Débutant",
    goal: "strength", location: "gym", level: "beginner", bodypart: "lower",
    description: "Programme tonification fessiers et jambes en salle. Idéal pour sculpter le bas du corps.",
    image: "images/strength-gym-beginner-lower.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Glute & Leg Tone Gym — Intermédiaire",
    goal: "strength", location: "gym", level: "intermediate", bodypart: "lower",
    description: "Tonification et renforcement bas du corps en salle. Programme 4 séances/semaine.",
    image: "images/strength-gym-intermediate-lower.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },
  {
    name: "Glute & Leg Tone Gym — Avancé",
    goal: "strength", location: "gym", level: "advanced", bodypart: "lower",
    description: "Programme avancé de renforcement et tonification bas du corps en salle.",
    image: "images/strength-gym-advanced-lower.jpg",
    paymentLink: "https://nexfit.gumroad.com"
  },

  /* ──────────────────────────────────────────
     PROGRAMMES ADDITIONNELS (exemple pour
     atteindre une bibliothèque étendue)
     Tu peux continuer à ajouter des objets
     en suivant la même structure.
  ────────────────────────────────────────── */
  // Renforcement salle — parties ciblées
  {
    name: "Shoulder Power Gym — Débutant",
    goal: "strength", location: "gym", level: "beginner", bodypart: "upper",
    description: "Renforce épaules, poitrine et dos en salle. Programme équilibré débutant.",
    image: "images/strength-gym-beginner-upper.jpg",
    paymentLink: "https://gumroad.com/l/exemple"
  },
  {
    name: "Shoulder Power Gym — Intermédiaire",
    goal: "strength", location: "gym", level: "intermediate", bodypart: "upper",
    description: "Programme renforcement haut du corps intermédiaire. Épaules, poitrine, dos, bras.",
    image: "images/strength-gym-intermediate-upper.jpg",
    paymentLink: "https://gumroad.com/l/exemple"
  },
  {
    name: "Shoulder Power Gym — Avancé",
    goal: "strength", location: "gym", level: "advanced", bodypart: "upper",
    description: "Programme avancé renforcement haut du corps en salle avec techniques de surcharge.",
    image: "images/strength-gym-advanced-upper.jpg",
    paymentLink: "https://gumroad.com/l/exemple"
  },

  /* ──────────────────────────────────────────
     🔽 CONTINUE ICI — AJOUTER TES PROGRAMMES
     
     Exemple :
     {
       name:        "Nom de ton programme",
       goal:        "muscle" | "loss" | "strength",
       location:    "home" | "gym",
       level:       "beginner" | "intermediate" | "advanced",
       bodypart:    "chest" | "arms" | "back" | "legs" | "abs"
                    | "lower" | "upper" | "full",
       description: "Description courte affichée sur la page résultat",
       image:       "images/nom-du-fichier.jpg",
       paymentLink: "https://nexfit.gumroad.com"
     },
  ────────────────────────────────────────── */

];


/* ================================================================
   3. MOTEUR DE QUIZ
   
   État de l'application :
     currentQuestion : index de la question affichée (0 à 3)
     answers         : dictionnaire {questionId: valeurChoisie}
================================================================ */
let currentQuestion = 0;
const userAnswers = {}; // { goal: "muscle", location: "gym", ... }

// Raccourcis DOM
const screenHome     = document.getElementById('screen-home');
const screenQuiz     = document.getElementById('screen-quiz');
const screenResult   = document.getElementById('screen-result');
const screenNoResult = document.getElementById('screen-noresult');
const quizContainer  = document.getElementById('quiz-container');
const progressFill   = document.getElementById('progress-fill');
const progressLabel  = document.getElementById('progress-label');
const btnBack        = document.getElementById('btn-back');

/* ---- Afficher un écran et masquer les autres ---- */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.remove('active');
  });
  const target = document.getElementById(id);
  target.classList.add('active');
  // Force reflow pour que l'animation se rejoue
  target.style.animation = 'none';
  target.offsetHeight; // reflow
  target.style.animation = '';
}

/* ---- Lancer le quiz depuis l'accueil ---- */
document.getElementById('btn-start').addEventListener('click', () => {
  currentQuestion = 0;
  Object.keys(userAnswers).forEach(k => delete userAnswers[k]);
  showScreen('screen-quiz');
  renderQuestion();
});

/* ---- Bouton Retour ---- */
btnBack.addEventListener('click', () => {
  if (currentQuestion === 0) {
    showScreen('screen-home');
  } else {
    currentQuestion--;
    renderQuestion();
  }
});

/* ---- Recommencer depuis l'écran "aucun résultat" ---- */
document.getElementById('btn-retry').addEventListener('click', () => {
  currentQuestion = 0;
  Object.keys(userAnswers).forEach(k => delete userAnswers[k]);
  showScreen('screen-quiz');
  renderQuestion();
});

/* ---- Mettre à jour la barre de progression ---- */
function updateProgress() {
  const total    = QUESTIONS.length;
  const current  = currentQuestion + 1;
  const pct      = ((current - 1) / total) * 100;
  progressFill.style.width  = pct + '%';
  progressLabel.textContent = current + ' / ' + total;
  // Masquer le bouton retour sur la 1re question
  btnBack.style.visibility = currentQuestion === 0 ? 'hidden' : 'visible';
}

/* ---- Rendre la question courante ---- */
function renderQuestion() {
  const q = QUESTIONS[currentQuestion];
  updateProgress();

  // Calcul du nombre de colonnes adapté
  const count = q.answers.length;
  let colsClass = 'cols-2';
  if (count >= 7)      colsClass = 'cols-4';
  else if (count >= 4) colsClass = 'cols-3';
  else if (count <= 2) colsClass = 'cols-2';

  // Construction du HTML de la question
  const html = `
    <h2 class="quiz-question">${q.question}</h2>
    <p class="quiz-subtitle">${q.subtitle || ''}</p>
    <div class="answers-grid ${colsClass}" id="answers-grid">
      ${q.answers.map(a => `
        <div class="answer-card ${userAnswers[q.id] === a.value ? 'selected' : ''}"
             data-value="${a.value}">
          <span class="card-emoji">${a.emoji}</span>
          <span class="card-label">${a.label}</span>
          ${a.desc ? `<span class="card-desc">${a.desc}</span>` : ''}
        </div>
      `).join('')}
    </div>
  `;

  // Réinitialise l'animation avant injection
  quizContainer.style.animation = 'none';
  quizContainer.innerHTML = html;
  quizContainer.offsetHeight; // reflow
  quizContainer.style.animation = '';

  // Attacher les événements sur les cartes
  document.querySelectorAll('.answer-card').forEach(card => {
    card.addEventListener('click', () => handleAnswer(q.id, card.dataset.value));
  });
}

/* ---- Gérer la sélection d'une réponse ---- */
function handleAnswer(questionId, value) {
  // Enregistre la réponse
  userAnswers[questionId] = value;

  // Feedback visuel bref avant de passer
  document.querySelectorAll('.answer-card').forEach(c => c.classList.remove('selected'));
  document.querySelector(`[data-value="${value}"]`)?.classList.add('selected');

  // Délai court pour laisser voir la sélection
  setTimeout(() => {
    if (currentQuestion < QUESTIONS.length - 1) {
      currentQuestion++;
      renderQuestion();
    } else {
      // Toutes les réponses données → matching
      finalizeQuiz();
    }
  }, 280);
}


/* ================================================================
   4. MOTEUR DE MATCHING
   
   Stratégie de score :
     - Correspondance exacte sur 4 critères  → score 4
     - Correspondance sur goal+location+level → score 3
     - Correspondance sur goal+location       → score 2 (+ bodypart=full)
     - Correspondance sur goal seul           → score 1
   
   On prend le programme avec le score le plus élevé.
================================================================ */
function matchProgram(answers) {
  let best = null;
  let bestScore = -1;

  programs.forEach(p => {
    let score = 0;

    // Critère 1 : objectif (poids 4)
    if (p.goal === answers.goal) score += 4;

    // Critère 2 : lieu (poids 3)
    if (p.location === answers.location) score += 3;

    // Critère 3 : niveau (poids 2)
    if (p.level === answers.level) score += 2;

    // Critère 4 : partie du corps (poids 1 + bonus si exact)
    if (p.bodypart === answers.bodypart) {
      score += 2; // correspondance exacte
    } else if (p.bodypart === 'full') {
      score += 1; // "corps entier" = acceptable pour tout ciblage
    }

    if (score > bestScore) {
      bestScore = score;
      best = p;
    }
  });

  return best;
}

/* ---- Appel final après toutes les réponses ---- */
function finalizeQuiz() {
  const result = matchProgram(userAnswers);

  if (!result) {
    showScreen('screen-noresult');
    return;
  }

  renderResult(result);
  showScreen('screen-result');
}


/* ================================================================
   5. AFFICHAGE DU RÉSULTAT
================================================================ */
function renderResult(program) {
  const wrapper = document.getElementById('result-wrapper');

  // Libellés lisibles pour les tags
  const goalLabel     = { muscle: 'Prise de muscle', loss: 'Perte de poids', strength: 'Renforcement' };
  const locationLabel = { home: 'Maison', gym: 'Salle' };
  const levelLabel    = { beginner: 'Débutant', intermediate: 'Intermédiaire', advanced: 'Avancé' };
  const bodyLabel     = {
    chest: 'Pectoraux', arms: 'Bras', back: 'Dos', legs: 'Jambes',
    abs: 'Abdominaux', lower: 'Bas du corps', upper: 'Haut du corps', full: 'Corps entier'
  };

  // Image ou placeholder emoji
  const imageBlock = program.image
    ? `<img class="program-card-image" src="${program.image}" alt="${program.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
       <div class="program-card-image-placeholder" style="display:none">💪</div>`
    : `<div class="program-card-image-placeholder">💪</div>`;

  wrapper.innerHTML = `
    <span class="result-eyebrow">Ton programme recommandé</span>
    <h2 class="result-title">C'est fait !<br/>Voici ton programme.</h2>
    <p class="result-subtitle">Basé sur tes réponses, voici le programme le plus adapté à ton profil.</p>

    <div class="program-card">
      ${imageBlock}
      <div class="program-card-body">
        <div class="program-tags">
          <span class="program-tag">${goalLabel[program.goal] || program.goal}</span>
          <span class="program-tag">${locationLabel[program.location] || program.location}</span>
          <span class="program-tag">${levelLabel[program.level] || program.level}</span>
          <span class="program-tag">${bodyLabel[program.bodypart] || program.bodypart}</span>
        </div>
        <h3 class="program-name">${program.name}</h3>
        <p class="program-description">${program.description}</p>
      </div>
    </div>

    <a href="${program.paymentLink}" target="_blank" rel="noopener noreferrer"
       class="btn-primary btn-cta">
      Obtenir mon programme <span class="btn-arrow">→</span>
    </a>

    <button class="btn-secondary" id="btn-restart">Recommencer le quiz</button>
  `;

  // Bouton "recommencer" dans le résultat
  document.getElementById('btn-restart').addEventListener('click', () => {
    currentQuestion = 0;
    Object.keys(userAnswers).forEach(k => delete userAnswers[k]);
    showScreen('screen-quiz');
    renderQuestion();
  });
}
