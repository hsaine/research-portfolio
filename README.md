# Portfolio d’Ayoub Hsaine

Cette V1 contient l’accueil en anglais, avec l’illustration de la chaise en trois représentations. Le portrait est vide. Research, Publications, Teaching, Activities & Training et Contact sont déjà présents dans le menu. Les futures pages seront ajoutées au fur et à mesure.

## Travailler avec Astro

Avec Node.js 24.12 ou plus récent et Corepack, exécute ces commandes dans le terminal intégré de VS Code, depuis le dossier du projet. La première installation de Yarn et des dépendances utilise Internet.

```bash
corepack enable
yarn install
yarn dev
```

Ouvre l’adresse locale affichée dans le terminal, généralement `http://localhost:4321/`. Tu peux garder VS Code et le navigateur côte à côte : l’aperçu se recharge quand tu enregistres une modification. Aux sessions suivantes, `yarn dev` suffit. Si ton installation de Node fournit Corepack mais pas la commande `yarn`, tu peux aussi lancer `corepack yarn install` puis `corepack yarn dev`.

## Ajouter ton portrait et tes CV

Avec Astro, dépose tes fichiers sous les noms suivants, puis recharge la page d’accueil.

| Élément | Emplacement dans le projet |
| --- | --- |
| Portrait, format JPEG | `public/images/portrait.jpg` |
| CV anglais | `public/cv/CV-Ayoub-Hsaine-EN.pdf` |
| CV français | `public/cv/CV-Ayoub-Hsaine-FR.pdf` |

Chaque bouton de CV devient actif dès que son PDF est présent. Tu peux ensuite remplacer le document en gardant son nom. Pour ton portrait, choisis si possible une photo verticale, avec le visage au centre.

**Autre nom, lien externe ou aperçu par double-clic** : ouvre `public/profil.js`. Les champs `portrait`, `cvEn` et `cvFr` acceptent un chemin relatif au dossier `public` ou un lien HTTPS. Des exemples sont indiqués à côté de chaque champ. Renseigne uniquement les fichiers disponibles. Pour un lien externe, le navigateur peut ouvrir le PDF dans un onglet.

## Modifier l’accueil

| À modifier | Fichier |
| --- | --- |
| Nom, affiliation, bio, intitulés du menu et texte des boutons | `public/apercu.html` |
| Chemins personnalisés du portrait et des PDF, lien vers ton parcours d’ingénieur | `public/profil.js` |
| Couleurs, tailles des caractères, espacements et affichage mobile | `public/styles/accueil.css` |
| Illustration principale | `public/images/perception-chair.webp` |

Le lien **Engineering portfolio · 2019–2024** ouvre ton site actuel à l’adresse `https://hsaine.github.io/`. Le jour où le nouveau portfolio occupera cette adresse, indique dans `profil.js` l’adresse réelle de l’ancien site, par exemple `./engineering/` si tu l’as déplacé dans ce sous-dossier.

## Vérifier la version à publier

```bash
yarn build
yarn preview
```

La commande de compilation génère le site statique dans `dist/`. Ce projet local ne contient aucune configuration de publication automatique.
