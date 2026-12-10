# Sauvegarde de l'ancien site Squarespace (copie du 10 décembre 2026)

Tous les textes de l'ancien site ont été repris mot pour mot dans les fichiers du nouveau site.
Les photos sont listées dans `images-a-telecharger.tsv` (chemin dans le nouveau site → adresse d'origine sur Squarespace)
et se téléchargent avec `telecharger-images.sh` ou l'action GitHub « Importer les photos de Squarespace ».

**À faire avant de résilier Squarespace :** vérifier que le dossier `assets/images/` contient bien toutes les photos.

## Correspondance des adresses (redirections automatiques)

| Ancienne adresse | Nouvelle adresse | Fichier |
|---|---|---|
| /home | / | index.html |
| /parcours | /parcours/ (« Mon cheminement ») | parcours.md |
| /parcours-1 | /parcours/qui-suis-je/ | qui-suis-je.md |
| /diplme-2 et /travaux-1 | /travaux/diplome/ | travaux/diplome.md |
| /mmoire | /travaux/memoire/ | travaux/memoire.md |
| /galeries-mosaque | /galerie/ | galerie.html |
| /bangkok-1 | /galerie/bangkok/ | _galeries/bangkok.md |
| /mmoire-galerie | /galerie/nanterre/ | _galeries/nanterre.md |
| /nouvelle-page | /galerie/un-art-cache-dans-l-autre/ | _galeries/un-art-cache-dans-l-autre.md |
| /photographier-paris-galerie | /galerie/photographier-paris/ | _galeries/photographier-paris.md |
| /contact-1 | /contact/ | contact.md |
| (fil Instagram de l'accueil) | Actualités de l'accueil + /journal/ | _posts/ |

## Ce qui n'a pas été repris

- La carte Google Maps des pages Bangkok et Mémoire galerie.
- Les images techniques de mise en page de Squarespace (« Vide.png », « Texte galerie modèle.png »).
- L'image d'accueil « 20042019-_A7_5146.jpg » : son adresse n'était pas lisible. La couverture de la série sur la Loire la remplace.
- Les légendes Instagram complètes : seul le début était affiché sur l'ancien site. Les articles du Journal renvoient vers Instagram.
- Les séries « Reconductions » et « Figer un paysage liquide ? » n'avaient pas de page : elles n'ont que leur photo de couverture.

## Le jour du lancement sur williambrindel.com

1. Déplacer `sauvegarde/lancement/CNAME` à la racine du site.
2. Dans `_config.yml`, passer `apercu: true` à `apercu: false`.
3. Modifier le DNS chez Squarespace (enregistrements A et CNAME de GitHub Pages).
