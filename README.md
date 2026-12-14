# The White Rabbit

Petit jeu point-and-click d'anniversaire (HTML, CSS, JavaScript, sans dépendance).
En ligne : https://tristancmpn.github.io/white-rabbit/

## Lancer en local

```bash
python3 -m http.server 8765
```

Puis ouvrir http://localhost:8765 (ou, sur un téléphone du même Wi-Fi, `http://<IP-du-Mac>:8765`).

## Publier

Le dépôt est servi par GitHub Pages depuis la branche `main` (dossier racine).
Chaque `git push` met le site à jour en une minute environ.

## Personnaliser (dans `script.js`, tout en haut)

- `LETTER` : la lettre. Les premières lettres des lignes forment **SUIS LE LAPIN** : garde cet ordre.
  Remplace les passages entre `[crochets]` (ils apparaissent surlignés en rose tant qu'ils ne sont pas remplacés).
- `SIGNATURE` : la signature de la lettre.
- `LOVE_LIST` : la liste « ce que j'aime chez toi » qui s'ouvre depuis le lien de la lettre.
- `TICKETS` et `HOLDER` : textes des deux invitations (Shanghai / Hong Kong).
- Le message final est dans `index.html` (`.final-signoff`).

## Raccourcis de test

Ajouter à l'adresse : `#test-scene-1`, `#test-scene-2`, `#test-scene-3` ou `#test-final`.
La progression est sauvegardée dans le navigateur ; le bouton ↺ remet tout à zéro.

## Solutions (spoilers)

0. **La lettre** : après « J'ai terminé ma lecture », le lapin apparaît. Le toucher, puis donner le mot de passe **SUIS LE LAPIN** (l'acrostiche ; espaces, accents et majuscules ignorés).
1. **La pièce de l'horloger** : tiroir de la table → lentille. Lentille sur le tableau → la montre du lapin indique 6 h.
   Régler l'horloge sur 6 h 00 → clé. Clé sur l'armoire → journal + sucre → suivre le lapin.
2. **Le bureau des mystères** (Gravity Falls) : le journal est écrit en symboles.
   Correspondances : coin déchiré (D, E, R), livre ATLAS sur l'étagère (A, T, L), article GNOME sur le liège (G, N), le I se déduit.
   Message : DERRIÈRE LE TRIANGLE → toucher le tableau triangulaire.
3. **Le goûter étrange** (Alice + BoJack) : réunir les 4 cartons : table (Lapin), tableau au sourire (Chat), télé « Horsin' Around » (Cheval), sucre dans la théière (Loir).
   Plan de table : Chat 1 · Loir 2 · Lapin 3 · Cheval 4.
4. **Fin** : une enveloppe, deux invitations symboliques (billets à réserver, aucune date, QR décoratif).

Les indices sont désactivés (bloc `hint-block` masqué dans `index.html`, retirer `hidden` pour les remettre).

Après une modification, incrémenter `?v=` sur `style.css` et `script.js` dans `index.html` pour éviter que les téléphones gardent l'ancienne version en cache.
