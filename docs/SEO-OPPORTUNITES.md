# Opportunités SEO et conformité (rapport séparé, rien n'a été appliqué)

Chaque point demande votre validation. Ils sont classés par impact estimé.

## Conformité (à traiter en priorité)
1. **Mentions légales absentes.** Obligatoires pour un professionnel (LCEN art. 6-III) : nom, SIRET, adresse, hébergeur. L'hébergeur change avec la migration (Hostinger) et doit y figurer.
2. **Politique de confidentialité absente.** Le formulaire collecte nom et téléphone, même si l'envoi passe par le client mail.
3. **Google Fonts chargées depuis les serveurs de Google.** L'adresse IP du visiteur est transmise à Google (risque RGPD reconnu par la jurisprudence allemande). Héberger les polices localement ne changerait pas le rendu.

## SEO local
4. Ajouter des données structurées `LocalBusiness` / `Locksmith` en JSON-LD : nom, téléphone, adresse à Wattignies, zone desservie, horaires 24h/7j, note Google.
5. Ajouter `<link rel="canonical" href="https://jcdserrurier.fr/">`.
6. Ajouter `og:image` (le fichier `opengraph.jpg` existe mais n'est référencé par aucune balise) et `og:url`.
7. Ajouter un `sitemap.xml` et une ligne `Sitemap:` dans `robots.txt`. Aujourd'hui, `/sitemap.xml` renvoie la page d'accueil avec un code 200 (soft 404).
8. Renvoyer un vrai code 404 pour les URL inconnues, au lieu de la page d'accueil en 200.
9. Le contenu est rendu uniquement en JavaScript (SPA). Un pré-rendu statique de `index.html` améliorerait l'indexation par les moteurs autres que Google et par les aperçus de liens.
10. Ajouter des pages dédiées par service (ouverture de porte, cylindre, volet roulant…) et par ville (Lille, Loos, Seclin…) pour se positionner sur les requêtes locales.
11. Ajouter le domaine `www` à la Search Console comme propriété de domaine, si ce n'est pas déjà fait.

## Ergonomie et accessibilité
12. `maximum-scale=1` dans la balise viewport empêche le zoom sur mobile (accessibilité).
13. Le champ « Email » du formulaire n'est pas inclus dans le message généré.
14. Le copyright du pied de page indique 2024.
15. La vidéo principale pèse 32 Mo : elle est chargée en `preload="metadata"` puis lue en autoplay. Une version allégée (H.264 environ 5 Mo et WebM) accélérerait l'affichage sur mobile, mais **remplacer le fichier exige votre accord**.
