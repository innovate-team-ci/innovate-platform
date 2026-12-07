# Site PHP actuel (v9)

C'est le site en ligne aujourd'hui (PHP + MariaDB sur InfinityFree). On le garde ici comme référence et filet de sécurité
**jusqu'à ce que le nouveau site (`apps/web`) fasse la même chose**.

- Il **ne se déploie pas** sur Vercel ni Netlify (ils n'exécutent pas PHP) : il continue d'être envoyé par FTP.
- `api/config.php` (identifiants de la base) n'est **jamais** dans ce dépôt. Modèle : `api/config.sample.php`.
- `install-admin.php` : à supprimer du serveur après la première installation.
