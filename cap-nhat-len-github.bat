@echo off
chcp 65001 > nul
title Đồng bộ Sổ học Tiếng Đức lên GitHub...
cd /d "%~dp0"
cls
echo ================================================================
echo   ĐANG ĐỒNG BỘ SỔ HỌC TIẾNG ĐỨC LÊN GITHUB PAGES...
echo ================================================================
echo.

copy /y "index.html" "so-hoc-tieng-duc.html" > nul

git add .
git commit -m "Cập nhật nội dung Tiếng Đức Menschen A1.1 (%date% %time%)"

echo.
echo Đang đẩy mã nguồn lên GitHub (origin main)...
git push -u origin main

echo.
echo ================================================================
echo   ✓ HOÀN THÀNH!
echo   Trang web online sẽ cập nhật sau khoảng 30 giây.
echo ================================================================
echo.
timeout /t 5
