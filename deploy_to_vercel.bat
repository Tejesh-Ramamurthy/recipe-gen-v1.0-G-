@echo off
echo Deploying to Vercel...
echo.
echo NOTE: You may be asked to log in to Vercel and set up the project.
echo.
call npx vercel
if %ERRORLEVEL% NEQ 0 (
    echo Deployment failed or cancelled.
    pause
    exit /b %ERRORLEVEL%
)
echo.
echo Deployment complete! To deploy to production, run: npx vercel --prod
pause
