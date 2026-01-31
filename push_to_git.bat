@echo off
echo Initializing Git repository...
git init
git add .
git commit -m "Initial commit of Recipe Genie app"
git branch -M main
git remote add origin https://github.com/Tejesh-Ramamurthy/recipe-geneator-v1.0.git
echo Pushing to GitHub...
git push -u origin main
pause
