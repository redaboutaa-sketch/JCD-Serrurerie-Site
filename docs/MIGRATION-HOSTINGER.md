# JCD Serrurier : migration de Replit vers le VPS Hostinger

État au 2026-12-12 17:52 UTC : **production en service sur le VPS** (`jcd-prod-web`), à la suite d'une bascule anticipée et non planifiée.
L'enregistrement A `@` a été modifié vers `76.13.44.177` au lieu de créer `validation`. Le site a été indisponible (erreur de certificat et 404) entre la propagation DNS et 17:52 UTC, puis la production a été démarrée avec accord du propriétaire. Recette de production : 0 pixel de différence sur les trois formats.
Replit reste publié pour permettre un retour (§7). Le TXT `replit-verify` est conservé. L'enregistrement `validation` n'existe toujours pas.
Branche : `migration/hostinger-vps`.

## 1. Synthèse

| Élément | Constat |
|---|---|
| Type de site | SPA React 19 + Vite 7 + Tailwind 4 + framer-motion, **100 % statique** (une seule page `/` avec des ancres) |
| Backend | `artifacts/api-server` (Express) n'expose que `GET /api/healthz` → remplacé par une réponse nginx identique (`{"status":"ok"}`) |
| Base de données | **Aucune.** `lib/db` est le modèle Replit avec un schéma vide (commenté). Aucune table et aucune donnée à migrer |
| Replit App Storage / Object Storage | **Non utilisé** |
| Formulaire de contact | Côté client uniquement : ouvre le client mail du visiteur (`mailto:jcd.serrurier@gmail.com`). **Pas de SMTP, pas de secret, pas d'envoi serveur** |
| Variables d'environnement | Aucune au runtime. `PORT` et `BASE_PATH` (build uniquement) ont désormais des valeurs par défaut |
| Analytics / Maps / tracking | Aucun. Services tiers : Google Fonts, lien WhatsApp `wa.me`, lien vers les avis Google |
| Dépendances Replit | Plugins Vite `@replit/*` (outils de dev) : désormais inactifs hors Replit. `.replit`, `.replitignore` et `replit.md` sont conservés pour l'historique mais inutilisés |
| Médias | Tous présents dans Git, sans LFS (voir §3) |
| Fidélité | Le build Hostinger produit des fichiers **identiques octet par octet** à ceux servis par Replit (même `index.html`, mêmes `index-bIfHiibD.js` et `index-DABQEKux.css`, même SHA-256 pour toutes les images et vidéos) |

## 2. Architecture sur le VPS

```
Internet ─▶ Traefik (partagé, :80/:443, Let's Encrypt TLS-ALPN) ─▶ réseau traefik-public ─▶ jcd-<env>-web (nginx:stable-alpine, :8080 interne)
```

- Image `jcd-serrurier-web:<git-sha>` construite en deux étapes par le `Dockerfile` : build Node 24/pnpm sur Debian, puis nginx.
- **Aucun port publié sur l'hôte, aucun réseau, volume ou sous-réseau créé.** Le conteneur rejoint seulement `traefik-public`.
- Traefik est configuré par labels Docker : **aucun fichier de `/opt/traefik` n'a été modifié et Traefik n'a pas été redémarré.**
- Conteneur durci : système de fichiers en lecture seule, `mem_limit 128m`, `cpus 0.5`, `restart: unless-stopped`, healthcheck sur `/api/healthz`. Consommation mesurée : environ 8 Mio de RAM.
- Noms réservés : conteneurs `jcd-preprod-web` et `jcd-prod-web`, projets compose `jcd-preprod` et `jcd-prod`, routeurs et middlewares Traefik `jcd-preprod*` et `jcd-prod*`.
- Coordination : les opérations `docker compose` passent par `flock /run/lock/vps-shared-infra.lock`, le verrou partagé avec les migrations SONKO et Expresso Pizza.

| Fichier | Rôle |
|---|---|
| `Dockerfile`, `.dockerignore` | Construction de l'image |
| `deploy/nginx.conf` | Fallback SPA (comme Replit), cache long sur `/assets/`, requêtes Range vidéo, gzip, `/api/healthz`, `/jcd-serrurier-video/` |
| `deploy/compose.preprod.yml` | Préproduction : authentification Basic + `X-Robots-Tag: noindex` |
| `deploy/compose.preprod-validation.yml` | Surcharge pour l'hôte `validation.jcdserrurier.fr`, à activer **une fois le DNS créé** |
| `deploy/compose.prod.yml` | Production : apex canonique, `www` en 301 vers l'apex, HSTS identique à Replit |
| `deploy/deploy.sh <env> [ref]` | Build, mémorisation de la version précédente, démarrage, contrôle de santé |
| `deploy/rollback.sh <env> [tag]` | Retour à l'image précédente, ou à un tag donné |
| `deploy/backup.sh` | Image(s) en service, fichiers `.env` et bundle Git dans `/opt/backups/jcd-serrurerie/<date>` (7 conservées) |
| `deploy/restore.sh <dossier> <env>` | Vérification des sommes SHA-256, `docker load`, redémarrage |
| `deploy/healthcheck.sh <env>` | Contrôles internes |
| `deploy/<env>.env` | État et secrets (mode 600, **ignoré par Git**) |

## 3. Inventaire multimédia

| Ressource | Taille | Emplacement / usage | Statut |
|---|---|---|---|
| `public/videos/presentation-jcd-v2.mp4` | 32,3 Mo, 1920×1080, 35 s | Section « Découvrez JCD Serrurier en action » (autoplay, muted, loop, playsInline) | SHA-256 identique à Replit, lecture et Range 206 OK |
| `attached_assets/intervention_*.mp4` | 4,8 Mo, 480×848, 27 s | Galerie « Nos réalisations » | Identique |
| `attached_assets/Presentation_*.mp4` | 2,4 Mo, 480×848, 15 s | Galerie | Identique |
| 4 JPEG WhatsApp (logo, carte de visite, photos) | 29 à 277 Ko | Header, Hero, Galerie, Avis, Contact, Footer | Identiques |
| `opengraph.jpg`, `favicon.svg` | | Racine | Identiques |
| `jcd-serrurier-video/` (page vidéo interactive avec `audio/bg_music.mp3`) | | URL publique sur Replit, non liée depuis le site | Reproduite à l'identique (`index.html` identique) |
| Polices Outfit et Inter | | Google Fonts (externe) | Inchangé |
| `JCS-Serrurerie-Site-*.mp4` (racine), `.zip`, `.txt` d'`attached_assets` | | Fichiers de travail Replit, non servis | Exclus de l'image, conservés dans Git |

Aucune URL absolue vers Replit dans le code. Pas de Git LFS.

## 4. Recette (préproduction `https://jcd-76-13-44-177.sslip.io`)

Méthode : Chromium (Playwright) sur Replit **et** sur Hostinger, en vue bureau (1440), tablette (768) et mobile (390). Défilement complet pour déclencher les animations, puis capture pleine page avec les vidéos masquées et comparaison pixel par pixel.

| Test | Résultat | Preuve |
|---|---|---|
| Page d'accueil, rendu bureau, tablette et mobile | **PASS** | 0 pixel différent sur 1440×9773, 768×12395 et 390×15580 |
| Contenu, titres H1/H2/H3, liens, sections | **PASS** | Extraction DOM identique (1 H1, 9 H2, 18 H3, 9 sections) |
| Menu mobile | **PASS** | Ouverture et fermeture OK (capture) |
| Vidéo principale : autoplay, muted, loop | **PASS** | `currentTime` 2,3 s → 4,7 s, `paused=false` |
| Vidéos de la galerie | **PASS** | `readyState=4`, durée et résolution identiques |
| Requêtes HTTP Range | **PASS** | `206`, `Content-Range: bytes 1000-1999/32271717` |
| Images (8) | **PASS** | Toutes chargées (`naturalWidth>0`) |
| Erreurs JavaScript | **PASS** | Aucune erreur console sur les deux sites (hors `ERR_NETWORK_CHANGED` réseau transitoire, également vu sur Replit) |
| Erreurs 404 et ≥400 | **PASS** | Aucune |
| Contenu mixte HTTP/HTTPS | **PASS** | Aucun |
| Formulaire : validation | **PASS** | Envoi vide bloqué (2 champs requis) |
| Formulaire : message généré | **PASS** | `mailto:` intercepté, **aucun envoi réel** : destinataire, sujet et corps identiques au code Replit |
| Boutons d'appel, email, WhatsApp | **PASS** | `tel:+33625964370`, `mailto:jcd.serrurier@gmail.com`, `wa.me/33625964370` |
| SEO technique (title, description, robots, OG, robots.txt) | **PASS** | Identiques (voir §6) |
| Protection préproduction | **PASS** | 401 sans identifiants, `X-Robots-Tag: noindex, nofollow, noarchive` |
| Certificat HTTPS préproduction et redirection HTTP→HTTPS | **PASS** | Let's Encrypt valide jusqu'au 12/03/2027, 301 |
| Performance | **PASS** | TTFB d'environ 35 ms, JS gzip, `/assets/` en cache immutable 1 an |
| Persistance après redémarrage | **PASS** | `docker restart`, état healthy, 200 via Traefik |
| Rollback, sauvegarde, restauration | **PASS** | Aller-retour de rollback, sauvegarde de 105 Mo, restauration vérifiée par SHA-256 |
| Non-régression des autres applications | **PASS** | afr-taxi, techformanord, spa : 200 avant et après |
| Firefox / Safari (WebKit) | **BLOCKED** | Moteurs non installés sur le VPS (Chromium seulement). À vérifier manuellement |
| `validation.jcdserrurier.fr` | **BLOCKED** | Enregistrement DNS absent (voir §7) |
| Production `jcdserrurier.fr` sur le VPS | **Non exécuté** | En attente de la bascule DNS |

Observations, **non corrigées** car identiques sur Replit :
- le champ « Email » du formulaire n'est pas repris dans le corps du mail généré ;
- le formulaire dépend d'un client mail configuré sur l'appareil du visiteur. Sans client, rien ne se passe.

## 5. DNS : état actuel et cible

Zone gérée chez Hostinger (`aster`/`helios.dns-parking.com`). Relevé fait sur les serveurs faisant autorité le 2026-12-12.

| Nom | Type | Actuel (TTL) | Cible | Action |
|---|---|---|---|---|
| `@` | A | `34.111.179.208` (3600) Replit | `76.13.44.177` | Modifier le jour de la bascule (TTL à abaisser à 300 la veille) |
| `@` | AAAA | absent | absent | Aucune. Le VPS a de l'IPv6 (`2a02:4780:7:f4ca::1`), à ajouter plus tard si souhaité |
| `www` | CNAME | `jcdserrurier.fr.` (300) | inchangé | Aucune : suit l'apex automatiquement |
| `validation` | A | absent | `76.13.44.177`, TTL 300 | **À créer maintenant** (préproduction) |
| `@` | TXT | `google-site-verification=6hImm…` (300) | **conserver** | Aucune (Search Console) |
| `@` | TXT | `replit-verify=97c7…` (300) | à supprimer | Seulement après stabilisation, environ 14 jours après la bascule |
| `@` | MX, SPF, DKIM, DMARC | **absents** | inchangés | Aucune (l'adresse de contact est un Gmail ; aucune messagerie sur ce domaine) |
| `@` | CAA | absent | absent | Aucune |

**Défaut HTTPS historique expliqué** : `www` pointe vers Replit, mais le certificat Replit ne couvre que `jcdserrurier.fr`. `https://www.jcdserrurier.fr` échoue donc (erreur TLS), alors que Replit envoie un HSTS `includeSubDomains` sur 2 ans. Sur le VPS, `www` aura son propre certificat et redirigera en 301 vers l'apex.

Domaine canonique : **`https://jcdserrurier.fr`** (apex). C'est le seul qui fonctionne aujourd'hui, et il porte la vérification Search Console.

## 6. SEO : avant et après

Identique au caractère près : URL unique `/`, `<title>`, `meta description`, `robots index,follow`, OG et Twitter, H1/H2/H3, `robots.txt` (`Allow: /`), favicon. Les URL inconnues renvoient `index.html` avec un code 200, comme sur Replit.
Absents avant comme après, donc rien à préserver : `canonical`, `sitemap.xml`, données structurées, Google Analytics.
Les pistes d'amélioration sont dans `docs/SEO-OPPORTUNITES.md`. **Aucune n'a été appliquée.**

## 7. Bascule de production

Pré-requis : préproduction validée par vous sur `validation.jcdserrurier.fr`, et feu vert explicite.

1. **Veille (J-1)** : chez Hostinger, abaisser le TTL de l'enregistrement A `@` à 300 s.
2. **Jour J** : sauvegarder avec `deploy/backup.sh`, puis préparer `deploy/prod.env` : `cp .env.example deploy/prod.env`, vider la ligne `JCD_PREPROD_BASICAUTH`, `chmod 600`.
3. Modifier l'enregistrement A `@` vers `76.13.44.177`.
4. Vérifier côté autorité : `dig +short jcdserrurier.fr @aster.dns-parking.com` doit renvoyer `76.13.44.177`.
5. **Seulement après l'étape 4**, lancer `deploy/deploy.sh prod`. Traefik obtient les certificats apex et `www` en quelques secondes. Le démarrer avant ferait échouer le challenge Let's Encrypt et déclencherait ses limites.
6. Contrôles :
   - `curl -I https://jcdserrurier.fr` : 200 et HSTS ;
   - `curl -I https://www.jcdserrurier.fr` : 301 vers l'apex ;
   - `curl -I http://jcdserrurier.fr` : 301 HTTPS ;
   - certificat ;
   - vidéo en 206 ;
   - relancer la recette Playwright.
7. Pendant la propagation (5 min à 1 h), une partie des visiteurs reste sur Replit, qui sert le même contenu : **pas d'interruption**, à condition de **ne pas arrêter Replit**.
8. J+14 : si tout est stable, supprimer le TXT `replit-verify` puis dépublier Replit.

### Rollback de production
- **Retour vers Replit** (tant que Replit est publié) : remettre l'A `@` sur `34.111.179.208`. Après 5 min (TTL 300), lancer `docker compose $(deploy/compose-args.sh prod) down`.
- **Retour à une version précédente du site sur le VPS** : `deploy/rollback.sh prod`, ou `deploy/rollback.sh prod <tag>`.

## 8. Exploitation courante

```bash
cd /opt/jcd-serrurerie
git pull                          # ou modification + commit
deploy/deploy.sh preprod          # puis valider sur la préproduction
deploy/deploy.sh prod             # mise en production (après la bascule DNS)
deploy/rollback.sh prod           # retour arrière immédiat
deploy/backup.sh                  # sauvegarde (à planifier en cron si souhaité)
docker logs jcd-prod-web          # journaux
```
Identifiants de préproduction : `/root/.jcd-preprod-credentials` (mode 600, hors Git).
