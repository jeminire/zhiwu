# 知吾网站本地启动指南

本指南详细说明如何在本地环境中安装依赖、启动开发服务器和构建项目。

---

## 📋 前置要求

在开始之前，请确保您的系统已安装以下软件：

| 软件 | 最低版本 | 检查命令 | 安装链接 |
|------|----------|----------|----------|
| Node.js | 18.x+ | `node -v` | https://nodejs.org/ |
| npm | 9.x+ | `npm -v` | 随 Node.js 安装 |
| Git | 2.x+ | `git --version` | https://git-scm.com/ |

> **推荐**：使用 Node.js 20.x 或更高版本以获得最佳性能。

---

## 🚀 快速启动

### 步骤 1：进入项目目录

```bash
cd d:\知吾\zhiwu
```

### 步骤 2：安装依赖

```bash
npm install
```

如果遇到网络问题，可以使用国内镜像：

```bash
npm install --registry=https://registry.npmmirror.com
```

### 步骤 3：启动开发服务器

```bash
npm run dev
```

启动成功后，在浏览器中访问：**http://localhost:4321**

---

## 📦 详细依赖安装说明

### 使用 npm（默认）

```bash
# 标准安装
npm install

# 使用国内镜像加速
npm install --registry=https://registry.npmmirror.com

# 清除缓存后重新安装（如遇到问题）
npm cache clean --force
npm install
```

### 使用 yarn（可选）

如果您偏好使用 yarn：

```bash
# 安装 yarn（如未安装）
npm install -g yarn

# 安装项目依赖
yarn install
```

### 使用 pnpm（可选）

如果您偏好使用 pnpm：

```bash
# 安装 pnpm（如未安装）
npm install -g pnpm

# 安装项目依赖
pnpm install
```

---

## 🛠️ 可用命令

项目提供了以下 npm 脚本命令：

| 命令 | 说明 | 使用场景 |
|------|------|----------|
| `npm run dev` | 启动开发服务器（热更新） | 本地开发调试 |
| `npm run build` | 构建生产版本 | 部署前构建 |
| `npm run preview` | 预览构建结果 | 验证生产版本 |
| `npm run astro` | 执行 Astro CLI 命令 | 其他 Astro 操作 |

### 开发服务器选项

```bash
# 默认启动（localhost:4321）
npm run dev

# 指定端口
npm run dev -- --port 3000

# 允许外部访问
npm run dev -- --host 0.0.0.0

# 同时指定端口和主机
npm run dev -- --host 0.0.0.0 --port 3000
```

---

## 🏗️ 构建与预览

### 构建生产版本

```bash
npm run build
```

构建完成后，静态文件将生成在 `dist/` 目录中。

### 预览构建结果

```bash
npm run preview
```

预览服务器通常在 **http://localhost:4322** 启动。

---

## ❗ 常见问题解决

### 1. 依赖安装失败

**症状**：`npm install` 报错或卡住

**解决方案**：
```bash
# 方案 A：使用国内镜像
npm install --registry=https://registry.npmmirror.com

# 方案 B：清除缓存后重试
npm cache clean --force
rm -rf node_modules package-lock.json
npm install

# 方案 C：检查 Node.js 版本
node -v  # 确保 >= 18.x
```

### 2. 端口被占用

**症状**：`Port 4321 is already in use`

**解决方案**：
```bash
# 方案 A：使用其他端口
npm run dev -- --port 4322

# 方案 B：查找并关闭占用端口的进程（Windows）
netstat -ano | findstr :4321
taskkill /PID <进程ID> /F

# 方案 C：查找并关闭占用端口的进程（macOS/Linux）
lsof -i :4321
kill -9 <PID>
```

### 3. TypeScript 类型错误

**症状**：编辑器显示 `找不到模块 "astro:content"`

**解决方案**：
- 确保 `src/env.d.ts` 文件存在且包含正确的类型引用
- 重启编辑器或 TypeScript 服务
- 运行 `npm run dev` 一次以生成类型文件

### 4. 热更新不工作

**症状**：修改文件后页面不自动刷新

**解决方案**：
```bash
# 重启开发服务器
# 按 Ctrl+C 停止，然后重新运行
npm run dev
```

### 5. Windows PowerShell 执行策略问题

**症状**：脚本执行被阻止

**解决方案**：
```bash
# 临时允许脚本执行（推荐）
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass

# 或使用 .cmd 版本的命令
npm.cmd install
npm.cmd run dev
```

---

## 📁 项目结构概览

```
zhiwu/
├── src/
│   ├── layouts/           # 页面布局模板
│   │   └── BaseLayout.astro
│   ├── components/        # UI 组件
│   │   ├── global/        # 全局组件（Header, Footer）
│   │   ├── ui/            # 基础 UI（Button, Card）
│   │   ├── sections/      # 页面区块组件
│   │   └── widgets/       # Vue 交互组件
│   ├── content/           # MDX 内容文件
│   │   ├── notes/         # 笔记内容
│   │   └── log/           # 日志内容
│   ├── pages/             # 路由页面
│   │   ├── index.astro    # 首页
│   │   ├── about.astro    # 关于页
│   │   ├── work.astro     # 作品页
│   │   ├── notes.astro    # 笔记列表
│   │   ├── log.astro      # 日志页
│   │   ├── sports.astro   # 运动页
│   │   └── lab.astro      # 实验室
│   ├── styles/            # 全局样式
│   └── content.config.ts  # 内容配置
├── public/                # 静态资源
├── astro.config.mjs       # Astro 配置
├── package.json           # 项目配置
└── tsconfig.json          # TypeScript 配置
```

---

## 🌐 页面路由

| URL | 页面 | 说明 |
|-----|------|------|
| `/` | 首页 | 个人介绍、最新动态 |
| `/about` | 关于 | 个人故事、成长轨迹 |
| `/work` | 作品 | 项目作品集展示 |
| `/notes` | 笔记 | 技术笔记列表 |
| `/notes/[slug]` | 笔记详情 | 具体笔记内容 |
| `/log` | 日志 | 旅行、日常、书影音 |
| `/sports` | 运动 | 运动数据、训练记录 |
| `/lab` | 实验室 | 创意实验、互动工具 |

---

## 🔧 技术栈

- **框架**：Astro 7.x
- **UI 库**：Vue 3.x（交互组件）
- **内容**：MDX（Markdown + JSX）
- **样式**：Tailwind CSS
- **语言**：TypeScript

---

## 💡 开发提示

### 推荐的 VS Code 扩展

1. **Astro** - Astro 官方扩展
2. **Vue - Official** - Vue 语法支持
3. **MDX** - MDX 语法支持
4. **Tailwind CSS IntelliSense** - Tailwind 类名提示
5. **TypeScript Vue Plugin (Volar)** - Vue TypeScript 支持

### 开发工作流建议

1. **启动开发**：`npm run dev`
2. **编辑文件**：保存后自动热更新
3. **检查效果**：浏览器实时预览
4. **构建验证**：`npm run build` + `npm run preview`
5. **部署上线**：将 `dist/` 目录部署到服务器

---

## 📞 需要帮助？

如果遇到无法解决的问题：

1. 检查 Astro 官方文档：https://docs.astro.build/
2. 查看 Astro GitHub Issues：https://github.com/withastro/astro/issues
3. 检查项目配置文件是否正确

---

*祝您开发愉快！*