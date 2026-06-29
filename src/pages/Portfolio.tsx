import { useState } from 'react'
import { api, Project } from '../api'
import { useData } from '../context/DataContext'

const ProjectCard = ({ project, color, onDelete, onView }: { 
  project: Project, 
  color: string, 
  onDelete: (id: string) => void, 
  onView: (project: Project) => void 
}) => (
  <div 
    className="relative overflow-hidden p-5 cursor-pointer hover:scale-[1.02] transition-all" 
    style={{ backgroundColor: `${color}15` }}
    onClick={() => onView(project)}
  >
    <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: color }} />
    <div className="absolute top-3 right-3 w-8 h-8 border-2 border-dashed" style={{ borderColor: `${color}30`, borderRadius: '50%' }} />
    
    <div className="flex items-start justify-between mb-3">
      <h3 className="text-lg text-[#5D4E4E] brush-title flex items-center gap-2">
        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
        {project.title}
      </h3>
      <div className="opacity-0 hover:opacity-100 transition-opacity">
        <button onClick={(e) => { e.stopPropagation(); onDelete(project.id) }} className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[#5D4E4E] hover:bg-[#FFC0CB]/20 hover:text-[#DB7093] transition-colors">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
    <p className="text-sm text-[#5D4E4E]/70 brush-text line-clamp-2">{project.description}</p>
    <div className="mt-3 flex flex-wrap gap-1.5">
      {project.skills.slice(0, 3).map((skill, index) => (
        <span key={index} className="px-2 py-0.5 text-xs rounded-full" style={{ backgroundColor: `${color}30`, color: '#5D4E4E' }}>
          {skill}
        </span>
      ))}
    </div>
  </div>
)

const DetailModal = ({ project, onClose, onSave, onDelete, color }: { 
  project: Project | null, 
  onClose: () => void, 
  onSave: (data: Project) => void, 
  onDelete: () => void,
  color: string
}) => {
  if (!project) return null

  const [title, setTitle] = useState(project.title)
  const [description, setDescription] = useState(project.description)
  const [responsibility, setResponsibility] = useState(project.responsibility)
  const [achievement, setAchievement] = useState(project.achievement)
  const [date, setDate] = useState(project.date)
  const [skills, setSkills] = useState(project.skills.join(','))
  const [images, setImages] = useState(project.images || [])
  const [videos, setVideos] = useState(project.videos || [])
  const [links, setLinks] = useState(project.links || [])
  const [newLinkTitle, setNewLinkTitle] = useState('')
  const [newLinkUrl, setNewLinkUrl] = useState('')

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const result = event.target?.result as string
        setImages(prev => [...prev, result])
      }
      reader.readAsDataURL(file)
    }
  }

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const result = event.target?.result as string
        setVideos(prev => [...prev, result])
      }
      reader.readAsDataURL(file)
    }
  }

  const addLink = () => {
    if (newLinkTitle && newLinkUrl) {
      setLinks(prev => [...prev, { title: newLinkTitle, url: newLinkUrl }])
      setNewLinkTitle('')
      setNewLinkUrl('')
    }
  }

  const handleSave = () => {
    onSave({
      ...project,
      title,
      description,
      responsibility,
      achievement,
      date,
      skills: skills.split(',').map(s => s.trim()).filter(s => s),
      images,
      videos,
      links
    })
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content p-8 max-w-4xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl text-[#5D4E4E] brush-title">编辑项目</h3>
          <button onClick={onClose} className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[#5D4E4E] hover:bg-[#FFC0CB]/30 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="space-y-5">
          <div>
            <label className="text-sm text-[#5D4E4E]/70 brush-text mb-2 block">项目名称</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 bg-white/80 border border-[#E0E0E0] rounded-xl text-[#5D4E4E] brush-title focus:outline-none focus:border-[#FFC0CB] focus:ring-2 focus:ring-[#FFC0CB]/30 transition-all"
              placeholder="请输入项目名称"
            />
          </div>
          
          <div>
            <label className="text-sm text-[#5D4E4E]/70 brush-text mb-2 block">项目描述</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 bg-white/80 border border-[#E0E0E0] rounded-xl text-[#5D4E4E] brush-text focus:outline-none focus:border-[#FFC0CB] focus:ring-2 focus:ring-[#FFC0CB]/30 transition-all resize-none"
              rows={3}
              placeholder="请输入项目描述"
            />
          </div>
          
          <div>
            <label className="text-sm text-[#5D4E4E]/70 brush-text mb-2 block">职责</label>
            <textarea
              value={responsibility}
              onChange={(e) => setResponsibility(e.target.value)}
              className="w-full px-4 py-3 bg-white/80 border border-[#E0E0E0] rounded-xl text-[#5D4E4E] brush-text focus:outline-none focus:border-[#FFC0CB] focus:ring-2 focus:ring-[#FFC0CB]/30 transition-all resize-none"
              rows={4}
              placeholder="请输入职责"
            />
          </div>
          
          <div>
            <label className="text-sm text-[#5D4E4E]/70 brush-text mb-2 block">成果</label>
            <textarea
              value={achievement}
              onChange={(e) => setAchievement(e.target.value)}
              className="w-full px-4 py-3 bg-white/80 border border-[#E0E0E0] rounded-xl text-[#5D4E4E] brush-text focus:outline-none focus:border-[#FFC0CB] focus:ring-2 focus:ring-[#FFC0CB]/30 transition-all resize-none"
              rows={4}
              placeholder="请输入成果"
            />
          </div>
          
          <div>
            <label className="text-sm text-[#5D4E4E]/70 brush-text mb-2 block">技能标签（逗号分隔）</label>
            <input
              type="text"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              className="w-full px-4 py-3 bg-white/80 border border-[#E0E0E0] rounded-xl text-[#5D4E4E] brush-text focus:outline-none focus:border-[#FFC0CB] focus:ring-2 focus:ring-[#FFC0CB]/30 transition-all"
              placeholder="如：React, TypeScript, Tailwind"
            />
          </div>
          
          <div>
            <label className="text-sm text-[#5D4E4E]/70 brush-text mb-2 block">项目时间</label>
            <input
              type="text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-3 bg-white/80 border border-[#E0E0E0] rounded-xl text-[#5D4E4E] brush-text focus:outline-none focus:border-[#FFC0CB] focus:ring-2 focus:ring-[#FFC0CB]/30 transition-all"
              placeholder="如：2023年1月 - 2023年6月"
            />
          </div>

          <div>
            <label className="text-sm text-[#5D4E4E]/70 brush-text mb-2 block">项目图片</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {images.map((img, index) => (
                <div key={index} className="relative w-24 h-24 rounded-xl overflow-hidden group">
                  <img src={img} alt={`图片${index + 1}`} className="w-full h-full object-cover" />
                  <button 
                    onClick={() => setImages(prev => prev.filter((_, i) => i !== index))}
                    className="absolute top-1 right-1 w-6 h-6 bg-black/50 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ×
                  </button>
                </div>
              ))}
              <label className="w-24 h-24 rounded-xl border-2 border-dashed border-[#E0E0E0] flex flex-col items-center justify-center cursor-pointer hover:border-[#FFC0CB] hover:bg-[#FFC0CB]/10 transition-all">
                <svg className="w-6 h-6 text-[#5D4E4E]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-xs text-[#5D4E4E]/50 mt-1">上传</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div>
            <label className="text-sm text-[#5D4E4E]/70 brush-text mb-2 block">项目视频</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {videos.map((video, index) => (
                <div key={index} className="relative w-24 h-24 rounded-xl overflow-hidden group bg-[#F5F5F5]">
                  <video src={video} className="w-full h-full object-cover" controls />
                  <button 
                    onClick={() => setVideos(prev => prev.filter((_, i) => i !== index))}
                    className="absolute top-1 right-1 w-6 h-6 bg-black/50 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ×
                  </button>
                </div>
              ))}
              <label className="w-24 h-24 rounded-xl border-2 border-dashed border-[#E0E0E0] flex flex-col items-center justify-center cursor-pointer hover:border-[#FFC0CB] hover:bg-[#FFC0CB]/10 transition-all">
                <svg className="w-6 h-6 text-[#5D4E4E]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-xs text-[#5D4E4E]/50 mt-1">上传</span>
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleVideoUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div>
            <label className="text-sm text-[#5D4E4E]/70 brush-text mb-2 block">项目链接</label>
            <div className="space-y-2 mb-3">
              {links.map((link, index) => (
                <div key={index} className="flex items-center gap-2 group">
                  <a 
                    href={link.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 px-3 py-2 bg-white/60 rounded-xl text-[#5D4E4E] brush-text text-sm hover:bg-white/80 transition-colors"
                  >
                    <div className="font-medium">{link.title}</div>
                    <div className="text-xs text-[#5D4E4E]/60 truncate">{link.url}</div>
                  </a>
                  <button 
                    onClick={() => setLinks(prev => prev.filter((_, i) => i !== index))}
                    className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[#5D4E4E] opacity-0 group-hover:opacity-100 hover:bg-[#FFC0CB]/20 hover:text-[#DB7093] transition-all"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newLinkTitle}
                onChange={(e) => setNewLinkTitle(e.target.value)}
                className="flex-1 px-4 py-2 bg-white/80 border border-[#E0E0E0] rounded-xl text-[#5D4E4E] brush-text text-sm focus:outline-none focus:border-[#FFC0CB] focus:ring-2 focus:ring-[#FFC0CB]/30 transition-all"
                placeholder="链接名称"
              />
              <input
                type="text"
                value={newLinkUrl}
                onChange={(e) => setNewLinkUrl(e.target.value)}
                className="flex-1 px-4 py-2 bg-white/80 border border-[#E0E0E0] rounded-xl text-[#5D4E4E] brush-text text-sm focus:outline-none focus:border-[#FFC0CB] focus:ring-2 focus:ring-[#FFC0CB]/30 transition-all"
                placeholder="链接地址"
              />
              <button 
                onClick={addLink}
                className="px-4 py-2 rounded-xl text-white brush-text text-sm hover:opacity-90 transition-opacity"
                style={{ backgroundColor: color }}
              >
                添加
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-8">
          <button 
            onClick={handleSave} 
            className="flex-1 py-3 rounded-xl text-white brush-title hover:opacity-90 transition-opacity shadow-md"
            style={{ backgroundColor: color }}
          >
            保存
          </button>
          <button 
            onClick={onDelete} 
            className="flex-1 py-3 rounded-xl bg-[#FFC0CB]/30 text-[#DB7093] brush-title hover:bg-[#FFC0CB]/50 transition-colors"
          >
            删除
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [isPersonal, setIsPersonal] = useState(true)
  const { portfolio, setPortfolio, refreshPortfolio } = useData()
  const projects = portfolio as Project[]

  const addProject = async () => {
    const newProject: Omit<Project, 'id'> = {
      title: '新项目',
      description: '请填写项目描述',
      responsibility: '请填写职责',
      achievement: '请填写成果',
      date: new Date().getFullYear().toString(),
      skills: [],
      images: [],
      videos: [],
      links: [],
      category: isPersonal ? 'personal' : 'team'
    }
    const result = await api.portfolio.create(newProject)
    setPortfolio(prev => [...prev, result])
    await refreshPortfolio()
  }

  const saveProject = async (project: Project) => {
    await api.portfolio.update(project.id, project)
    setPortfolio(prev => prev.map((p: any) => p.id === project.id ? project : p))
    await refreshPortfolio()
  }

  const deleteProject = async (id: string) => {
    await api.portfolio.delete(id)
    setPortfolio(prev => prev.filter((p: any) => p.id !== id))
    setSelectedProject(null)
    await refreshPortfolio()
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setIsPersonal(true)}
            className={`px-6 py-2 rounded-full brush-title font-medium transition-all ${
              isPersonal 
                ? 'text-white' 
                : 'bg-white text-[#5D4E4E] hover:bg-[#FFC0CB]/30'
            }`}
            style={{ backgroundColor: isPersonal ? '#87CEEB' : undefined }}
          >
            个人项目
          </button>
          <button
            onClick={() => setIsPersonal(false)}
            className={`px-6 py-2 rounded-full brush-title font-medium transition-all ${
              !isPersonal 
                ? 'text-white' 
                : 'bg-white text-[#5D4E4E] hover:bg-[#FFC0CB]/30'
            }`}
            style={{ backgroundColor: !isPersonal ? '#FFC0CB' : undefined }}
          >
            团队项目
          </button>
        </div>

        <div className="flex justify-end mb-4">
          <button 
            onClick={addProject}
            className="text-white cursor-pointer hover:opacity-90 px-8 py-3 rounded-xl"
            style={{ background: 'linear-gradient(135deg, #87CEEB, #98FB98)' }}
          >
            + 添加项目
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-4 max-h-96 overflow-y-auto scrollbar-hide">
          {projects.filter(p => p.category === (isPersonal ? 'personal' : 'team')).map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              color={isPersonal ? '#87CEEB' : '#FFC0CB'}
              onDelete={deleteProject}
              onView={setSelectedProject}
            />
          ))}
        </div>

        {projects.filter(p => p.category === (isPersonal ? 'personal' : 'team')).length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#5D4E4E]/50 brush-text text-lg">还没有项目哦，点击上方按钮添加吧~</p>
          </div>
        )}
      </div>

      <DetailModal
        project={selectedProject}
        color={isPersonal ? '#87CEEB' : '#FFC0CB'}
        onClose={() => setSelectedProject(null)}
        onSave={(project) => saveProject(project)}
        onDelete={() => selectedProject && deleteProject(selectedProject.id)}
      />
    </div>
  )
}