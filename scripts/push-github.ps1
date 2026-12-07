# Envoie le code vers GitHub en une commande (Windows PowerShell 5.1 ou PowerShell 7).
# N'efface rien dans le dépôt, ne force jamais l'envoi (pas de --force).
#
#   powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\push-github.ps1
#   ... -File .\scripts\push-github.ps1 -Yes -GrantTeams        (sans question + droits d'accès des 6 équipes via gh)
#   ... -File .\scripts\push-github.ps1 -DryRun                (montre ce qui serait envoyé, n'envoie rien)
#
# Options : -Org -Repo -Branch -Dest -RemoteUrl -Message -Yes -GrantTeams -DryRun
param(
  [string]$Org = 'innovate-team-ci',
  [string]$Repo = 'innovate-platform',
  [string]$Branch = 'main',
  [string]$Dest = '',
  [string]$RemoteUrl = '',
  [string]$Message = '',
  [switch]$Yes,
  [switch]$GrantTeams,
  [switch]$DryRun
)

$ErrorActionPreference = 'Stop'
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch { }

function Say($text) { Write-Host ''; Write-Host ('== ' + $text) -ForegroundColor Cyan }
function Stop-Script($text) { Write-Host $text -ForegroundColor Red; exit 1 }

# git : affiche sa sortie, lève une erreur si git échoue
function GitRun {
  $old = $ErrorActionPreference
  $ErrorActionPreference = 'Continue'
  & git @args | Out-Host
  $code = $LASTEXITCODE
  $ErrorActionPreference = $old
  if ($code -ne 0) { throw ('git ' + ($args -join ' ') + ' a échoué (code ' + $code + ')') }
}
# git : renvoie seulement le code de sortie, sans rien afficher
function GitCode {
  $old = $ErrorActionPreference
  $ErrorActionPreference = 'Continue'
  & git @args *> $null
  $code = $LASTEXITCODE
  $ErrorActionPreference = $old
  return $code
}
# git : renvoie la sortie texte (ou $null si git échoue)
function GitOut {
  $old = $ErrorActionPreference
  $ErrorActionPreference = 'Continue'
  $out = & git @args 2>$null
  $code = $LASTEXITCODE
  $ErrorActionPreference = $old
  if ($code -ne 0) { return $null }
  return $out
}

# Même contrôle que scripts/check-secrets.sh, écrit en PowerShell (pas besoin de bash).
function Test-Secrets($root) {
  Push-Location $root
  try {
    $files = @(GitOut -c core.quotepath=false ls-files --cached --others --exclude-standard)
    $badName = '(^|/)(\.env(\..*)?|config\.php|[^/]*\.pem|[^/]*\.key|\.supabase-db-password.*)$'
    $okName = '(^|/)(\.env\.example|config\.sample\.php)$'
    $bad = @($files | Where-Object { ($_ -match $badName) -and ($_ -notmatch $okName) })
    if ($bad.Count -gt 0) {
      Write-Host 'Fichiers sensibles détectés (ne jamais les pousser) :' -ForegroundColor Red
      $bad | ForEach-Object { Write-Host ('  ' + $_) -ForegroundColor Red }
      return $false
    }
    $skip = '^(docs/|supabase/tests/)|package-lock\.json$|\.(png|jpg|jpeg|gif|webp|ico|woff2?|zip|pdf|mp4)$'
    $pat = 'sb_secret_[A-Za-z0-9_-]{10,}|eyJ[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{15,}|ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|gho_[A-Za-z0-9]{30,}|postgres(ql)?://[^:@/ ]+:[^@/ ]{6,}@'
    $found = @()
    foreach ($f in $files) {
      if (-not $f) { continue }
      if ($f -match $skip) { continue }
      if (-not (Test-Path -LiteralPath $f -PathType Leaf)) { continue }
      $hit = Select-String -LiteralPath $f -Pattern $pat -CaseSensitive -List -ErrorAction SilentlyContinue
      if ($hit) { $found += $f }
    }
    if ($found.Count -gt 0) {
      Write-Host 'Clé ou mot de passe probable dans ces fichiers :' -ForegroundColor Red
      $found | ForEach-Object { Write-Host ('  ' + $_) -ForegroundColor Red }
      return $false
    }
    Write-Host 'OK : aucun secret détecté.' -ForegroundColor Green
    return $true
  } finally { Pop-Location }
}

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Stop-Script "Git n'est pas installé : https://git-scm.com/downloads (puis rouvrez PowerShell)."
}

$Src = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
if ($Dest -eq '') { $Dest = Join-Path $HOME 'innovate-platform' }
if ($RemoteUrl -ne '') { $Url = $RemoteUrl } else { $Url = 'https://github.com/' + $Org + '/' + $Repo + '.git' }

Say '1/5  Dépôt local'
if (Test-Path -LiteralPath (Join-Path $Src '.git')) {
  $Dest = $Src
  Write-Host ('Vous êtes déjà dans un dépôt Git : ' + $Dest)
} elseif (Test-Path -LiteralPath (Join-Path $Dest '.git')) {
  Write-Host ('Dépôt déjà cloné : ' + $Dest)
} else {
  Write-Host ('Clonage de ' + $Url + ' dans ' + $Dest + ' (GitHub peut vous demander de vous connecter dans le navigateur)')
  GitRun clone $Url $Dest
}
Set-Location -LiteralPath $Dest
if ((GitCode remote get-url origin) -ne 0) { GitRun remote add origin $Url }
$null = GitCode fetch origin
$remoteBranch = 'origin/' + $Branch
$remoteHasBranch = ((GitCode rev-parse --verify -q $remoteBranch) -eq 0)
if ($remoteHasBranch) {
  if ((GitCode checkout -q $Branch) -ne 0) { GitRun checkout -q -b $Branch $remoteBranch }
  if ((GitCode merge --ff-only $remoteBranch) -ne 0) {
    Stop-Script "Votre copie locale a divergé de GitHub. Arrêt, rien n'a été envoyé. Faites d'abord : git pull --rebase origin $Branch"
  }
} else {
  GitRun checkout -q -B $Branch
}

if ($Src -ne $Dest) {
  Say "2/5  Copie des fichiers (rien n'est supprimé dans le dépôt)"
  $xd = @('.git', 'node_modules', '.next', '.vercel', '.netlify')
  $xf = @('.env', '.env.local', '.env.production', '.env.development', 'config.php', '*.zip', '*.pem', '*.key', '.supabase-db-password*')
  & robocopy $Src $Dest /E /XD @xd /XF @xf /NFL /NDL /NJH /NJS /NP | Out-Null
  if ($LASTEXITCODE -ge 8) { Stop-Script ('La copie a échoué (robocopy code ' + $LASTEXITCODE + ').') }
} else {
  Say '2/5  Copie : inutile (vous êtes déjà dans le dépôt)'
}

Say '3/5  Contrôle anti-secrets'
if (-not (Test-Secrets $Dest)) { Stop-Script "Arrêt : rien n'a été envoyé. Retirez ces fichiers puis relancez." }

Say '4/5  Préparation du commit'
GitRun add -A
if ((GitCode diff --cached --quiet) -eq 0) {
  Write-Host 'Rien de nouveau à envoyer : GitHub est déjà à jour.'
} else {
  $changes = @(GitOut diff --cached --name-status)
  Write-Host ([string]$changes.Count + ' fichier(s) à envoyer. Exemples :')
  $changes | Select-Object -First 8 | ForEach-Object { Write-Host ('  ' + $_) }
  $modified = @($changes | Where-Object { $_ -match '^M' })
  if (($modified.Count -gt 0) -and $remoteHasBranch -and ($Src -ne $Dest)) {
    Write-Host ('ATTENTION : ' + $modified.Count + ' fichier(s) déjà présents sur GitHub vont être remplacés par votre version locale (lignes M).') -ForegroundColor Yellow
    Write-Host "Si un coéquipier les a modifiés sur GitHub, ses changements seront écrasés dans cette version (ils restent dans l'historique Git)." -ForegroundColor Yellow
  }
  if ($DryRun) {
    Write-Host "Mode essai (-DryRun) : rien n'a été commité ni envoyé." -ForegroundColor Yellow
    exit 0
  }
  if (-not $Yes) {
    $answer = Read-Host ('Envoyer vers ' + $Url + ' (branche ' + $Branch + ') ? [o/N]')
    if ($answer -notmatch '^(o|oui|y|yes)$') { Write-Host "Annulé. Rien n'a été envoyé."; exit 0 }
  }
  $who = GitOut config user.name
  $mail = GitOut config user.email
  if ((-not $who) -or (-not $mail)) {
    Stop-Script "Git ne connaît pas votre identité. Tapez :  git config --global user.name `"Votre nom`"  puis  git config --global user.email `"vous@exemple.com`"  et relancez."
  }
  if ($Message -eq '') {
    if ((GitCode rev-parse --verify -q HEAD) -eq 0) { $Message = 'Mise à jour de la plateforme Innovate' }
    else { $Message = 'Plateforme Innovate : site Next.js, base Supabase, site PHP v9' }
  }
  GitRun commit -q -m $Message
}

Say '5/5  Envoi vers GitHub'
if ((GitCode rev-parse --verify -q HEAD) -eq 0) {
  try {
    GitRun push -u origin ('HEAD:' + $Branch)
  } catch {
    Write-Host "L'envoi a été refusé (quelqu'un a peut-être poussé avant vous, ou vous n'avez pas le droit d'écriture)." -ForegroundColor Red
    Write-Host ('Rien n''a été forcé. Faites :  git pull --rebase origin ' + $Branch + '  puis relancez ce script.') -ForegroundColor Red
    exit 1
  }
  Write-Host ('Terminé : https://github.com/' + $Org + '/' + $Repo) -ForegroundColor Green
} else {
  Write-Host 'Aucun commit à envoyer.'
}

if ($GrantTeams) {
  Say 'Équipes : accès au dépôt'
  if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
    Write-Host "L'outil gh (GitHub CLI) est absent : https://cli.github.com puis  gh auth login. Étape ignorée." -ForegroundColor Yellow
  } else {
    foreach ($pair in @('developpement:maintain', 'securite:push', 'base-de-donnees:push', 'design:push', 'ia:push', 'communication:triage')) {
      $slug = $pair.Split(':')[0]
      $perm = $pair.Split(':')[1]
      $old = $ErrorActionPreference
      $ErrorActionPreference = 'Continue'
      & gh api --method PUT ('orgs/' + $Org + '/teams/' + $slug + '/repos/' + $Org + '/' + $Repo) -f ('permission=' + $perm) *> $null
      $code = $LASTEXITCODE
      $ErrorActionPreference = $old
      if ($code -eq 0) { Write-Host ('  OK  équipe ' + $slug + ' -> ' + $perm) }
      else { Write-Host ('  !!  équipe ' + $slug + " : échec (nom différent ? droits d'organisation ?). À régler dans Settings > Collaborators and teams.") -ForegroundColor Yellow }
    }
  }
}
