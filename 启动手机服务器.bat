@echo off
chcp 65001 >nul
echo 正在启动 English Reader 手机服务器...
echo.

echo 检查 Python 是否安装...
python --version >nul 2>&1
if errorlevel 1 (
    echo 错误: 未找到 Python，请先安装 Python
    echo 下载地址: https://www.python.org/downloads/
    pause
    exit /b 1
)

echo Python 已安装，正在启动服务器...
echo.

echo 获取本机IP地址...
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do (
    set IP=%%a
    goto :found_ip
)

:found_ip
set IP=%IP: =%
echo 本机IP地址: %IP%
echo.

echo 服务器启动中...
echo 请在手机浏览器中访问: http://%IP%:8000
echo.
echo 确保手机和电脑连接同一个WiFi网络
echo.
echo 按 Ctrl+C 停止服务器
echo.

echo 启动Python服务器...
python -m http.server 8000

pause
