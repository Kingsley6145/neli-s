# Git setup script for Neli's project
$repoPath = "C:\Users\admin\Desktop\Projects 2.0\Neli's"
Set-Location $repoPath

# Initialize git repository
git init

# Add remote repository
git remote add origin https://github.com/Kingsley6145/neli-s.git

# Add all files
git add .

# Make initial commit
git commit -m "Initial commit"

# Push to GitHub (main branch)
git branch -M main
git push -u origin main

Write-Host "Repository successfully pushed to GitHub!"
