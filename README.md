# SENPUB AI

SENPUB AI est une interface autonome de préparation de demandes publicitaires pour les entrepreneurs et créateurs du Sénégal. Elle prend en charge les affiches, les vidéos et les logos.

## Ouvrir le site

Ouvrir `index.html` dans un navigateur récent. Le site ne nécessite ni installation de dépendances ni serveur de développement.

## Mise en ligne HTTPS et sécurité

Le dépôt inclut `netlify.toml` pour publier la racine du projet et `_headers` pour les en-têtes de sécurité, y compris lors d’un déploiement statique. Netlify fournit le certificat HTTPS et la redirection HTTPS après activation du domaine. Ces fichiers ne créent pas le site Netlify ni le projet Supabase à ta place.

Pour activer l’authentification et le dashboard partagé :

1. Crée un projet Supabase, puis exécute `supabase/schema.sql` dans son SQL Editor.
2. Dans Authentication, crée l’utilisateur admin avec son e-mail et son mot de passe.
3. Dans le SQL Editor Supabase, donne-lui le droit admin en remplaçant l’adresse ci-dessous :

	```sql
	insert into public.admin_users (user_id)
	select id from auth.users where email = 'admin@exemple.sn'
	on conflict (user_id) do nothing;
	```

4. Dans Project Settings > API, copie l’URL du projet et la clé **anon/public** dans `supabase-config.js`. N’ajoute jamais la clé `service_role` au site.
5. Dans Authentication > URL Configuration, ajoute l’URL Netlify comme Site URL et ajoute aussi `https://mellifluous-speculoos-27dd6b.netlify.app/reset-password` aux Redirect URLs.
6. Déploie le dossier du site sur Netlify. Seul un utilisateur inscrit dans `admin_users` peut lire ou modifier les demandes.

Les visiteurs peuvent soumettre une demande, mais pas lire les demandes. Les dossiers cloud ne sont pas copiés dans `localStorage`. Si la configuration Supabase est renseignée, le dashboard et l’intégration sont verrouillés jusqu’à la connexion d’un utilisateur présent dans `admin_users`. Tant que `supabase-config.js` est vide, le site reste en mode local non protégé; ne publie pas ce mode comme espace admin privé.

### Récupération du mot de passe admin

Depuis l’écran Administration, saisis l’e-mail admin puis choisis « Mot de passe oublié ? ». Supabase envoie un lien vers `https://mellifluous-speculoos-27dd6b.netlify.app/reset-password`. La page n’affiche le formulaire qu’après l’événement Auth `PASSWORD_RECOVERY` avec une session valide; elle exige deux mots de passe identiques d’au moins 8 caractères et appelle `auth.updateUser({ password })`. Le mot de passe n’est ni enregistré dans `localStorage` ni écrit dans les logs.

Pour tester : déploie la dernière version, demande un nouveau lien depuis l’écran admin, ouvre l’e-mail Supabase, suis le lien, définis deux mots de passe identiques de 8 caractères minimum, puis choisis « Accéder à l’administration ». Le lien expire après 60 minutes; un ancien lien ne peut pas être réutilisé.

Si Supabase affiche une limite d’envoi, son service e-mail intégré a atteint son quota. Dans Project Settings > Authentication > SMTP Settings, configure un fournisseur SMTP transactionnel vérifié (expéditeur et domaine compris), puis réessaie après le délai de limitation. Le site affiche désormais un message spécifique quand Supabase répond HTTP 429.

### Portfolio de créations

Après avoir appliqué le schéma Supabase et connecté un compte admin, ouvre le dashboard : le formulaire « Exemples de créations » permet d’ajouter un titre, un type, une légende et une image JPG/PNG/WebP (8 Mo maximum). Les créations publiées apparaissent dans la galerie client; l’admin peut les masquer, les republier ou les supprimer. Les créations de démonstration déjà présentes restent séparées. Le bucket autorise la lecture publique des images, mais seuls les administrateurs peuvent téléverser ou supprimer des fichiers.

## Utilisation

1. Décrire le projet dans la conversation.
2. Répondre aux questions ou passer les détails facultatifs.
3. Copier le prompt, télécharger le JSON ou retrouver la demande dans l’onglet « Demandes ».

Les brouillons et l’URL du webhook restent dans le stockage local du navigateur. En mode cloud, les demandes finalisées sont enregistrées dans Supabase et visibles dans le dashboard admin.

## Tarifs de commande

- Affiche publicitaire : 5 000 FCFA (prix fixe).
- Vidéo publicitaire : 15 000 FCFA (prix fixe).

Les deux tarifs fixes sont affichés dès l’accueil, et leurs boutons ouvrent directement le parcours correspondant. Le tarif de commande est également affiché dans la conversation et le dossier généré; le JSON contient `order_price_fcfa`. Le logo n’a pas encore de tarif défini.

Wave, Orange Money et Visa sont affichés comme moyens proposés à titre informatif. Aucun paiement n’est encaissé par le site; un prestataire et une intégration backend sont nécessaires pour activer le règlement en ligne.

## Espace client et espace admin

Le site public (`/`) ne contient que l’espace client : l’admin n’y apparaît ni dans le menu ni dans le code de la page. L’administration a sa propre adresse, `/admin` (fichier `admin.html`), non référencée par les moteurs de recherche et sans lien depuis le site client. L’ancienne adresse `/dashboard` redirige vers `/admin`.

Sur `/admin`, on consulte les demandes, on copie, modifie ou marque un prompt comme traité, et on gère la galerie et l’intégration. En mode cloud, la connexion Supabase et l’inscription de l’utilisateur dans `admin_users` sont requises : la vraie protection vient de l’authentification et des politiques RLS, pas du secret de l’URL.

## Webhook

Enregistrer l’URL de réception dans « Intégration ». Après la génération, le bouton d’envoi transmet un `POST` JSON contenant `service`, `client_description`, `brief`, `prompt`, `script`, `production_info` et `status` (`prompt_ready`). Le site indique un succès uniquement après une réponse HTTP réussie. Une erreur réseau ou HTTP est affichée comme un envoi non confirmé.

Le navigateur ne stocke aucune clé secrète. Pour une intégration authentifiée, utiliser un backend intermédiaire et autoriser l’origine du site dans la configuration CORS du webhook.

## Limites de cette version

La génération du brief et des prompts repose sur des modèles et une détection locale de champs; aucun fournisseur de génération IA n’est connecté. Le mode partagé nécessite de créer le projet Supabase, d’appliquer le SQL, de renseigner la clé publique et de déployer sur Netlify. La sélection Wolof traduit les questions principales; le contenu de production généré reste principalement en français. La soumission publique peut nécessiter un CAPTCHA ou une Edge Function avec limitation de débit pour prévenir le spam.