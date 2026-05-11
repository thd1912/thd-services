# THD Services — Site vitrine

Site vitrine moderne, premium et éditorial pour **THD Services** (petits travaux & bricolage à domicile, Paris et Île-de-France).

**Tech :** Next.js 14 · React 18 · Tailwind CSS · Framer Motion · next-themes · lucide-react

---

## ✨ Aperçu des fonctionnalités

### Sections
1. **Hero** — Titre animé mot par mot, eyebrow avec ligne décorative, indicateur de défilement
2. **Marquee** — Bandeau défilant infini avec les services
3. **Stats** — 4 compteurs animés au scroll (150+ interventions, 4.9/5, etc.)
4. **Services** — 8 cartes avec effet hover noir/blanc inversé
5. **Process** — Timeline verticale 4 étapes avec ligne qui se trace
6. **Témoignages** — Grille éditoriale asymétrique avec citations en vedette
7. **Tarifs** — 3 forfaits avec offre centrale mise en avant
8. **À propos** — Présentation + 4 valeurs numérotées
9. **FAQ** — Accordéon animé (7 questions)
10. **Contact** — Coordonnées directes + formulaire mailto + carte placeholder

### Éléments transversaux
- **Navbar fixe** avec menu mobile plein écran (animations en cascade)
- **Barre de progression** du défilement en haut
- **Mode sombre** élégant (toggle + détection système)
- **Bouton WhatsApp flottant** qui apparaît après défilement
- **Texture grain** subtile pour donner de la profondeur
- **JSON-LD Schema.org** pour le référencement local
- **SEO local Paris** complet (meta + geo tags + Open Graph)

---

## 🚀 Lancer le projet en local

Prérequis : **Node.js 18.17+** ([télécharger](https://nodejs.org)).

```bash
npm install
npm run dev
```

→ Ouvrir **http://localhost:3000**

Toute modification dans `src/` est rechargée automatiquement.

### Autres commandes

```bash
npm run build   # Construit la version optimisée pour la production
npm start       # Démarre le serveur de production (après npm run build)
npm run lint    # Vérifie la qualité du code
```

---

## 📁 Arborescence

```
thd-services/
├── public/
│   ├── favicon.svg                  Icône monogramme "THD"
│   ├── apple-touch-icon.svg
│   └── og-image.svg                 Image de partage social
├── src/
│   ├── app/
│   │   ├── layout.js                Métadonnées SEO + JSON-LD local Paris
│   │   ├── page.js                  Page d'accueil (assemble les sections)
│   │   └── globals.css              Styles globaux + animations
│   ├── components/
│   │   ├── Navbar.js                Navbar fixe + menu mobile
│   │   ├── ScrollProgress.js        Barre de progression du défilement
│   │   ├── Hero.js                  Hero (titre mot-par-mot)
│   │   ├── Marquee.js               Bandeau défilant infini
│   │   ├── Stats.js                 Compteurs animés
│   │   ├── Services.js              Grille de services
│   │   ├── Process.js               Timeline 4 étapes
│   │   ├── Testimonials.js          Grille éditoriale témoignages
│   │   ├── Pricing.js               Forfaits / tarifs
│   │   ├── About.js                 À propos + valeurs
│   │   ├── FAQ.js                   Accordéon FAQ
│   │   ├── Contact.js               Coordonnées + formulaire
│   │   ├── Footer.js                Footer éditorial
│   │   ├── WhatsAppButton.js        Bouton flottant
│   │   ├── ThemeProvider.js
│   │   ├── ThemeToggle.js
│   │   └── RevealOnScroll.js
│   └── lib/
│       └── site.js                  ⭐ TOUS LES CONTENUS ICI
├── package.json
├── tailwind.config.js
├── next.config.js
├── postcss.config.js
├── jsconfig.json
└── README.md
```

---

## ✏️ Modifier les textes — Un seul fichier : `src/lib/site.js`

C'est **le** fichier à connaître. Tout est regroupé dedans : nom, coordonnées, services, tarifs, témoignages, FAQ, etc. Ouvrez-le, modifiez, sauvegardez, la page se recharge automatiquement.

### Modifier vos coordonnées
```js
phone: '+33 6 12 34 56 78',         // ← votre vrai numéro
phoneDisplay: '06 12 34 56 78',     // ← affiché à l'écran
email: 'votre@email.fr',
whatsapp: '33612345678',             // ← sans + et sans espaces
```

### Ajouter un témoignage
```js
// Dans le tableau testimonials
{
  quote: 'Texte du témoignage...',
  name: 'Prénom L.',
  location: 'Paris 11ᵉ',
  service: 'Type d\'intervention',
  rating: 5,
  highlight: false,   // true = affichage en grand format
},
```

### Modifier un tarif
```js
// Dans le tableau pricing
{
  name: 'Demi-journée',
  price: '160',
  unit: '€',
  period: '4 heures',
  description: '...',
  features: ['...', '...'],
  cta: 'Réserver',
  featured: true,   // true = met en avant cette carte
},
```

### Ajouter / modifier une question FAQ
```js
// Dans le tableau faq
{
  question: 'Votre nouvelle question ?',
  answer: 'Votre réponse...',
},
```

### Changer le titre du hero
Le titre est découpé en mots pour l'animation. Préfixer un mot par `italic:` pour l'afficher en italique :
```js
titleWords: [
  'Petits travaux',
  '&',
  'montage de meubles',
  'italic:à domicile.',
],
```

### Changer une icône de service
Mettez le nom exact (PascalCase) depuis [lucide.dev/icons](https://lucide.dev/icons) :
```js
{ icon: 'Lightbulb', title: 'Électricité légère', description: '...' }
```

---

## 📍 Ajouter Google Maps

Dans `src/components/Contact.js`, repérez le bloc avec `// Pour intégrer Google Maps : voir le README` et remplacez le `<div>` contenant la grille décorative par :

```jsx
<iframe
  src="COLLEZ_ICI_LE_LIEN_GENERE_PAR_GOOGLE"
  className="w-full h-64 border-0"
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  title="Zone d'intervention"
/>
```

Pour obtenir le lien : sur [maps.google.com](https://maps.google.com), recherchez votre zone, cliquez sur **Partager > Intégrer une carte > Copier le HTML**, puis copiez la valeur du `src=...`.

---

## 📨 Activer un vrai envoi de formulaire

Par défaut le formulaire ouvre le client mail (`mailto:`). Pour un envoi serveur :

### Option simple — Formspree
1. Compte gratuit sur [formspree.io](https://formspree.io)
2. Récupérez l'URL du formulaire
3. Dans `src/components/Contact.js`, remplacez la fonction `onSubmit` par un `fetch` vers cette URL.

### Option avancée — Route API Next.js + Resend
Plus technique. Demandez de l'aide à un développeur ou à Claude pour la mise en place.

---

## 🌐 Mettre en ligne (gratuit, ~3 min)

**Option recommandée : Vercel** (créateur de Next.js, gratuit pour un site vitrine)

```bash
git init && git add . && git commit -m "Initial"
git remote add origin https://github.com/VOTRE_NOM/thd-services.git
git push -u origin main
```

Puis sur [vercel.com](https://vercel.com) → **Add New > Project** → sélectionnez le repo → **Deploy**. Le site est en ligne en 1 min sur une URL `thd-services.vercel.app`.

Pour utiliser `thd-services.fr`, ajoutez le domaine dans **Project Settings > Domains** et suivez les instructions DNS.

### Autres hébergeurs
- **Netlify** (gratuit, processus quasi identique)
- **Cloudflare Pages** (gratuit, très rapide)
- **OVH / Infomaniak** (hébergement Node.js classique, plus de configuration)

### Après la mise en ligne
1. Mettre à jour `site.seo.url` dans `src/lib/site.js` avec votre vraie URL.
2. Ajouter le site sur [Google Search Console](https://search.google.com/search-console).
3. **Important :** créer une fiche **Google Business Profile** ([business.google.com](https://business.google.com)) — indispensable pour apparaître dans les résultats locaux de Paris.

---

## 🎨 Personnaliser le design

### Couleurs
Dans `src/app/globals.css`, les variables CSS définissent toute la palette :
```css
:root {
  --bg: #fafaf9;     /* Fond clair */
  --fg: #0a0a0a;     /* Texte / éléments noirs */
}
.dark {
  --bg: #0a0a0a;
  --fg: #fafaf9;
}
```

### Polices
Dans `src/app/layout.js`, remplacez `Fraunces` et `DM_Sans` par d'autres polices Google (`Playfair_Display`, `Manrope`, etc.). Voir [fonts.google.com](https://fonts.google.com).

### Vitesse du marquee
Dans `src/app/globals.css`, modifiez la durée :
```css
.marquee-track {
  animation: marquee 40s linear infinite;  /* ← changez 40s */
}
```

---

## 🧰 Dépannage

- **`npm install` échoue ?** → Vérifiez `node --version` ≥ 18.17.0
- **Le mode sombre ne marche pas ?** → `darkMode: 'class'` doit être dans `tailwind.config.js`
- **Une icône n'apparaît pas ?** → Le nom dans `site.js` doit correspondre exactement à [lucide.dev/icons](https://lucide.dev/icons) (PascalCase)
- **Le build échoue ?** → Supprimez `.next/` et `node_modules/`, puis relancez `npm install`

---

## 📄 Licence

Code propriétaire — THD Services.
