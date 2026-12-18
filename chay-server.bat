@echo off
chcp 65001 > nul
title Máy chủ Học Tiếng Đức · Menschen A1.1 (Cổng 8001)
cd /d "%~dp0"
cls
echo ================================================================
echo   MÁY CHỦ SỔ HỌC TIẾNG ĐỨC (MENSCHEN A1.1) ĐANG HOẠT ĐỘNG!
echo ================================================================
echo.
echo   [1] Trên máy tính:
echo       http://localhost:8001/index.html
echo.
echo   (Cổng 8001 tách biệt với web tiếng Hàn cổng 8000 nên chạy song song được!)
echo   (Để tắt máy chủ, bấm Ctrl + C hoặc đóng cửa sổ này)
echo ================================================================
echo.
python -m http.server 8001 --bind 0.0.0.0
pause
