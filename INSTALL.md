# English Reader 安装指南

## 系统要求

### 必需软件
- **Node.js** 16.0 或更高版本
- **npm** (Node.js 包管理器，通常随Node.js一起安装)

### 支持的操作系统
- Windows 10/11
- macOS 10.14+
- Linux (Ubuntu 18.04+, CentOS 7+)

## 安装步骤

### 1. 安装 Node.js

#### Windows 用户
1. 访问 [Node.js 官网](https://nodejs.org/)
2. 下载 LTS 版本 (推荐)
3. 运行安装程序，按照向导完成安装
4. 验证安装：
   ```bash
   node --version
   npm --version
   ```

#### macOS 用户
使用 Homebrew 安装：
```bash
brew install node
```

#### Linux 用户
Ubuntu/Debian:
```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs
```

CentOS/RHEL:
```bash
curl -fsSL https://rpm.nodesource.com/setup_lts.x | sudo bash -
sudo yum install -y nodejs
```

### 2. 下载项目

#### 方法一：直接下载
1. 下载项目文件到本地目录
2. 解压文件到目标文件夹

#### 方法二：使用 Git (推荐)
```bash
git clone <repository-url>
cd english-reader
```

### 3. 安装项目依赖

在项目目录中运行：
```bash
npm install
```

### 4. 运行应用

#### 开发模式 (推荐首次使用)
```bash
npm run dev
```

#### 生产模式
```bash
npm start
```

## 常见问题

### Q: 提示 "npm 不是内部或外部命令"
**A:** 需要安装 Node.js，请参考步骤1

### Q: 安装依赖时出现网络错误
**A:** 可以尝试以下解决方案：
```bash
# 使用淘宝镜像
npm config set registry https://registry.npmmirror.com

# 或者使用 yarn
npm install -g yarn
yarn install
```

### Q: 运行时出现权限错误
**A:** 
- Windows: 以管理员身份运行命令提示符
- macOS/Linux: 使用 sudo 运行命令

### Q: 应用无法启动
**A:** 检查以下几点：
1. Node.js 版本是否符合要求
2. 所有依赖是否正确安装
3. 查看错误日志信息

## 开发环境设置

### 1. 安装开发工具
```bash
npm install -g electron-builder
```

### 2. 构建应用
```bash
npm run build
```

### 3. 调试模式
```bash
npm run dev
```

## 文件结构说明

```
english-reader/
├── main.js              # 主进程文件
├── renderer.js          # 渲染进程文件
├── database.js          # 数据库管理
├── index.html           # 主界面
├── styles.css           # 样式文件
├── package.json         # 项目配置
├── README.md           # 项目说明
├── INSTALL.md          # 安装指南
├── sample.txt          # 示例文本文件
└── data/               # 数据目录 (自动创建)
    └── english_reader.db # SQLite数据库
```

## 技术支持

如果遇到安装问题，请：

1. 检查系统要求是否满足
2. 查看错误日志信息
3. 参考常见问题部分
4. 提交 Issue 到项目仓库

## 更新说明

### 版本更新
```bash
# 拉取最新代码
git pull origin main

# 重新安装依赖
npm install

# 运行应用
npm start
```

---

**注意**: 首次运行可能需要一些时间来下载依赖包，请耐心等待。
