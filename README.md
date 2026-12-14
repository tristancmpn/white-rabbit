# THE WHITE RABBIT — A little adventure for Leticia

Un mini jeu d'aventure point-and-click romantique, conçu en HTML, CSS et JavaScript natifs.

## Lancer le jeu en local

1. Décompresser le dossier.
2. Ouvrir `index.html` dans un navigateur récent (Chrome, Firefox, Safari ou Edge).
3. Pour un aperçu local plus fiable, lancer un petit serveur depuis ce dossier :

   ```bash
   python3 -m http.server 8000
   ```

   Puis ouvrir http://localhost:8000.

Aucune dépendance, aucun compte et aucun serveur applicatif ne sont nécessaires.

## Publier gratuitement avec GitHub Pages

1. Créer un dépôt GitHub (par exemple `jeu-leticia`).
2. Ajouter tous les fichiers du dossier à la racine du dépôt.
3. Dans **Settings → Pages**, choisir **Deploy from a branch**.
4. Sélectionner la branche `main` et le dossier `/ (root)`, puis enregistrer.
5. GitHub fournira une adresse publique à partager sur WhatsApp.

## Personnalisation

- **Lettre :** modifier le tableau `letter` au début de `script.js`. Conserver les initiales dans cet ordre pour garder l'acrostiche `SUISLELAPIN` (espaces ignorés).
- **Billets :** modifier les intitulés, le texte et les couleurs dans la section `#ticketsReveal` de `index.html` et dans `style.css`.
- **Texte final :** modifier `.final-love` et `.final-signoff` dans `index.html`.
- **Couleurs :** les variables principales se trouvent au début de `style.css`.

## Énigmes et solutions (spoilers)

1. **La pièce de l'horloger :** la note donne 08 h 20. Entrer `0820` sur l'horloge. La clé ouvre l'armoire.
2. **Le journal mystérieux :** le code `GZHHV` utilise l'alphabet miroir (Atbash). Il donne `TASSE`.
3. **Le goûter étrange :** la comptine indique Chat → Lapin → Horloger.

Trois niveaux d'indices progressifs sont disponibles à chaque étape. Les énigmes ne reposent pas sur un compte à rebours.

## Contenu des invitations Disney

Les deux cartes sont des **invitations symboliques** pour deux journées à partager :
- Shanghai Disneyland
- Hong Kong Disneyland

Elles indiquent clairement « Invitation – billet à réserver ». Les motifs QR sont décoratifs et non fonctionnels ; aucune date ni réservation n'est inventée.

## Notes techniques

- Mise en page responsive, pensée d'abord pour les écrans mobiles.
- Interactions accessibles par boutons et zones cliquables.
- Aucun stockage personnel ni collecte de données.
- Les sons sont générés localement par le navigateur et peuvent être coupés.
- Les polices distantes sont une amélioration esthétique ; le jeu reste jouable si elles ne chargent pas.
