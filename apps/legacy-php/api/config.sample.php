<?php
/**
 * À copier sous le nom config.php dans api/. Si vous avez déjà un config.php en ligne, gardez-le :
 * il fonctionne tel quel. Les lignes « ai_... » sont facultatives.
 * Ne publiez JAMAIS config.php et n'envoyez jamais son contenu dans un groupe.
 */
return [
    'db_dsn'  => 'mysql:host=VOTRE_HOTE_MYSQL;dbname=VOTRE_BASE;charset=utf8mb4',
    'db_user' => 'VOTRE_UTILISATEUR_MYSQL',
    'db_pass' => 'VOTRE_MOT_DE_PASSE_MYSQL',
    'require_https' => true,
    'allow_registration' => true,

    // Rédaction par IA (facultatif, payant chez le fournisseur). Sans clé, le rédacteur intégré est utilisé.
    'ai_provider'    => 'anthropic',          // 'anthropic' ou 'openai' (toute API compatible OpenAI)
    'ai_api_key'     => '',
    'ai_model'       => 'claude-haiku-5-5',
    'ai_url'         => '',                   // seulement pour une API compatible OpenAI
    'ai_daily_limit' => 10,                   // nombre de rédactions par compte et par jour
];
