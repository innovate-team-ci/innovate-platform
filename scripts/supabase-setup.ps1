# Envoie la base de données complète (schéma, sécurité, données de départ) vers votre projet Supabase.
# Windows PowerShell 5.1 ou PowerShell 7. Nécessite Node.js (https://nodejs.org, version LTS) pour la méthode automatique.
#
#   powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\supabase-setup.ps1
#   ... -File .\scripts\supabase-setup.ps1 -ProjectRef abcdefghijklmnopqrst
#   ... -File .\scripts\supabase-setup.ps1 -CopySql      (copie supabase\all-in-one.sql dans le presse-papiers, pour le SQL Editor)
#
# Le mot de passe de la base est demandé en saisie masquée, gardé en mémoire le temps du script, jamais écrit sur le disque.
param(
  [string]$ProjectRef = '',
  [switch]$CopySql,
  [switch]$Yes
)

$ErrorActionPreference = 'Stop'
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch { }

function Say($text) { Write-Host ''; Write-Host ('== ' + $text) -ForegroundColor Cyan }
function Stop-Script($text) { Write-Host $text -ForegroundColor Red; exit 1 }

$Root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$SqlAll = Join-Path $Root 'supabase\all-in-one.sql'
$MigDir = Join-Path $Root 'supabase\migrations'
if (-not (Test-Path -LiteralPath $MigDir)) { Stop-Script ('Dossier introuvable : ' + $MigDir) }

if ($CopySql) {
  Get-Content -LiteralPath $SqlAll -Raw -Encoding UTF8 | Set-Clipboard
  Write-Host 'Le SQL complet est dans le presse-papiers.' -ForegroundColor Green
  Write-Host 'Supabase > votre projet > SQL Editor > New query > Ctrl+V > Run.'
  Write-Host "Vous pouvez le relancer sans risque : le script est fait pour pouvoir être rejoué."
  exit 0
}

# npx : lance la CLI Supabase sans l'installer de façon permanente
function Invoke-Supabase {
  $old = $ErrorActionPreference
  $ErrorActionPreference = 'Continue'
  & npx --yes supabase@latest @args | Out-Host
  $code = $LASTEXITCODE
  $ErrorActionPreference = $old
  return $code
}
function Get-SupabaseHelp($sub) {
  $old = $ErrorActionPreference
  $ErrorActionPreference = 'Continue'
  $text = & npx --yes supabase@latest $sub --help 2>&1 | Out-String
  $ErrorActionPreference = $old
  return $text
}
function Show-Fallback {
  Write-Host ''
  Write-Host 'Méthode de secours (sans rien installer) :' -ForegroundColor Yellow
  Write-Host '  1. Relancez ce script avec -CopySql  (le SQL complet va dans le presse-papiers)'
  Write-Host '  2. Supabase > votre projet > SQL Editor > New query > collez > Run'
}

if (-not (Get-Command npx -ErrorAction SilentlyContinue)) {
  Write-Host "Node.js (et npx) n'est pas installé." -ForegroundColor Yellow
  Write-Host 'Installez la version LTS : https://nodejs.org puis rouvrez PowerShell et relancez ce script.'
  Show-Fallback
  exit 1
}

Say '1/4  Votre projet Supabase'
while ($ProjectRef -notmatch '^[a-z]{20}$') {
  if ($ProjectRef -ne '') { Write-Host 'Ce n''est pas un identifiant valide : il faut 20 lettres minuscules, sans chiffres.' -ForegroundColor Yellow }
  Write-Host "L'identifiant est dans l'adresse du tableau de bord : https://supabase.com/dashboard/project/<IDENTIFIANT>"
  $ProjectRef = (Read-Host 'Identifiant du projet').Trim()
}
Write-Host ('Projet : ' + $ProjectRef)

Say '2/4  Connexion à Supabase'
Push-Location $Root
$passwordPlain = $null
try {
  $code = Invoke-Supabase projects list
  if ($code -ne 0) {
    Write-Host "Une fenêtre de navigateur va s'ouvrir pour vous connecter à Supabase."
    $code = Invoke-Supabase login
    if ($code -ne 0) { Show-Fallback; Stop-Script 'Connexion impossible.' }
  } else {
    Write-Host 'Déjà connecté.'
  }

  Say '3/4  Liaison avec le projet'
  $secure = Read-Host 'Mot de passe de la base de données (celui choisi à la création du projet)' -AsSecureString
  $ptr = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
  try { $passwordPlain = [System.Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr) }
  finally { [System.Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr) }
  if (-not $passwordPlain) { Stop-Script 'Mot de passe vide : arrêt.' }
  $env:SUPABASE_DB_PASSWORD = $passwordPlain
  $code = Invoke-Supabase link --project-ref $ProjectRef
  if ($code -ne 0) {
    Write-Host 'La liaison a échoué : vérifiez l''identifiant du projet et le mot de passe (Supabase > Project Settings > Database > Reset database password).' -ForegroundColor Red
    Show-Fallback
    exit 1
  }

  Say '4/4  Envoi de la base'
  # Les versions récentes de la CLI utilisent --remote, les anciennes --linked.
  $help = Get-SupabaseHelp 'db push'
  if ($help -match '--remote') { $target = '--remote' } else { $target = '--linked' }
  Write-Host ('Migrations qui seront appliquées (essai à blanc, ' + $target + ') :')
  $null = Invoke-Supabase db push $target --dry-run
  if (-not $Yes) {
    $answer = Read-Host 'Appliquer ces migrations sur votre projet Supabase ? [o/N]'
    if ($answer -notmatch '^(o|oui|y|yes)$') { Write-Host "Annulé. Rien n'a été modifié."; exit 0 }
  }
  $code = Invoke-Supabase db push $target
  if ($code -ne 0) {
    Write-Host "L'envoi a échoué (voir le message ci-dessus)." -ForegroundColor Red
    Show-Fallback
    exit 1
  }
  Write-Host 'Base de données en place.' -ForegroundColor Green
  Write-Host 'Étape suivante : docs\SETUP.md, section « Premier administrateur » puis « Réglages Auth ».'
} finally {
  $env:SUPABASE_DB_PASSWORD = $null
  $passwordPlain = $null
  Pop-Location
}
