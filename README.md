# 知吾 - 个人作品展示网站

一个清新手绘风格的个人作品展示网站，包含首页、关于、作品集、学习、日志等功能模块。

## 功能特点

- 🎨 清新手绘风格设计
- 📝 个人信息编辑
- 🖼️ 头像上传编辑
- 💼 作品集展示
- 📚 学习进度追踪
- 📅 日志记录
- 📊 数据可视化

## 技术栈

- **前端**: React + TypeScript + Tailwind CSS + Vite
- **后端**: Node.js + Express + LowDB
- **部署**: 推荐 Vercel / Railway

## 本地开发

### 1. 克隆项目
```bash
git clone https://github.com/YOUR_USERNAME/zhiwu.git
cd zhiwu
```

### 2. 安装依赖
```bash
npm install
cd server && npm install && cd ..
```

### 3. 启动开发服务器
```bash
# 前端开发
npm run dev

# 后端服务器
cd server && node server.js
```

### 4. 构建
```bash
npm run build
```

## 部署指南

### 方式一：Vercel（推荐）

1. 安装 Vercel CLI
```bash
npm i -g vercel
```

2. 部署
```bash
vercel
```

3. 访问部署后的 URL

### 方式二：Railway

1. 访问 [Railway](https://railway.app)
2. 连接 GitHub 仓库
3. 配置环境变量
4. 自动部署

### 方式三：GitHub Pages（仅前端）

需要单独部署后端服务。

## 项目结构

```
zhiwu/
├── src/                # 前端源代码
│   ├── api.ts          # API 接口
│   ├── context/        # 数据上下文
│   ├── pages/          # 页面组件
│   └── styles/         # 样式文件
├── server/             # 后端源代码
│   ├── server.js       # Express 服务器
│   ├── db.js           # 数据库配置
│   └── uploads/        # 用户上传文件（不上传）
│   └── db.json         # 用户数据（不上传）
├── public/             # 公共资源
└── dist/               # 构建输出（不上传）
```

## 安全说明

以下文件/文件夹**不应上传**到 GitHub：

- `server/db.json` - 用户个人数据
- `server/uploads/` - 用户上传的头像/图片
- `.env` - 环境配置（如有）
- `node_modules/` - 依赖文件

## License

MIT License