@echo off
chcp 65001 >nul
echo Dang quet thu muc books\ va cap nhat danh muc sach...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0cap-nhat-sach.ps1"
echo.
pause
