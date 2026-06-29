export interface DetailItem {
  id: string
  title: string
  description: string
  workContent?: string
  achievement?: string
  createdAt?: string
}

export interface PortfolioItem {
  id: string
  title: string
  description: string
  skills: string[]
  coverImage: string | null
  images: string[]
  videoUrl: string | null
  projectUrl: string | null
  createdAt?: string
}

export interface LearningItem {
  id: string
  category: string
  title: string
  description: string
  completed: boolean
  createdAt?: string
}

export interface LogData {
  id: string
  date: string
  mood: string
  water: number
  expense: string
  diet: string
  exercise: string
  study: string
  schedule: string
  plan: string
  summary: string
  insight: string
  createdAt?: string
}

export interface Profile {
  name: string
  greeting: string
  welcome: string
  slogan: string
  avatar: string | null
}

export interface Project {
  id: string
  title: string
  description: string
  responsibility: string
  achievement: string
  date: string
  skills: string[]
  images: string[]
  videos: string[]
  links: { title: string; url: string }[]
  category: 'personal' | 'team'
  createdAt?: string
}

export const api = {
  profile: {
    get: () => fetch('/api/profile').then(res => res.json()),
    update: (data: Partial<Profile>) => fetch('/api/profile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.json()),
    uploadAvatar: async (file: File) => {
      const formData = new FormData()
      formData.append('avatar', file)
      try {
        const res = await fetch('/api/profile/avatar', {
          method: 'POST',
          body: formData
        })
        if (!res.ok) {
          throw new Error(`Upload failed: ${res.status}`)
        }
        return res.json()
      } catch (err) {
        console.error('Avatar upload error:', err)
        throw err
      }
    }
  },
  workExperiences: {
    get: () => fetch('/api/work-experiences').then(res => res.json()),
    create: (data: Omit<DetailItem, 'id'>) => fetch('/api/work-experiences', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.json()).then(res => res.value ? res.value[res.value.length - 1] : res),
    update: (id: string, data: Partial<DetailItem>) => fetch(`/api/work-experiences/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.json()).then(res => res.value ? res.value.find((p: any) => p.id === id) : res),
    delete: (id: string) => fetch(`/api/work-experiences/${id}`, {
      method: 'DELETE'
    }).then(res => res.json())
  },
  projectExperiences: {
    get: () => fetch('/api/project-experiences').then(res => res.json()),
    create: (data: Omit<DetailItem, 'id'>) => fetch('/api/project-experiences', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.json()).then(res => res.value ? res.value[res.value.length - 1] : res),
    update: (id: string, data: Partial<DetailItem>) => fetch(`/api/project-experiences/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.json()).then(res => res.value ? res.value.find((p: any) => p.id === id) : res),
    delete: (id: string) => fetch(`/api/project-experiences/${id}`, {
      method: 'DELETE'
    }).then(res => res.json())
  },
  skills: {
    get: () => fetch('/api/skills').then(res => res.json()),
    create: (data: Omit<DetailItem, 'id'>) => fetch('/api/skills', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.json()).then(res => res.value ? res.value[res.value.length - 1] : res),
    update: (id: string, data: Partial<DetailItem>) => fetch(`/api/skills/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.json()).then(res => res.value ? res.value.find((p: any) => p.id === id) : res),
    delete: (id: string) => fetch(`/api/skills/${id}`, {
      method: 'DELETE'
    }).then(res => res.json())
  },
  selfEvaluations: {
    get: () => fetch('/api/self-evaluations').then(res => res.json()),
    create: (data: Omit<DetailItem, 'id'>) => fetch('/api/self-evaluations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.json()).then(res => res.value ? res.value[res.value.length - 1] : res),
    update: (id: string, data: Partial<DetailItem>) => fetch(`/api/self-evaluations/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.json()).then(res => res.value ? res.value.find((p: any) => p.id === id) : res),
    delete: (id: string) => fetch(`/api/self-evaluations/${id}`, {
      method: 'DELETE'
    }).then(res => res.json())
  },
  portfolio: {
    get: () => fetch('/api/portfolio').then(res => res.json()),
    create: (data: any) => fetch('/api/portfolio', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.json()).then(res => res.value ? res.value[res.value.length - 1] : res),
    update: (id: string, data: any) => fetch(`/api/portfolio/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.json()).then(res => res.value ? res.value.find((p: any) => p.id === id) : res),
    delete: (id: string) => fetch(`/api/portfolio/${id}`, {
      method: 'DELETE'
    }).then(res => res.json())
  },
  learning: {
    get: () => fetch('/api/learning').then(res => res.json()),
    create: (data: Omit<LearningItem, 'id'>) => fetch('/api/learning', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.json()).then(res => res.value ? res.value[res.value.length - 1] : res),
    update: (id: string, data: Partial<LearningItem>) => fetch(`/api/learning/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.json()).then(res => res.value ? res.value.find((p: any) => p.id === id) : res),
    delete: (id: string) => fetch(`/api/learning/${id}`, {
      method: 'DELETE'
    }).then(res => res.json())
  },
  logs: {
    get: () => fetch('/api/logs').then(res => res.json()),
    create: (data: Omit<LogData, 'id'>) => fetch('/api/logs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.json()).then(res => res.value ? res.value[res.value.length - 1] : res),
    update: (id: string, data: Partial<LogData>) => fetch(`/api/logs/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.json()).then(res => res.value ? res.value.find((p: any) => p.id === id) : res),
    delete: (id: string) => fetch(`/api/logs/${id}`, {
      method: 'DELETE'
    }).then(res => res.json())
  },
  stats: {
    progress: () => fetch('/api/stats/progress').then(res => res.json())
  }
}
