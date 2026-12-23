@echo off
setlocal
set "PATH=%~dp0.tools\node-v26.15.1-win-x64;%PATH%"
call npm.cmd %*
