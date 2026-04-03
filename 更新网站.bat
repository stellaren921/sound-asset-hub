@echo off
chcp 65001 >nul
echo ======================================
echo   Sound Asset Hub 一键更新
echo ======================================
echo.

cd /d "C:\Users\stellaren\sound-asset-hub"

echo [1/3] 检查文件变更...
git status

echo.
echo [2/3] 提交更新...
git add index.html standalone.html
git commit -m "更新音效资产数据 %date% %time:~0,8%"

echo.
echo [3/3] 推送到 GitHub Pages...
git push origin master

echo.
echo ======================================
echo   更新完成！网站将在 1-2 分钟后生效
echo   https://stellaren921.github.io/sound-asset-hub/
echo ======================================
pause
