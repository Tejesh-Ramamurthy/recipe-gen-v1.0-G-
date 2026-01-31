@echo off
echo Committing changes...
git add .
set /p commit_msg="Enter commit message: "
git commit -m "%commit_msg%"
echo Pushing to main...
git push origin main
pause
