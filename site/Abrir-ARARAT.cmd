@echo off
setlocal
cd /d "%~dp0"
set "NEXT_TELEMETRY_DISABLED=1"
set "ARARAT_REVISAO_PRIVADA=0"
set "ARARAT_BUILD_DIR="
set "ARARAT_RAIZ_DEPENDENCIAS="
where node >nul 2>&1 || goto node
where npm >nul 2>&1 || goto node
if not exist node_modules\next\dist\bin\next (
  echo Preparando as dependencias do projeto...
  call npm ci
  if errorlevel 1 goto erro
)
call npm run build
if errorlevel 1 goto erro
node tests\ararat\verifica-repaginacao.mjs
if errorlevel 1 goto erro
node scripts\abrir-local.mjs
if errorlevel 1 goto erro
exit /b 0
:node
echo Instale o Node.js 22 LTS ou 24 LTS, com npm.
:erro
echo Nao foi possivel abrir o site. Confira o aviso acima.
pause
exit /b 1
