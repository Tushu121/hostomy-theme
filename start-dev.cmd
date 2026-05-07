@echo off
cd /d "%~dp0"
echo Starting dev server on http://localhost:9000/
where npm >nul 2>&1
if errorlevel 1 (
  echo npm not found in PATH. Using node to run Astro from this folder...
  where node >nul 2>&1
  if errorlevel 1 (
    echo ERROR: Install Node.js from https://nodejs.org/ ^(includes npm^), then run this again.
    pause
    exit /b 1
  )
  node node_modules\astro\astro.js dev --port 9000 --host
) else (
  npm run dev
)
pause
