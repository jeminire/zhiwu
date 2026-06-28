import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import { Low } from 'lowdb'
import { JSONFile } from 'lowdb/node'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const file = join(__dirname, 'db.json')

const defaultData = {
  profile: {
    name: '蟹蟹',
    greeting: '你好,我是蟹蟹',
    welcome: '欢迎来到我的"知吾"站',
    slogan: '用心记录每一天',
    avatar: null
  },
  workExperiences: [
    {
      id: '1',
      title: '前端开发工程师',
      description: '某互联网公司',
      workContent: '负责公司核心产品的前端开发工作',
      achievement: '完成多个重要项目的开发',
      createdAt: new Date().toISOString()
    },
    {
      id: '2',
      title: '实习前端工程师',
      description: '某科技公司',
      workContent: '参与公司内部系统的开发',
      achievement: '学习到了很多前端技术',
      createdAt: new Date().toISOString()
    }
  ],
  projectExperiences: [
    {
      id: '1',
      title: '电商平台项目',
      description: '负责前端架构设计',
      workContent: '使用React+TypeScript开发',
      achievement: '项目获得公司年度最佳项目奖',
      createdAt: new Date().toISOString()
    },
    {
      id: '2',
      title: '管理后台系统',
      description: '负责核心功能开发',
      workContent: '使用Ant Design组件库',
      achievement: '提升了团队开发效率',
      createdAt: new Date().toISOString()
    }
  ],
  skills: [
    {
      id: '1',
      title: 'TypeScript / JavaScript',
      description: '精通JavaScript，熟练使用TypeScript进行大型项目开发',
      createdAt: new Date().toISOString()
    },
    {
      id: '2',
      title: 'CSS3 / Tailwind CSS',
      description: '精通CSS，熟练使用各种CSS框架和预处理',
      createdAt: new Date().toISOString()
    },
    {
      id: '3',
      title: 'React / Vue',
      description: '精通React和Vue框架，有丰富的项目经验',
      createdAt: new Date().toISOString()
    }
  ],
  selfEvaluations: [
    {
      id: '1',
      title: '学习能力强，乐于挑战',
      description: '对新技术保持好奇心，能够快速学习并应用到项目中',
      createdAt: new Date().toISOString()
    },
    {
      id: '2',
      title: '团队协作能力优秀',
      description: '善于沟通，能够与团队成员高效协作完成任务',
      createdAt: new Date().toISOString()
    }
  ],
  portfolio: [
    {
      id: '1',
      title: '个人博客系统',
      description: '使用 React + Node.js 开发的个人博客系统',
      responsibility: '负责前端页面开发，实现 Markdown 编辑器',
      achievement: '独立完成全栈开发，页面加载速度提升30%',
      date: '2023年',
      skills: ['React', 'Node.js', 'MongoDB'],
      images: [],
      videos: [],
      links: [],
      category: 'personal',
      createdAt: new Date().toISOString()
    },
    {
      id: '2',
      title: '待办事项应用',
      description: '简洁美观的待办事项管理应用',
      responsibility: '设计并实现 UI 界面，开发拖拽排序功能',
      achievement: '获得500+用户使用，支持数据导出导入',
      date: '2023年',
      skills: ['Vue', 'TypeScript', 'Tailwind CSS'],
      images: [],
      videos: [],
      links: [],
      category: 'personal',
      createdAt: new Date().toISOString()
    },
    {
      id: '3',
      title: '天气查询工具',
      description: '基于天气 API 的查询工具',
      responsibility: '对接天气 API，开发数据可视化图表',
      achievement: '支持200+城市查询，提供7天天气预报',
      date: '2024年',
      skills: ['React', 'Chart.js', 'Axios'],
      images: [],
      videos: [],
      links: [],
      category: 'personal',
      createdAt: new Date().toISOString()
    },
    {
      id: '4',
      title: '电商平台重构',
      description: '团队协作完成的电商平台前端重构项目',
      responsibility: '负责商品详情页开发，优化页面加载性能',
      achievement: '页面性能提升50%，用户转化率提升15%',
      date: '2023年',
      skills: ['React', 'Redux', 'Webpack'],
      images: [],
      videos: [],
      links: [],
      category: 'team',
      createdAt: new Date().toISOString()
    },
    {
      id: '5',
      title: '企业管理系统',
      description: '为企业定制的管理系统',
      responsibility: '负责人事模块开发，设计通用表单组件',
      achievement: '系统按时上线，获得客户高度认可',
      date: '2024年',
      skills: ['Vue', 'Element UI', 'Spring Boot'],
      images: [],
      videos: [],
      links: [],
      category: 'team',
      createdAt: new Date().toISOString()
    }
  ],
  learning: [
    {
      id: '1',
      category: 'english',
      title: '背单词 50 个',
      description: '复习昨天的单词，学习新单词',
      completed: true,
      createdAt: new Date().toISOString()
    },
    {
      id: '2',
      category: 'english',
      title: '听力练习',
      description: '听英语新闻 30 分钟',
      completed: false,
      createdAt: new Date().toISOString()
    },
    {
      id: '3',
      category: 'testing',
      title: '学习自动化测试',
      description: 'Selenium WebDriver 基础',
      completed: true,
      createdAt: new Date().toISOString()
    },
    {
      id: '4',
      category: 'testing',
      title: '接口测试实践',
      description: 'Postman + JMeter',
      completed: false,
      createdAt: new Date().toISOString()
    },
    {
      id: '5',
      category: 'product',
      title: '产品需求文档',
      description: '学习 PRD 撰写规范',
      completed: true,
      createdAt: new Date().toISOString()
    },
    {
      id: '6',
      category: 'product',
      title: '用户研究方法',
      description: '用户访谈和问卷调查',
      completed: false,
      createdAt: new Date().toISOString()
    },
    {
      id: '7',
      category: 'reading',
      title: '《深入理解计算机系统》',
      description: '第 3 章：程序的机器级表示',
      completed: true,
      createdAt: new Date().toISOString()
    },
    {
      id: '8',
      category: 'reading',
      title: '《设计心理学》',
      description: '第 2 章：日常行为心理学',
      completed: false,
      createdAt: new Date().toISOString()
    }
  ],
  logs: [
    {
      id: new Date().toISOString().split('T')[0],
      date: new Date().toISOString().split('T')[0],
      mood: '😊',
      water: 6,
      expense: '午餐 25元，咖啡 18元',
      diet: '早餐：包子豆浆\n午餐：番茄炒蛋饭\n晚餐：火锅',
      exercise: '散步 30 分钟',
      study: '学习了 React Hooks 和 TypeScript',
      schedule: '上午：学习\n下午：做项目\n晚上：运动+阅读',
      plan: '明天继续学习 Node.js',
      summary: '今天完成了很多学习任务，很充实',
      insight: '坚持每天学习，积少成多',
      createdAt: new Date().toISOString()
    }
  ]
}

const adapter = new JSONFile(file)
export const db = new Low(adapter, defaultData)

export const initDb = async () => {
  await db.read()
  if (!db.data) {
    db.data = defaultData
  }
  await db.write()
}