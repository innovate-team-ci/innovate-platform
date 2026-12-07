<?php
/** Création et mise à niveau de la base. Uniquement des ajouts : aucune donnée n'est supprimée. */
const APP_SCHEMA_VERSION = '7';

function app_migrate(PDO $db)
{
    try {
        $v = $db->query("SELECT setting_value FROM app_settings WHERE setting_key='schema_version'")->fetchColumn();
    } catch (PDOException $e) {
        $v = false;
    }
    if ($v === APP_SCHEMA_VERSION) return;   // chemin normal : une seule requête
    $previous = ($v === false || $v === null) ? 0 : (int)$v;   // 0 = base neuve

    $end = ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci';
    $tables = [
        'users' => "id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY, email VARCHAR(190) NOT NULL, name VARCHAR(80) NOT NULL,
            pass_hash VARCHAR(255) NOT NULL, recovery_hash VARCHAR(255) NOT NULL, created_at INT UNSIGNED NOT NULL,
            last_login_at INT UNSIGNED NULL, UNIQUE KEY uq_users_email (email)",
        'sessions' => "token_hash CHAR(64) NOT NULL PRIMARY KEY, user_id INT UNSIGNED NOT NULL, created_at INT UNSIGNED NOT NULL,
            seen_at INT UNSIGNED NOT NULL, expires_at INT UNSIGNED NOT NULL, KEY ix_sessions_user (user_id),
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE",
        'workspaces' => "user_id INT UNSIGNED NOT NULL PRIMARY KEY, version INT UNSIGNED NOT NULL, data MEDIUMTEXT NOT NULL,
            updated_at INT UNSIGNED NOT NULL, FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE",
        'throttle' => "id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY, bucket CHAR(64) NOT NULL, hit_at INT UNSIGNED NOT NULL,
            KEY ix_throttle (bucket, hit_at)",
        'app_settings' => "setting_key VARCHAR(80) NOT NULL PRIMARY KEY, setting_value TEXT NOT NULL, updated_at BIGINT NOT NULL",
        'user_profiles' => "user_id INT UNSIGNED NOT NULL PRIMARY KEY, phone VARCHAR(40) NULL, country VARCHAR(100) NULL,
            city VARCHAR(100) NULL, job_title VARCHAR(160) NULL, birth_date DATE NULL, show_birth_date TINYINT NOT NULL DEFAULT 0,
            bio TEXT NULL, updated_at BIGINT NOT NULL, FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE",
        'job_offers' => "id INT NOT NULL AUTO_INCREMENT PRIMARY KEY, employer_id INT UNSIGNED NOT NULL, title VARCHAR(180) NOT NULL,
            company VARCHAR(180) NOT NULL, sector VARCHAR(120) NULL, country VARCHAR(100) NOT NULL, city VARCHAR(120) NULL,
            contract_type VARCHAR(40) NULL, work_mode VARCHAR(40) NULL, description TEXT NOT NULL, salary_min INT NULL,
            salary_max INT NULL, currency VARCHAR(8) NOT NULL DEFAULT 'XOF', status VARCHAR(24) NOT NULL DEFAULT 'draft',
            published_at BIGINT NULL, created_at BIGINT NOT NULL, updated_at BIGINT NOT NULL,
            FOREIGN KEY (employer_id) REFERENCES users(id) ON DELETE CASCADE",
        'job_applications' => "id INT NOT NULL AUTO_INCREMENT PRIMARY KEY, offer_id INT NOT NULL, user_id INT UNSIGNED NOT NULL,
            cover_letter TEXT NULL, cv_document VARCHAR(255) NULL, status VARCHAR(24) NOT NULL DEFAULT 'submitted',
            created_at BIGINT NOT NULL, updated_at BIGINT NOT NULL, UNIQUE KEY uq_application_offer_user (offer_id, user_id),
            FOREIGN KEY (offer_id) REFERENCES job_offers(id) ON DELETE CASCADE,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE",
        'user_notifications' => "id INT NOT NULL AUTO_INCREMENT PRIMARY KEY, user_id INT UNSIGNED NOT NULL, title VARCHAR(180) NOT NULL,
            body TEXT NULL, kind VARCHAR(40) NOT NULL DEFAULT 'info', is_read TINYINT NOT NULL DEFAULT 0, created_at BIGINT NOT NULL,
            KEY ix_notif_user (user_id, is_read), FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE",
        'plans' => "id INT NOT NULL AUTO_INCREMENT PRIMARY KEY, code VARCHAR(40) NOT NULL UNIQUE, name VARCHAR(100) NOT NULL,
            price_month INT NULL, price_year INT NULL, currency VARCHAR(8) NOT NULL DEFAULT 'XOF', features TEXT NULL,
            is_active TINYINT NOT NULL DEFAULT 1, sort_order INT NOT NULL DEFAULT 0, updated_at BIGINT NOT NULL",
        'subscriptions' => "id INT NOT NULL AUTO_INCREMENT PRIMARY KEY, user_id INT UNSIGNED NOT NULL, plan_code VARCHAR(40) NOT NULL,
            status VARCHAR(24) NOT NULL DEFAULT 'trial', started_at BIGINT NOT NULL, ends_at BIGINT NULL, created_at BIGINT NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE",
        'payments' => "id INT NOT NULL AUTO_INCREMENT PRIMARY KEY, user_id INT UNSIGNED NOT NULL, amount INT NOT NULL,
            currency VARCHAR(8) NOT NULL DEFAULT 'XOF', provider VARCHAR(60) NULL, reference VARCHAR(120) NULL,
            status VARCHAR(24) NOT NULL DEFAULT 'pending', paid_at BIGINT NULL, created_at BIGINT NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE",
        'audit_events' => "id INT NOT NULL AUTO_INCREMENT PRIMARY KEY, actor_user_id INT UNSIGNED NULL, event_type VARCHAR(60) NOT NULL,
            description VARCHAR(255) NOT NULL, target_user_id INT UNSIGNED NULL, metadata TEXT NULL, created_at BIGINT NOT NULL,
            INDEX ix_audit_created (created_at), FOREIGN KEY (actor_user_id) REFERENCES users(id) ON DELETE SET NULL",
        'talent_profiles' => "user_id INT UNSIGNED NOT NULL PRIMARY KEY, public_id CHAR(16) NOT NULL, visible TINYINT NOT NULL DEFAULT 0,
            status VARCHAR(16) NOT NULL DEFAULT 'pending', admin_note VARCHAR(255) NULL, display_mode VARCHAR(12) NOT NULL DEFAULT 'initial',
            headline VARCHAR(160) NULL, category VARCHAR(40) NULL, country VARCHAR(100) NULL, city VARCHAR(100) NULL,
            level VARCHAR(24) NULL, availability VARCHAR(24) NULL, contract_wanted VARCHAR(40) NULL, summary TEXT NULL,
            skills TEXT NULL, languages VARCHAR(255) NULL, experiences TEXT NULL, education TEXT NULL,
            show_age TINYINT NOT NULL DEFAULT 0, consent_at BIGINT NULL, updated_at BIGINT NOT NULL, approved_at BIGINT NULL,
            UNIQUE KEY uq_talent_public (public_id), KEY ix_talent_list (visible, status, category),
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE",
        'contact_requests' => "id INT NOT NULL AUTO_INCREMENT PRIMARY KEY, company VARCHAR(180) NOT NULL, contact_name VARCHAR(120) NOT NULL,
            email VARCHAR(190) NOT NULL, phone VARCHAR(40) NULL, need VARCHAR(40) NULL, message TEXT NOT NULL,
            status VARCHAR(20) NOT NULL DEFAULT 'new', fee_amount INT NULL, fee_status VARCHAR(16) NOT NULL DEFAULT 'none',
            admin_note TEXT NULL, created_at BIGINT NOT NULL, updated_at BIGINT NOT NULL",
        'contact_request_talents' => "request_id INT NOT NULL, talent_user_id INT UNSIGNED NOT NULL, PRIMARY KEY (request_id, talent_user_id),
            FOREIGN KEY (request_id) REFERENCES contact_requests(id) ON DELETE CASCADE,
            FOREIGN KEY (talent_user_id) REFERENCES users(id) ON DELETE CASCADE",
        'news_posts' => "id INT NOT NULL AUTO_INCREMENT PRIMARY KEY, title VARCHAR(180) NOT NULL, excerpt VARCHAR(300) NULL,
            body TEXT NOT NULL, status VARCHAR(16) NOT NULL DEFAULT 'draft', published_at BIGINT NULL, created_at BIGINT NOT NULL,
            updated_at BIGINT NOT NULL",
        'contact_messages' => "id INT NOT NULL AUTO_INCREMENT PRIMARY KEY, name VARCHAR(120) NOT NULL, email VARCHAR(190) NOT NULL,
            subject VARCHAR(180) NOT NULL, message TEXT NOT NULL, status VARCHAR(16) NOT NULL DEFAULT 'new', created_at BIGINT NOT NULL",
        'saved_offers' => "user_id INT UNSIGNED NOT NULL, offer_id INT NOT NULL, created_at BIGINT NOT NULL, PRIMARY KEY (user_id, offer_id),
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (offer_id) REFERENCES job_offers(id) ON DELETE CASCADE",
        'organizations' => "id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY, owner_id INT UNSIGNED NOT NULL, kind VARCHAR(16) NOT NULL DEFAULT 'entreprise',
            name VARCHAR(180) NOT NULL, legal_id VARCHAR(120) NULL, country VARCHAR(100) NULL, city VARCHAR(100) NULL, sector VARCHAR(120) NULL,
            website VARCHAR(190) NULL, contact_email VARCHAR(190) NULL, phone VARCHAR(40) NULL, address VARCHAR(255) NULL, description TEXT NULL,
            logo VARCHAR(80) NULL, status VARCHAR(16) NOT NULL DEFAULT 'incomplete', is_partner TINYINT NOT NULL DEFAULT 0, review_note VARCHAR(500) NULL,
            submitted_at BIGINT NULL, reviewed_at BIGINT NULL, reviewed_by INT UNSIGNED NULL, created_at BIGINT NOT NULL, updated_at BIGINT NOT NULL,
            UNIQUE KEY uq_org_owner (owner_id), KEY ix_org_status (status), FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE",
        'org_documents' => "id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY, org_id INT UNSIGNED NOT NULL, kind VARCHAR(20) NOT NULL DEFAULT 'autre',
            original_name VARCHAR(190) NOT NULL, stored_name VARCHAR(80) NOT NULL, mime VARCHAR(60) NOT NULL, size INT UNSIGNED NOT NULL, created_at BIGINT NOT NULL,
            KEY ix_orgdoc_org (org_id), FOREIGN KEY (org_id) REFERENCES organizations(id) ON DELETE CASCADE",
        'profile_views' => "user_id INT UNSIGNED NOT NULL, day DATE NOT NULL, n INT UNSIGNED NOT NULL DEFAULT 0, PRIMARY KEY (user_id, day),
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE",
        'recruiter_favs' => "user_id INT UNSIGNED NOT NULL, application_id INT NOT NULL, created_at BIGINT NOT NULL, PRIMARY KEY (user_id, application_id),
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE, FOREIGN KEY (application_id) REFERENCES job_applications(id) ON DELETE CASCADE",
        'media_items' => "id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY, kind VARCHAR(8) NOT NULL, source VARCHAR(8) NOT NULL, file VARCHAR(80) NULL,
            url VARCHAR(600) NULL, mime VARCHAR(60) NULL, size INT UNSIGNED NULL, title VARCHAR(160) NULL, alt VARCHAR(200) NULL,
            created_by INT UNSIGNED NULL, created_at BIGINT NOT NULL, KEY ix_media_created (created_at)",
    ];
    foreach ($tables as $name => $definition) {
        $db->exec("CREATE TABLE IF NOT EXISTS `$name` ($definition)" . $end);
    }

    $columns = [
        'users' => [
            'role' => "VARCHAR(24) NOT NULL DEFAULT 'candidate'", 'account_status' => "VARCHAR(24) NOT NULL DEFAULT 'active'",
            'trial_started_at' => 'BIGINT NULL', 'trial_ends_at' => 'BIGINT NULL',
            'plan_code' => "VARCHAR(40) NOT NULL DEFAULT 'free_trial'", 'subscription_status' => "VARCHAR(24) NOT NULL DEFAULT 'trial'",
            'plan_ends_at' => 'BIGINT NULL', 'plan_period' => 'VARCHAR(8) NULL',
        ],
        'plans' => [
            'audience' => "VARCHAR(12) NOT NULL DEFAULT 'candidate'", 'price_week' => 'INT NULL', 'max_offers' => 'INT NULL',
            'max_contacts' => 'INT NULL', 'highlight' => 'TINYINT NOT NULL DEFAULT 0', 'max_visible_apps' => 'INT NULL',
        ],
        'payments' => [
            'plan_code' => 'VARCHAR(40) NULL', 'period' => 'VARCHAR(8) NULL', 'payer_phone' => 'VARCHAR(40) NULL',
            'admin_note' => 'VARCHAR(255) NULL', 'reviewed_by' => 'INT UNSIGNED NULL', 'reviewed_at' => 'BIGINT NULL',
        ],
        'subscriptions' => ['period' => 'VARCHAR(8) NULL', 'payment_id' => 'INT NULL'],
        'contact_requests' => ['user_id' => 'INT UNSIGNED NULL', 'org_id' => 'INT UNSIGNED NULL'],
        'news_posts' => ['cover_media_id' => 'INT UNSIGNED NULL', 'video_media_id' => 'INT UNSIGNED NULL'],
        'user_profiles' => ['alert_offers' => 'TINYINT NOT NULL DEFAULT 1', 'alert_category' => 'VARCHAR(40) NULL', 'skills_text' => 'TEXT NULL'],
        'talent_profiles' => ['boost_until' => 'BIGINT NULL'],
        'user_notifications' => ['link' => 'VARCHAR(190) NULL'],
        'job_offers' => [
            'source' => "VARCHAR(16) NOT NULL DEFAULT 'admin'", 'contact_name' => 'VARCHAR(120) NULL',
            'contact_email' => 'VARCHAR(190) NULL', 'contact_phone' => 'VARCHAR(40) NULL', 'deadline' => 'DATE NULL',
            'org_id' => 'INT UNSIGNED NULL', 'views' => 'INT NOT NULL DEFAULT 0', 'review_note' => 'VARCHAR(300) NULL',
        ],
    ];
    $has = $db->prepare('SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND COLUMN_NAME = ? LIMIT 1');
    foreach ($columns as $table => $list) {
        foreach ($list as $column => $definition) {
            $has->execute([$table, $column]);
            $found = $has->fetchColumn();
            $has->closeCursor();
            if (!$found) $db->exec("ALTER TABLE `$table` ADD COLUMN `$column` $definition");
        }
    }

    $now = time();
    $set = $db->prepare('INSERT IGNORE INTO app_settings (setting_key,setting_value,updated_at) VALUES (?,?,?)');
    foreach (['trial_days' => '7', 'registration_open' => '1', 'maintenance_mode' => '0', 'paywall_enabled' => '1', 'offers_auto_publish' => '0',
              'trial_max_offers' => '2', 'trial_max_contacts' => '2', 'pay_name' => '', 'pay_wave' => '', 'pay_orange' => '', 'pay_mtn' => '', 'pay_moov' => '',
              'pay_bank' => '', 'pay_note' => '', 'pay_wave_link' => ''] as $k => $val) $set->execute([$k, $val, $now]);
    // L'essai passe à 7 jours : on ne corrige que l'ancienne valeur par défaut (30), jamais un réglage choisi à la main.
    $db->prepare("UPDATE app_settings SET setting_value='7', updated_at=? WHERE setting_key='trial_days' AND setting_value='30'")->execute([$now]);
    $trialDays = max(1, min(90, (int)$db->query("SELECT setting_value FROM app_settings WHERE setting_key='trial_days'")->fetchColumn()));
    $db->prepare("UPDATE users SET trial_started_at = ?, trial_ends_at = ? WHERE trial_started_at IS NULL AND role IN ('candidate','recruiter')")
       ->execute([$now, $now + $trialDays * 86400]);

    // Formules (v8) : un palier gratuit permanent par public, puis deux formules payantes. On ajoute celles qui manquent ;
    // un texte ou un prix déjà modifié à la main n'est jamais écrasé (seules les valeurs d'origine des versions précédentes sont remplacées).
    $planNew = $db->prepare("INSERT IGNORE INTO plans (code,name,price_month,price_year,currency,features,is_active,sort_order,updated_at,audience,price_week,max_offers,max_contacts,highlight,max_visible_apps) VALUES (?,?,?,?,'XOF',?,1,?,?,?,?,?,?,?,?)");
    $seeds = [
        // code, nom, mois, an, fonctions, ordre, public, semaine, offres max, contacts max, vedette, candidatures visibles par offre
        ['free_candidate', 'Gratuit', 0, 0, "1 CV enregistré, 3 modèles\n1 lettre de motivation par mois\nTéléchargement PDF avec filigrane discret\nToutes les offres ; suivi des 5 dernières candidatures\nProfil dans le catalogue standard", 0, 'candidate', 0, null, null, 0, null],
        ['starter', 'Essentiel', 2500, 25000, "Jusqu’à 5 CV enregistrés, 11 modèles\nPDF, Word, texte, page web et image, sans filigrane\n5 lettres de motivation par mois\nAlertes de nouvelles offres\nCorrespondance entre vos compétences et les offres\nHistorique complet et notifications de statut", 1, 'candidate', 700, null, null, 0, null],
        ['professional', 'Premium', 5000, 50000, "Tout l’Essentiel\nCV et lettres illimités, les 20 modèles\nStudio : portfolio, cartes, affiches et logos\nDictée vocale : vous parlez, Innovate rédige 3 versions de votre lettre\nAnalyse de CV, adaptation à une offre, préparation d’entretien\nProfil mis en avant dans le catalogue, badge Premium\nStatistiques sur la visibilité du profil", 2, 'candidate', 1500, null, null, 1, null],
        ['free_recruiter', 'Gratuit', 0, 0, "1 offre active\nConsultation des 5 premières candidatures par offre\nGestion basique des candidatures\nNotification à chaque candidature reçue\nTableau de bord simple", 0, 'recruiter', 0, 1, 0, 0, 5],
        ['business', 'Entreprise', 15000, 150000, "Jusqu’à 5 offres en même temps\nToutes les candidatures\nCatalogue des talents et 5 mises en relation par mois\nStatuts : présélectionné, entretien, retenu, refusé\nFavoris\nStatistiques de base : vues et candidatures", 3, 'recruiter', 5000, 5, 5, 0, null],
        ['business_plus', 'Entreprise Premium', 35000, 350000, "Offres illimitées\n25 mises en relation par mois\nOffres mises en avant en tête de liste\nStatistiques détaillées : taux de candidature par offre\nSupport prioritaire\nBientôt : présélection assistée, équipe de plusieurs recruteurs", 4, 'recruiter', 10000, null, 25, 1, null],
    ];
    foreach ($seeds as $p) $planNew->execute([$p[0], $p[1], $p[2], $p[3], $p[4], $p[5], $now, $p[6], $p[7], $p[8], $p[9], $p[10], $p[11]]);
    // Bases venant de la v1 à la v6 : formules encore vides ou aux libellés d'origine.
    $fix = $db->prepare('UPDATE plans SET audience=?, price_week=?, price_month=?, price_year=?, max_offers=?, max_contacts=?, highlight=?, updated_at=? WHERE code=? AND price_week IS NULL AND price_month IS NULL AND price_year IS NULL');
    $text = $db->prepare('UPDATE plans SET features=?, updated_at=? WHERE code=? AND (features IS NULL OR features=?)');
    $olds = [
        'free_candidate' => ["1 CV enregistré, 3 modèles\n2 lettres de motivation par mois\nTéléchargement PDF avec filigrane discret\nToutes les offres, candidatures sans limite\nTableau de suivi des candidatures\nProfil dans le catalogue standard"],
        'starter' => ["Jusqu’à 3 CV enregistrés, 11 modèles\nPDF et Word sans filigrane\nLettres de motivation illimitées\nAlertes de nouvelles offres\nCorrespondance entre vos compétences et les offres\nSuggestions d’offres adaptées à votre profil\nHistorique complet et notifications de statut", 'Accès découverte pendant 30 jours', 'CV, lettres et documents professionnels', "Création de CV et de lettres de motivation\nTéléchargement en PDF et Word\nModèles de CV essentiels\nCandidatures illimitées et suivi"],
        'professional' => ["Tout l’Essentiel\nCV illimités, les 20 modèles\nProfil mis en avant dans le catalogue et badge Premium\nMise en avant de votre profil pendant 7 jours\nAnalyse détaillée de compatibilité avec chaque offre\nAssistant CV : analyse, adaptation à une offre, préparation d’entretien\nStudio : portfolio, cartes, affiches et logos\nStatistiques sur la visibilité du profil", 'Outils avancés et accompagnement carrière', "Tout l’Essentiel\nTous les modèles de CV\nStudio : portfolio, cartes, affiches et logos\nAnalyse de CV et aide à la rédaction\nProfil visible par les recruteurs vérifiés"],
        'business' => ['Recrutement et mise en relation', "Jusqu’à 5 offres publiées en même temps\n5 demandes de mise en relation par mois\nBadge « Organisation vérifiée »\nCandidatures reçues dans votre tableau de bord"],
        'business_plus' => ["Offres illimitées\n25 demandes de mise en relation par mois\nOffres mises en avant sur le site\nAccompagnement prioritaire de l’équipe Innovate"],
    ];
    foreach ($seeds as $p) {
        $fix->execute([$p[6], $p[7], $p[2], $p[3], $p[8], $p[9], $p[10], $now, $p[0]]);
        foreach (isset($olds[$p[0]]) ? $olds[$p[0]] : [] as $o) $text->execute([$p[4], $now, $p[0], $o]);
    }
    // Prix suggérés de la v7 remplacés par ceux du plan v8, seulement s'ils n'ont pas été touchés.
    $db->prepare("UPDATE plans SET price_week=700, price_month=2500, price_year=25000, updated_at=? WHERE code='starter' AND price_week=500 AND price_month=1500 AND price_year=15000")->execute([$now]);
    $db->prepare("UPDATE plans SET price_week=1500, price_month=5000, price_year=50000, updated_at=? WHERE code='professional' AND price_week=1000 AND price_month=3000 AND price_year=30000")->execute([$now]);
    $db->exec("UPDATE plans SET audience='recruiter' WHERE code='business'");
    $db->exec("UPDATE plans SET name='Premium' WHERE code='professional' AND name='Professionnel'");
    $db->exec("UPDATE plans SET sort_order=4 WHERE code='business_plus' AND sort_order=0");
    // Le palier gratuit permanent remplace l'ancien « Essai gratuit » commun : on le garde en base, masqué.
    $db->exec("UPDATE plans SET is_active=0 WHERE code='free_trial'");
    $db->exec("UPDATE plans SET max_visible_apps=5 WHERE code='free_recruiter' AND max_visible_apps IS NULL AND updated_at=" . (int)$now);
    // v7 : la durée payée (semaine, mois, an) est mémorisée pour les avantages propres à chaque durée.
    $db->exec("UPDATE users u SET u.plan_period=(SELECT s.period FROM subscriptions s WHERE s.user_id=u.id AND s.period IS NOT NULL ORDER BY s.id DESC LIMIT 1) WHERE u.plan_period IS NULL AND u.subscription_status='active'");
    // v7 : les formules sont désormais appliquées pour de vrai. Les comptes déjà ouverts reçoivent, une seule fois, 7 jours d'essai pour découvrir les nouveautés.
    if ($previous > 0 && $previous < 7) {
        $db->prepare("UPDATE users SET trial_ends_at = ? WHERE role IN ('candidate','recruiter') AND subscription_status<>'active' AND (trial_ends_at IS NULL OR trial_ends_at < ?)")
           ->execute([$now + 7 * 86400, $now + 7 * 86400]);
    }
    $db->prepare("INSERT INTO app_settings (setting_key,setting_value,updated_at) VALUES ('schema_version',?,?) ON DUPLICATE KEY UPDATE setting_value=VALUES(setting_value),updated_at=VALUES(updated_at)")
       ->execute([APP_SCHEMA_VERSION, $now]);
}
