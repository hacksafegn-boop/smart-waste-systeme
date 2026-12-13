# ♻️ Smart Waste System — Conakry

Système intelligent de gestion des déchets pour la ville de Conakry, Guinée.
Développé pour le concours **ANSUTEN 2025**.

---

## 🚀 Déploiement Vercel (3 étapes)

### Étape 1 — Mettre le projet sur GitHub

```bash
git init
git add .
git commit -m "feat: Smart Waste System v1.0 — ANSUTEN"
git branch -M main
git remote add origin https://github.com/TON_USERNAME/smart-waste-conakry.git
git push -u origin main
```

### Étape 2 — Connecter à Vercel

1. Va sur **https://vercel.com** → Connexion avec GitHub
2. Clique **"Add New Project"**
3. Importe ton repo `smart-waste-conakry`
4. Vercel détecte automatiquement **Vite + React**
5. Clique **"Deploy"** → ✅ Terminé !

### Étape 3 — URL automatique

Vercel te donne une URL du type :
```
https://smart-waste-conakry.vercel.app
```

---

## 💻 Lancement en local

```bash
npm install
npm run dev
```
Ouvre http://localhost:5173

---

## 📦 Build de production

```bash
npm run build
npm run preview
```

---

## 🧰 Technologies

| Couche | Technologie |
|--------|-------------|
| Frontend | React 18 + Vite 5 |
| Style | CSS-in-JS (inline) |
| Carte | SVG natif (sans dépendance externe) |
| Déploiement | Vercel (gratuit) |

---

## 📱 Fonctionnalités MVP

- 🗺️ Carte live de Conakry (15 quartiers)
- 📍 Signalement citoyen avec GPS simulé
- 🚛 Dispatch camions en temps réel
- 📊 Dashboard mairie
- 🔔 Notifications live
- 📱 100% responsive mobile + PC

---

## 🏆 ANSUTEN 2025 — Guinée

Développé par : [ABDOULAYESANOUSYBALDE]
École : [ESMT]
Catégorie : Innovation numérique / Smart City
