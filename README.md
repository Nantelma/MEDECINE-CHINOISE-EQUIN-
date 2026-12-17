# Acupression et acupuncture équines MTC : prototype

Application web statique (un seul fichier `index.html`, sans serveur) : recherche par symptôme ou pathologie, points par méridien, syndromes MTC.

## Publier sur GitHub Pages
1. Créez le dépôt et téléversez tout le contenu de ce dossier à la racine.
2. Settings > Pages > Source : branche `main`, dossier `/ (root)`.
3. L'application sera à `https://<utilisateur>.github.io/<depot>/`.

## Données (`data/`)
- `donnees_completes.json` : base complète, identique à celle de l'application.
- `donnees.sql` : schéma et insertions (SQLite ou PostgreSQL).
- Fichiers CSV : points, pathologies, syndromes, symptômes, signes, relations, protocoles.

## État des données
- 381 points, dont beaucoup de fiches incomplètes (marquées « À compléter »).
- Les localisations et indications viennent d'éditions de manuels qui divergent ; les divergences sont notées par fiche.
- Les liens pathologie-syndrome et les règles d'acupression (niveau, geste, durée) ne sont **pas validés** par un vétérinaire acupuncteur.
- Ne remplace pas l'avis d'un vétérinaire. Colique, fièvre, convulsions : appeler le vétérinaire.

## Droits
- Aucune planche ni image tierce n'est incluse.
- Les données sont reformulées à partir de sources publiées (voir le champ source de chaque fiche). Avant de rendre le dépôt public, vérifiez les droits de ces sources et choisissez une licence (`LICENSE`).
- Voir `cahier_des_charges_planches.md` pour les planches anatomiques originales.
