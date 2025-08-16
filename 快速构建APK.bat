@echo off
chcp 65001 >nul
echo ========================================
echo    English Reader 快速 APK 构建工具
echo ========================================
echo.

echo 正在为您创建手机安装包...
echo.

echo 检查构建环境...

if not exist "build-temp" mkdir "build-temp"
cd "build-temp"

echo 准备应用文件...
copy "..\index.html" "."
copy "..\styles.css" "."
copy "..\mobile-styles.css" "."
copy "..\mobile-version.js" "."
copy "..\manifest.json" "."
copy "..\sample.txt" "."
copy "..\sample_text.txt" "."

echo.
echo 选择构建方式：
echo.
echo 1. 使用在线APK构建服务（推荐）
echo 2. 使用本地Cordova构建
echo 3. 创建PWA安装包
echo.

set /p choice="请选择 (1-3): "

if "%choice%"=="1" goto online_build
if "%choice%"=="2" goto cordova_build
if "%choice%"=="3" goto pwa_build
goto invalid_choice

:online_build
echo.
echo 在线APK构建服务
echo.
echo 推荐使用以下在线服务：
echo.
echo AppInventor (MIT):
echo    https://appinventor.mit.edu/
echo    免费，适合初学者
echo.
echo BuildFire:
echo    https://buildfire.com/
echo    功能强大，有免费版本
echo.
echo AppGyver:
echo    https://www.appgyver.com/
echo    无代码开发，免费使用
echo.
echo 使用步骤：
echo 1. 访问上述任一网站
echo 2. 注册免费账户
echo 3. 创建新项目
echo 4. 上传我们的HTML/CSS/JS文件
echo 5. 配置应用信息
echo 6. 生成APK文件
echo.
echo 提示：AppInventor 最适合初学者使用
pause
goto end

:cordova_build
echo.
echo 本地Cordova构建
echo.
echo 需要安装以下软件：
echo 1. Node.js (https://nodejs.org/)
echo 2. Cordova (npm install -g cordova)
echo 3. Java JDK 8+ (https://adoptium.net/)
echo 4. Android Studio (https://developer.android.com/studio)
echo.
echo 安装完成后，运行 "构建手机应用.bat"
pause
goto end

:pwa_build
echo.
echo PWA安装包创建
echo.
echo 创建PWA应用，可以添加到主屏幕：
echo.
echo 1. 在手机浏览器中打开应用
echo 2. 选择"添加到主屏幕"
echo 3. 获得类似原生应用的体验
echo.
echo PWA优势：
echo - 无需安装，直接使用
echo - 支持离线功能
echo - 自动更新
echo - 节省存储空间
echo.
echo 现在就可以使用PWA版本！
pause
goto end

:invalid_choice
echo.
echo 无效选择，请输入 1-3
pause
goto end

:end
echo.
echo 更多信息请查看：
echo - 手机传输使用说明.txt
echo - 移动端使用说明.txt
echo.
echo 祝您使用愉快！
pause
