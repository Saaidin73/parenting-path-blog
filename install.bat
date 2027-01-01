@echo off
set NPM_CONFIG_PREFER_OFFLINE=false
set NPM_CONFIG_CACHE_MIN=0
set NPM_CONFIG_FETCH_RETRY_MINTIMEOUT=10000
set NPM_CONFIG_FETCH_RETRY_MAXTIMEOUT=60000
"C:\Program Files\nodejs\node.exe" "C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js" install --no-audit --no-fund --prefer-offline=false 2>&1
echo EXIT_CODE: %ERRORLEVEL%
