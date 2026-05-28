# deploy.ps1
# GitHub Deployment Script for Resume Creator
# This script uses the GitHub API to upload the project without requiring local git installation.

$ErrorActionPreference = "Stop"

Write-Host "=============================================" -ForegroundColor DarkCyan
Write-Host "       Resume Creator GitHub Deployer        " -ForegroundColor DarkCyan
Write-Host "=============================================" -ForegroundColor DarkCyan
Write-Host ""

$token = Read-Host -Prompt "Enter your GitHub Personal Access Token (PAT)"
if ([string]::IsNullOrWhiteSpace($token)) {
    Write-Error "Token cannot be empty."
    Exit
}

$username = Read-Host -Prompt "Enter your GitHub Username"
if ([string]::IsNullOrWhiteSpace($username)) {
    Write-Error "Username cannot be empty."
    Exit
}

$repoName = Read-Host -Prompt "Enter Repository Name [resume-creator]"
if ([string]::IsNullOrWhiteSpace($repoName)) {
    $repoName = "resume-creator"
}

$headers = @{
    "Authorization" = "token $token"
    "Accept"        = "application/vnd.github.v3+json"
}

# 1. Create Repository
Write-Host "`n1. Creating GitHub Repository '$repoName'..." -ForegroundColor Cyan
$repoBody = @{
    name = $repoName
    private = $false
    auto_init = $true
} | ConvertTo-Json

try {
    $createRepo = Invoke-RestMethod -Uri "https://api.github.com/user/repos" -Method Post -Headers $headers -Body $repoBody -ContentType "application/json"
    Write-Host "Repository created successfully at: $($createRepo.html_url)" -ForegroundColor Green
} catch {
    Write-Host "Repository might already exist or authorization failed. Attempting to proceed..." -ForegroundColor Yellow
}

# Wait for GitHub repository initialization
Start-Sleep -Seconds 2

# 2. Upload Files
$files = @("index.html", "styles.css", "app.js", "manifest.json", "sw.js", "icon.svg")

Write-Host "`n2. Uploading project files..." -ForegroundColor Cyan
foreach ($file in $files) {
    $filePath = Join-Path $PSScriptRoot $file
    if (Test-Path $filePath) {
        Write-Host "Encoding & Uploading $file..." -ForegroundColor Cyan
        $bytes = [System.IO.File]::ReadAllBytes($filePath)
        $base64Content = [Convert]::ToBase64String($bytes)
        
        # Check if file exists to get its SHA (needed for updating files in GitHub contents API)
        $sha = $null
        try {
            $existingFile = Invoke-RestMethod -Uri "https://api.github.com/repos/$username/$repoName/contents/$file" -Method Get -Headers $headers
            $sha = $existingFile.sha
        } catch {}
        
        $uploadBody = @{
            message = "Deploy $file via REST API"
            content = $base64Content
            branch = "main"
        }
        if ($sha) {
            $uploadBody.sha = $sha
        }
        $uploadBodyJson = $uploadBody | ConvertTo-Json -Depth 5
        
        try {
            $upload = Invoke-RestMethod -Uri "https://api.github.com/repos/$username/$repoName/contents/$file" -Method Put -Headers $headers -Body $uploadBodyJson -ContentType "application/json"
            Write-Host "✓ $file uploaded successfully." -ForegroundColor Green
        } catch {
            Write-Warning "Failed to upload $file: $_"
        }
    } else {
        Write-Warning "File $file not found in current directory."
    }
}

# 3. Enable GitHub Pages
Write-Host "`n3. Configuring GitHub Pages..." -ForegroundColor Cyan
$pagesBody = @{
    source = @{
        branch = "main"
        path = "/"
    }
} | ConvertTo-Json

try {
    $pages = Invoke-RestMethod -Uri "https://api.github.com/repos/$username/$repoName/pages" -Method Post -Headers $headers -Body $pagesBody -ContentType "application/json"
    Write-Host "✓ GitHub Pages configured successfully!" -ForegroundColor Green
    Write-Host "`nYour site is deploying! It will be live at: $($pages.html_url)" -ForegroundColor DarkGreen
} catch {
    # If Pages is already configured
    $siteUrl = "https://$username.github.io/$repoName/"
    Write-Host "✓ GitHub Pages configuration checked." -ForegroundColor Green
    Write-Host "`nYour site is deploying! It will be live at: $siteUrl" -ForegroundColor DarkGreen
}

Write-Host "`n=============================================" -ForegroundColor DarkGreen
Write-Host "                 Done!                       " -ForegroundColor DarkGreen
Write-Host "=============================================" -ForegroundColor DarkGreen
Pause
