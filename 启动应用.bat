@echo off
echo 正在启动 English Reader...
echo.

REM 检查 index.html 是否存在
if not exist "index.html" (
    echo 错误: 未找到 index.html 文件
    pause
    exit /b 1
)

echo 正在在浏览器中打开应用...
start index.html

echo.
echo 应用已启动！
echo 如果浏览器没有自动打开，请手动双击 index.html 文件
echo.
pause
