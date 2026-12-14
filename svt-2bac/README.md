# 🧬 SVT 2BAC — Le tableau blanc interactif

Trois chapitres du programme **2BAC SVT / SM** résumés en style *tableau blanc manuscrit*,
avec animations, schémas interactifs, glossaire et QCM corrigés.

| Chapitre | Contenu |
|---|---|
| **01 · Méiose & brassages** | reproduction sexuée, phases de la méiose, brassage inter/intrachromosomique, fécondation, gamétogenèse, anomalies |
| **02 · Monohybridisme** | vocabulaire, dominance totale, interprétation chromosomique, échiquier, test-cross, codominance, méthode BAC |
| **03 · Génétique humaine** | arbres généalogiques, transmission autosomique et liée au sexe, caryotype, anomalies chromosomiques, électrophorèse, diagnostic prénatal |

Les cours s'appuient sur les vidéos :

- [Transmission de l'information génétique par la reproduction sexuée](https://www.youtube.com/watch?v=MHVZb45eLRs)
- [Les lois statistiques de l'hérédité — monohybridisme](https://www.youtube.com/watch?v=TmJrEWcviT8)
- [La génétique humaine — arbres, anomalies chromosomiques, électrophorèse](https://www.youtube.com/watch?v=Ax9v65dWw-o)

---

## ▶ Lancer le site en local

```powershell
cd "$env:USERPROFILE\Desktop\svt-2bac"
python -m pip install -r requirements.txt
python app.py
```

Puis ouvrir **http://127.0.0.1:5000**

> `start.bat` reste un simple raccourci Windows pour le développement local.
> Il n'est **pas** utilisé en production : Railway lance l'application avec Gunicorn.

---

## 🚀 Déployer sur Railway

Le projet est prêt pour Railway : Flask + Gunicorn, port dynamique et volume de données.

### 1. Mettre le projet sur GitHub

```powershell
cd "$env:USERPROFILE\Desktop\svt-2bac"
git init
git add .
git commit -m "SVT 2BAC - trois chapitres"
git branch -M main
git remote add origin https://github.com/TON_COMPTE/svt-2bac.git
git push -u origin main
```

### 2. Créer le projet Railway

1. Va sur [railway.app](https://railway.app) → **New Project** → **Deploy from GitHub repo**.
2. Choisis le dépôt `svt-2bac`.
3. Railway détecte Python, installe `requirements.txt` et exécute le `Procfile` :
   `gunicorn app:app --bind 0.0.0.0:$PORT`.

### 3. Ajouter le volume pour les scores

Le système de fichiers de Railway est éphémère : sans volume, `progress.json` est perdu à chaque redéploiement.

1. Dans le service → **Settings** → **Volumes** → **Add Volume**.
2. Point de montage : **`/data`**.
3. Dans **Variables**, ajoute :
   - `DATA_DIR` = `/data`
   - `FLASK_DEBUG` = `0`
4. Redéploie le service.

### 4. Obtenir l'URL publique

Dans **Settings** → **Networking** → **Generate Domain**.
Railway fournit une adresse du type `https://svt-2bac-production.up.railway.app`.

### Déploiement en ligne de commande (optionnel)

```powershell
npm install -g @railway/cli
railway login
railway init
railway up
railway variables --set DATA_DIR=/data
railway domain
```

> Le volume `/data` se configure aussi depuis le tableau de bord Railway.
> Vérifie le déploiement avec `GET /healthz` : `{"ok": true, "lessons": 3}`.

---

## ✨ Ce qu'il y a dedans

- **Style tableau blanc** : grille de cahier, polices manuscrites, scotch, punaises, surligneurs.
- **Animations** : apparition au défilement, tracés SVG « dessinés à la main », schéma de méiose animé, confettis.
- **Échiquier de croisement interactif** : change les génotypes des parents, les proportions se recalculent.
- **Généalogie interactive** : deux arbres (autosomique récessive et X récessive), clic sur chaque individu, affichage des génotypes.
- **Laboratoire caryotype** : 46,XX · 46,XY · trisomie 21 · Turner · Klinefelter, paires anormales surlignées.
- **Gel d'électrophorèse** : lecture des allèles A/S de la drépanocytose, interprétation des bandes.
- **QCM** de 8 questions par chapitre, correction expliquée, score sauvegardé côté serveur.
- **Recherche** instantanée dans le glossaire et les sections.
- **Impression** : bouton « Imprimer » sur chaque cours (QCM et sommaire masqués).
- **Responsive** et respect de `prefers-reduced-motion`.

---

## 🗂 Structure

```
svt-2bac/
├── app.py                  # serveur Flask + API (quiz, scores, recherche)
├── content.py              # leçons, glossaire, questions des QCM
├── requirements.txt        # Flask + Gunicorn (hors Windows)
├── Procfile                # commande de démarrage Railway
├── railway.json            # healthcheck et redémarrage Railway
├── start.bat               # raccourci local Windows (optionnel)
├── data/
│   └── progress.json       # créé au premier QCM terminé (ou volume Railway)
├── templates/
│   ├── base.html
│   ├── index.html
│   ├── meiose.html
│   ├── monohybridisme.html
│   ├── genetique_humaine.html
│   └── 404.html
└── static/
    ├── css/style.css
    └── js/
        ├── app.js          # menu, apparitions, sommaire, confettis
        ├── meiosis.js      # animation des étapes de la méiose
        ├── punnett.js      # échiquier interactif
        ├── genetique.js    # arbres, caryotype, électrophorèse
        └── quiz.js         # moteur de QCM
```

### API

| Route | Rôle |
|---|---|
| `GET /api/quiz/<slug>` | questions du QCM (`meiose`, `monohybridisme`, `genetique-humaine`) |
| `POST /api/score` | enregistre `{slug, score, total}` |
| `GET /api/progress` | meilleurs scores |
| `GET /api/search?q=...` | recherche dans le glossaire et les sections |
| `GET /healthz` | vérification de santé pour Railway |

---

## ✍️ Personnaliser

- **Texte des cours** : dans `templates/meiose.html`, `templates/monohybridisme.html` et `templates/genetique_humaine.html`.
- **QCM / glossaire** : dans `content.py`.
- **Couleurs et polices** : variables en haut de `static/css/style.css`.
- **Ajouter un chapitre** : ajouter l'entrée dans `LESSONS` (avec `template`), créer le template, puis ajouter le QCM dans `QUIZZES`.

---

## ⚠️ Note

Les résumés sont pédagogiques et simplifient volontairement certains points
(ex. codominance ABO limitée aux allèles A et B). Ils ne remplacent pas le cours officiel
ni les exercices du manuel. Vérifie toujours la notation attendue par ton professeur.
