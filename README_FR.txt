PORTFOLIO D'ANIMATION — GUIDE RAPIDE
=====================================

Ce site est un modèle statique en HTML, CSS et JavaScript.
Il ne nécessite ni abonnement, ni constructeur de site, ni logiciel payant.
Les illustrations présentes sont des visuels de démonstration à remplacer.

1. OUVRIR LE SITE
-----------------
- Décompresse le dossier portfolio_animation.
- Ouvre index.html dans ton navigateur.
- Pour un test simple, tu n'as rien d'autre à installer.

2. PERSONNALISER LES TEXTES
---------------------------
Ouvre les fichiers .html avec un éditeur de texte ou Visual Studio Code.
Remplace :
- « Sarah Renault » par ton nom ;
- « votre.email@exemple.com » par ton adresse ;
- les titres, descriptions, années, durées, rôles et crédits par tes informations ;
- les liens YouTube/Vimeo par les liens réels de tes films.

Les pages sont :
- index.html : accueil
- films.html : films
- dessins.html : galerie de dessins et recherches
- projet.html : projet en cours
- contact.html : bio, compétences, contact et CV

3. REMPLACER LES IMAGES
-----------------------
Les images sont référencées dans les pages HTML et stockées dans :
assets/images/

Pour garder les choses simples :
- exporte tes images en JPG ou WebP ;
- donne-leur des noms simples, sans accents ni espaces ;
- copie-les dans assets/images ;
- remplace le chemin de l'image dans la balise <img> concernée.

Exemple :
<img src="assets/images/mon-dessin.jpg" alt="Décor au pastel">

Garde des images optimisées pour le web (souvent 1500 à 2200 px de large suffisent).
N'envoie pas tes scans TIFF originaux de 25 Mo sur le site.

4. AJOUTER TON CV
-----------------
Copie ton CV PDF dans le dossier assets et nomme-le CV.pdf.
Le lien de téléchargement de la page contact.html est déjà prévu.

5. CHANGER LES COULEURS ET LES POLICES
--------------------------------------
Ouvre assets/css/style.css.
Tout en haut, tu trouveras les variables de couleurs :
--paper : fond papier
--ink : texte
--green : vert profond
--red : accent terre cuite

Modifie les valeurs hexadécimales pour ajuster la palette.
Les polices Google Fonts sont chargées en ligne ; si tu préfères un site sans dépendance externe,
supprime la ligne @import et les polices de secours (Georgia/Arial) prendront le relais.

6. PUBLIER GRATUITEMENT
-----------------------
Option conseillée : GitHub Pages (site statique).
1. Crée un compte gratuit sur https://github.com/
2. Crée un nouveau dépôt public, par exemple « portfolio ».
3. Envoie tous les fichiers et dossiers du site dans le dépôt, en conservant leur structure.
4. Dans le dépôt, ouvre Settings > Pages.
5. Dans « Build and deployment », choisis « Deploy from a branch ».
6. Sélectionne la branche main et le dossier /(root), puis enregistre.
7. Attends le déploiement. GitHub affichera l'adresse publique du site dans la section Pages.

Le site n'a pas de formulaire de contact avec envoi automatique : le bouton e-mail ouvre le logiciel
de messagerie du visiteur. Cela évite d'avoir besoin d'un service supplémentaire.

7. AVANT DE PARTAGER LE LIEN
----------------------------
- Vérifie toutes les pages sur ordinateur et téléphone.
- Remplace les images de démonstration : ne publie pas le site avec les visuels provisoires.
- Vérifie que les vidéos sont accessibles aux personnes qui ont le lien.
- Vérifie les liens du menu, l'e-mail et le CV.
- Évite d'inclure des informations privées que tu ne veux pas rendre publiques.

Le modèle est fourni comme point de départ : ajuste les textes, images, crédits et sections à ton parcours.
