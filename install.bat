@echo off
echo 正在安装 English Reader 依赖...
echo.

REM 检查 Node.js 是否安装
node --version >nul 2>&1
if errorlevel 1 (
    echo 错误: 未找到 Node.js，请先安装 Node.js
    echo 下载地址: https://nodejs.org/
    pause
    exit /b 1
)

REM 检查 npm 是否可用
npm --version >nul 2>&1
if errorlevel 1 (
    echo 错误: 未找到 npm，请检查 Node.js 安装
    pause
    exit /b 1
)

echo Node.js 版本:
node --version
echo npm 版本:
npm --version
echo.

echo 开始安装依赖...
npm install

if errorlevel 1 (
    echo.
    echo 安装失败，尝试使用淘宝镜像...
    npm config set registry https://registry.npmmirror.com
    npm install
)

if errorlevel 1 (
    echo.
    echo 安装仍然失败，请检查网络连接或手动安装
    pause
    exit /b 1
)

echo.
echo 依赖安装完成！
echo.
echo 现在可以运行以下命令启动应用:
echo npm run dev
echo.
pause
