# 知吾网站 - React + Vite + LowDB 版本

## 项目结构

```
zhiwu/
├── public/              # 静态资源
├── src/
│   ├── api.ts           # API 接口定义
│   ├── context/         # 数据上下文
│   ├── components/      # React 组件
│   │   └── layout/      # 布局组件
│   ├── pages/           # 页面组件
│   │   ├── Home.tsx     # 首页
│   │   ├── About.tsx    # 关于页
│   │   ├── Portfolio.tsx # 作品集页
│   │   ├── Learning.tsx # 学习页
│   │   └── Log.tsx      # 日志页
│   ├── styles/          # 全局样式
│   ├── App.tsx          # 应用主组件
│   └── main.tsx         # 入口文件
├── server/              # 后端服务器
│   ├── server.js        # Express 服务器
│   ├── db.js            # 数据库配置
│   ├── db.json          # 数据文件（不上传）
│   └── uploads/         # 上传文件（不上传）
├── index.html           # HTML 入口
├── vite.config.ts       # Vite 配置
├── tailwind.config.js   # Tailwind 配置
├── tsconfig.json        # TypeScript 配置
├── package.json         # 依赖配置
└── .gitignore           # Git 忽略配置
```

## 本地启动指南

### 前端启动

1. **安装依赖**

```bash
npm.cmd install
```

2. **启动开发服务器**

```bash
npm.cmd run dev
```

访问 http://localhost:5173

### 后端启动

```bash
cd server
npm.cmd install
node server.js
```

后端运行在 http://localhost:5002

### 生产构建

```bash
npm.cmd run build
cd server && node server.js
```

## 技术栈

- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite 5
- **路由**: React Router 6
- **样式**: TailwindCSS 3
- **数据存储**: LowDB（本地 JSON 文件）
- **状态管理**: React Context + Hooks

## 页面功能

| 页面 | 路径 | 功能 |
|------|------|------|
| 首页 | `/` | 个人头像展示、欢迎语、快速导航 |
| 关于 | `/about` | 个人介绍、工作经历、项目经历、技能、自我评价 |
| 作品集 | `/work` | 作品展示、个人/团队分类、项目详情编辑 |
| 学习 | `/notes` | 学习进度追踪、英语/软测/产品/阅读分类 |
| 日志 | `/log` | 每日日志记录、喝水量、开销、饮食、运动、学习、行程、计划、总结、感悟、心情 |

## 数据关联

- **个人信息**: 头像、姓名、欢迎语等存储在 profile 表
- **技能**: 技能列表，支持增删改
- **工作经历**: 工作经历列表，支持增删改
- **项目经历**: 项目经历列表，支持增删改
- **自我评价**: 自我评价列表，支持增删改
- **作品集**: 项目列表，支持个人/团队分类
- **学习**: 学习内容列表，按英语/软测/产品/阅读分类
- **日志**: 每日日志记录，包含多维度信息

## 常见问题

### PowerShell 执行策略错误

使用 `.cmd` 版本的命令：

```bash
npm.cmd run dev
```

### API 连接失败

检查：
1. 后端服务器是否正在运行
2. 端口是否被占用（默认 5002）
3. 前端 API 路径是否正确

### 类型检查错误

```bash
npm.cmd run build
```

TypeScript 编译会输出错误信息。

## 下一步

1. 启动后端服务器
2. 在前端添加实际数据
3. 配置图片存储
4. 部署到生产环境