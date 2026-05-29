# PowerShell Automated Deployment Script for AECODE Learning App
# =========================================================================

$ErrorActionPreference = "Stop"

Write-Host "=========================================================" -ForegroundColor Cyan
Write-Host "   INICIANDO DESPLIEGUE AUTOMATIZADO DE LA APP EN GITHUB   " -ForegroundColor Cyan
Write-Host "=========================================================" -ForegroundColor Cyan

# Step 1: Initialize Git if not already done
if (-not (Test-Path ".git")) {
    Write-Host "[Git] Inicializando repositorio Git local..." -ForegroundColor Yellow
    git init
    git branch -M main
} else {
    Write-Host "[Git] Repositorio Git local ya inicializado." -ForegroundColor Green
}

# Step 2: Add files and commit
Write-Host "[Git] Agregando archivos al escenario..." -ForegroundColor Yellow
git add .

Write-Host "[Git] Confirmando cambios locales (Commit)..." -ForegroundColor Yellow
git commit -m "feat: rebrand to AECODE with animated mascot Aecodito and geotechnics simulations" --allow-empty

# Step 3: Check GitHub CLI authentication
Write-Host "[GitHub CLI] Verificando sesión activa..." -ForegroundColor Yellow
try {
    $authStatus = gh auth status 2>&1
    Write-Host "[GitHub CLI] Autenticación verificada con éxito." -ForegroundColor Green
} catch {
    Write-Error "Error: No se detectó sesión activa en GitHub CLI. Por favor ejecuta 'gh auth login' en la consola primero para autenticarte."
    exit 1
}

# Step 4: Verify or Create GitHub Repository
$repoName = "learning-app"
Write-Host "[GitHub CLI] Comprobando si el repositorio '$repoName' existe en tu cuenta..." -ForegroundColor Yellow

$repoExists = $false
try {
    # Check if the repo already exists on the authenticated user's remote
    $viewRepo = gh repo view $repoName 2>&1
    if ($viewRepo -notmatch "could not resolve to a Repository") {
        $repoExists = $true
    }
} catch {
    # Repo doesn't exist
    $repoExists = $false
}

if ($repoExists) {
    Write-Host "[GitHub CLI] El repositorio '$repoName' ya existe en GitHub. Vinculando y actualizando..." -ForegroundColor Green
    try {
        # Try to push to existing remote main branch
        git push -u origin main
    } catch {
        Write-Host "Nota: No se pudo subir directamente. Intentando re-vincular..." -ForegroundColor Yellow
        # If remote origin isn't set, set it
        $remoteTest = git remote get-url origin 2>&1
        if ($remoteTest -like "*fatal*") {
            $user = gh api user --jq '.login'
            $remoteUrl = "https://github.com/$user/$repoName.git"
            git remote add origin $remoteUrl
            git push -u origin main
        } else {
            git push -u origin main
        }
    }
} else {
    Write-Host "[GitHub CLI] El repositorio '$repoName' no existe. Creándolo ahora..." -ForegroundColor Yellow
    # Create the repository and push local source directly
    gh repo create $repoName --public --source=. --remote=origin --push
    Write-Host "[GitHub CLI] ¡Repositorio '$repoName' creado y subido con éxito!" -ForegroundColor Green
}

Write-Host "=========================================================" -ForegroundColor Green
Write-Host "   ¡DESPLIEGUE COMPLETADO EXITOSAMENTE EN TU GITHUB!     " -ForegroundColor Green
Write-Host "=========================================================" -ForegroundColor Green
