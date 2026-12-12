@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ============================================================
echo   KINGPLACE - Mo web cho Dien thoai qua chung mang Wi-Fi
echo ============================================================
echo.
echo [1/2] Dang kiem tra quyen mo cong 8765 trong mang Wi-Fi LAN...
netsh http show urlacl url=http://+:8765/ | findstr /i "8765" >nul 2>&1
if errorlevel 1 (
    echo   -> Lan dau can cap quyen HTTP va Firewall cho cong 8765...
    netsh http add urlacl url=http://+:8765/ user=Everyone >nul 2>&1
    netsh advfirewall firewall add rule name="Kingplace Mobile LAN 8765" dir=in action=allow protocol=TCP localport=8765 profile=private >nul 2>&1
)
echo [2/2] Dang khoi dong may chu Kingplace (Port 8765)...
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0mo-web.ps1" -Port 8765 -Lan
pause
