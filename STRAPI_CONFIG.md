# Strapi CMS 配置指南

## 1. 安装 Strapi

在项目根目录创建 Strapi 后端：

```bash
npx create-strapi-app@latest backend --quickstart
```

这将在 `backend` 目录中创建一个 Strapi 项目，默认使用 SQLite 数据库。

## 2. 启动 Strapi

```bash
cd backend
npm run develop
```

访问 http://localhost:1337/admin 创建管理员账户。

## 3. 创建内容类型

### 笔记 (Note)

字段配置：
- `title` (Text, 短文本, 必填, 唯一)
- `slug` (UID, 基于 title, 必填, 唯一)
- `description` (Text, 长文本)
- `content` (Rich Text, 必填)
- `date` (Date, 必填)
- `category` (Enumeration: 技术, 阅读, 思考)
- `tags` (Component, 可重复: Tag { name: Text })
- `relatedNotes` (Relation: 与 Note 多对多)
- `relatedWorks` (Relation: 与 Work 多对多)

### 作品 (Work)

字段配置：
- `title` (Text, 短文本, 必填)
- `description` (Text, 长文本, 必填)
- `type` (Enumeration: professional, creative)
- `technologies` (Component, 可重复: Technology { name: Text })
- `coverImage` (Media, 单图)
- `previewUrl` (Text, 短文本)
- `sourceUrl` (Text, 短文本)
- `createdAt` (Date, 自动)
- `relatedNotes` (Relation: 与 Note 多对多)

### 日志 (Log)

字段配置：
- `title` (Text, 短文本, 必填)
- `content` (Rich Text, 必填)
- `type` (Enumeration: travel, media, daily)
- `date` (Date, 必填)
- `images` (Media, 多图)
- `mediaInfo` (Component: MediaInfo { 
  - type: Enumeration (book, movie, music)
  - title: Text
  - author: Text
  - rating: Number (1-10)
})

### 运动 (Sport)

字段配置：
- `date` (Date, 必填)
- `type` (Enumeration: running, strength, cycling, other)
- `distance` (Number, 可选, 单位: km)
- `duration` (Number, 必填, 单位: 分钟)
- `calories` (Number, 可选)
- `notes` (Text, 长文本)
- `route` (Text, 短文本)

### 实验室 (Lab)

字段配置：
- `title` (Text, 短文本, 必填)
- `description` (Text, 长文本)
- `icon` (Text, 短文本, 如 emoji)
- `category` (Text, 短文本)
- `url` (Text, 短文本)
- `createdAt` (Date, 自动)

### 关于 (About)

单类型 (Single Type)：
- `name` (Text, 短文本)
- `bio` (Rich Text)
- `avatar` (Media, 单图)
- `currentReading` (Component, 可重复: Book { title: Text })
- `currentTraining` (Component, 可重复: Training { goal: Text })
- `timeline` (Component, 可重复: TimelineItem {
  - period: Text
  - title: Text
  - description: Text
  - isCurrent: Boolean
})
- `skills` (Component, 可重复: Skill {
  - name: Text
  - level: Number (0-100)
  - category: Text
})

## 4. 配置 API 权限

在 Settings > Roles > Public 中设置权限：

| Collection | Actions |
|------------|---------|
| Note | find, findOne |
| Work | find, findOne |
| Log | find, findOne |
| Sport | find, findOne |
| Lab | find, findOne |
| About | find |

## 5. 数据关联示例

### 笔记关联作品

在创建笔记时，可以选择关联的作品：
- 笔记详情页将显示相关作品链接
- 作品详情页将显示相关笔记链接

### 笔记关联笔记

笔记可以互相关联：
- 创建相似主题的笔记关联
- 详情页显示"相关笔记"区块

### 运动数据关联

运动记录按日期排序，前端可以：
- 查询特定日期范围的运动记录
- 查询特定类型的运动统计

## 6. 前端集成

### 环境配置

创建 `.env` 文件：

```env
VITE_API_URL=http://localhost:1337/api
VITE_API_TOKEN=your_api_token_here
```

### API 使用

已在 `src/api/strapi.ts` 中配置完整的 API 接口：

```typescript
import { notesApi, worksApi } from '@/api/strapi'

// 获取所有笔记
const { data, meta } = await notesApi.getAll({ page: 1, pageSize: 10 })

// 获取单个笔记
const note = await notesApi.getBySlug('javascript-closure')

// 获取作品
const works = await worksApi.getAll({ type: 'professional' })
```

## 7. 部署建议

### Strapi 部署

推荐部署方式：
- **Strapi Cloud**: 官方托管服务，简单快捷
- **VPS**: 自托管，完全控制，推荐 DigitalOcean 或 Vultr
- **Railway/Render**: 简单部署，适合小型项目

### 前端部署

推荐部署方式：
- **Vercel**: 最佳 React/Vite 项目部署体验
- **Netlify**: 静态站点托管
- **Cloudflare Pages**: 全球 CDN 加速

## 8. 生产环境注意事项

1. **数据库**: 生产环境建议使用 PostgreSQL
2. **API Token**: 使用环境变量管理敏感信息
3. **图片存储**: 配置云存储（AWS S3、Cloudinary 等）
4. **缓存**: 启用 API 缓存提高性能
5. **安全**: 配置 CORS 和 Rate Limiting