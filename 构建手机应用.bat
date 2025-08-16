@echo off
chcp 65001 >nul
echo ========================================
echo    English Reader 手机应用构建工具
echo ========================================
echo.

echo 检查 Node.js 是否安装...
node --version >nul 2>&1
if errorlevel 1 (
    echo 错误: 未找到 Node.js
    echo 请先安装 Node.js: https://nodejs.org/
    pause
    exit /b 1
)

echo 检查 Cordova 是否安装...
cordova --version >nul 2>&1
if errorlevel 1 (
    echo 正在安装 Cordova...
    npm install -g cordova
    if errorlevel 1 (
        echo Cordova 安装失败
        pause
        exit /b 1
    )
)

echo Cordova 已安装
echo.

echo 检查 Android 开发环境...
echo.

if "%JAVA_HOME%"=="" (
    echo 警告: 未设置 JAVA_HOME 环境变量
    echo 请安装 JDK 8 或更高版本
    echo 下载地址: https://adoptium.net/
    echo.
)

if "%ANDROID_HOME%"=="" (
    echo 警告: 未设置 ANDROID_HOME 环境变量
    echo 请安装 Android SDK
    echo 下载地址: https://developer.android.com/studio
    echo.
)

echo.
echo 开始构建手机应用...
echo.

echo 清理之前的构建...
if exist "platforms" rmdir /s /q "platforms"
if exist "plugins" rmdir /s /q "plugins"
if exist "www" rmdir /s /q "www"

echo 准备应用文件...
mkdir "www"
copy "index.html" "www\"
copy "styles.css" "www\"
copy "mobile-styles.css" "www\"
copy "mobile-version.js" "www\"
copy "manifest.json" "www\"
copy "sample.txt" "www\"
copy "sample_text.txt" "www\"

echo 添加 Android 平台...
cordova platform add android

echo 添加插件...
cordova plugin add cordova-plugin-device
cordova plugin add cordova-plugin-file
cordova plugin add cordova-plugin-inappbrowser
cordova plugin add cordova-plugin-network-information
cordova plugin add cordova-plugin-splashscreen
cordova plugin add cordova-plugin-statusbar
cordova plugin add cordova-plugin-whitelist

echo 构建 Android 应用...
cordova build android

if errorlevel 1 (
    echo 构建失败！
    echo.
    echo 可能的原因：
    echo 1. Android SDK 未正确安装
    echo 2. JAVA_HOME 环境变量未设置
    echo 3. ANDROID_HOME 环境变量未设置
    echo 4. 缺少必要的 Android 构建工具
    echo.
    echo 请检查开发环境配置后重试
    pause
    exit /b 1
)

echo.
echo 构建成功！
echo.
echo 应用文件位置：
echo platforms\android\app\build\outputs\apk\debug\app-debug.apk
echo.
echo 下一步操作：
echo 1. 将 APK 文件传输到手机
echo 2. 在手机设置中允许"未知来源"应用安装
echo 3. 安装 APK 文件
echo 4. 开始使用 English Reader！
echo.
echo 恭喜！您的手机应用已构建完成！
pause
