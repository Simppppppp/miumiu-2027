@echo off
chcp 65001 >nul
cd /d "%~dp0"
git add -A
git commit -m "Cap nhat thiep"
git push
echo.
echo Xong. Doi khoang 1 phut roi mo lai link thiep.
pause
