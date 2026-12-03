@echo off
setlocal
pushd "%~dp0" || exit /b 1

git add .
if errorlevel 1 goto :finish

git commit -m "a"
if errorlevel 1 goto :finish

git push

:finish
set "result=%errorlevel%"
popd
exit /b %result%
