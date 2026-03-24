# NextFit — Site de programmes de musculation

Site web complet prêt pour GitHub Pages.

## 🚀 Déploiement sur GitHub Pages

1. Crée un dépôt GitHub (ex: `nextfit-site`)
2. Upload tous les fichiers de ce dossier
3. Va dans **Settings → Pages → Source → main branch**
4. Ton site sera disponible à `https://nexfit.gumroad.com

## 📁 Structure du projet

```
nextfit-site/
├── index.html     → Structure HTML du site
├── style.css      → Tout le design (thème sombre, responsive)
├── script.js      → Quiz, bibliothèque de programmes, logique de matching
├── README.md      → Ce fichier
└── images/        → Tes images de programmes
    ├── muscle-gym-beginner-full.jpg
    ├── loss-home-intermediate-full.jpg
    └── ...
```

## 🖼️ Ajouter des images

Nomme tes images selon la convention :
`{goal}-{location}-{level}-{bodypart}.jpg`

Exemples :
- `muscle-gym-beginner-full.jpg`
- `loss-home-intermediate-abs.jpg`
- `strength-gym-advanced-upper.jpg`

Place-les dans le dossier `/images/`.

## ➕ Ajouter un programme

Dans `script.js`, trouve le tableau `programs` et ajoute un objet :

```javascript
{
  name:        "Nom de ton programme",
  goal:        "muscle",        // "muscle" | "loss" | "strength"
  location:    "gym",           // "home" | "gym"
  level:       "beginner",      // "beginner" | "intermediate" | "advanced"
  bodypart:    "full",          // "chest" | "arms" | "back" | "legs"
                                // "abs" | "lower" | "upper" | "full"
  description: "Description courte du programme",
  image:       "images/mon-programme.jpg",
  paymentLink: "https://gumroad.com/l/mon-lien"
},
```

## 🔗 Liens de paiement

Remplace `"https://gumroad.com/l/exemple"` par tes vrais liens Gumroad dans chaque programme.

## 🎨 Modifier les couleurs

Dans `style.css`, modifie les variables CSS :

```css
:root {
  --accent:   #ff5a1f;   /* couleur principale orange */
  --bg:       #0d0d0d;   /* fond noir */
}
```
