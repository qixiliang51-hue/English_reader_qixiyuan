@echo off
echo 启动 English Reader...
echo.

REM 检查 node_modules 是否存在
if not exist "node_modules" (
    echo 错误: 未找到 node_modules 目录
    echo 请先运行 install.bat 安装依赖
    pause
    exit /b 1
)

REM 检查 package.json 是否存在
if not exist "package.json" (
    echo 错误: 未找到 package.json 文件
    pause
    exit /b 1
)

echo 正在启动应用...
npm run dev

if errorlevel 1 (
    echo.
    echo 启动失败，请检查错误信息
    pause
    exit /b 1
)

pause
