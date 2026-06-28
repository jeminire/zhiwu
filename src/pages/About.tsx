import { useState } from 'react'
import { api, DetailItem } from '../api'
import { useData } from '../context/DataContext'

const DefaultAvatar = () => (
  <svg viewBox="0 0 200 200" className="w-full h-full">
    <circle cx="100" cy="100" r="90" fill="#FFE4E1" stroke="#FFB6C1" strokeWidth="3" />
    <ellipse cx="100" cy="55" rx="50" ry="40" fill="#4A4A4A" />
    <ellipse cx="65" cy="70" rx="15" ry="25" fill="#4A4A4A" />
    <ellipse cx="135" cy="70" rx="15" ry="25" fill="#4A4A4A" />
    <circle cx="100" cy="110" r="45" fill="#FFE4E1" />
    <circle cx="82" cy="105" r="8" fill="white" />
    <circle cx="118" cy="105" r="8" fill="white" />
    <circle cx="84" cy="105" r="4" fill="#333" />
    <circle cx="120" cy="105" r="4" fill="#333" />
    <circle cx="85" cy="103" r="1.5" fill="white" />
    <circle cx="121" cy="103" r="1.5" fill="white" />
    <path d="M72 90 Q82 85 92 90" stroke="#4A4A4E" strokeWidth="2.5" fill="none" />
    <path d="M108 90 Q118 85 128 90" stroke="#4A4A4E" strokeWidth="2.5" fill="none" />
    <path d="M100 115 Q100 122 95 127" stroke="#FFB6C1" strokeWidth="2" fill="none" />
    <path d="M85 130 Q100 145 115 130" stroke="#FF69B4" strokeWidth="3" fill="none" strokeLinecap="round" />
    <circle cx="65" cy="120" r="10" fill="#FFB6C1" opacity="0.5" />
    <circle cx="135" cy="120" r="10" fill="#FFB6C1" opacity="0.5" />
    <rect x="65" y="155" width="70" height="30" rx="15" fill="#87CEEB" />
    <rect x="55" y="155" width="15" height="20" rx="7" fill="#87CEEB" />
    <rect x="130" y="155" width="15" height="20" rx="7" fill="#87CEEB" />
  </svg>
)

const DrawnCard = ({ title, color, children, onAdd }: { 
  title: string, 
  color: string, 
  children: React.ReactNode, 
  onAdd?: () => void 
}) => (
  <div 
    className="relative overflow-hidden p-5" 
    style={{ backgroundColor: `${color}10` }}
  >
    <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: color }} />
    <div className="absolute top-3 right-3 w-8 h-8 border-2 border-dashed" style={{ borderColor: `${color}20`, borderRadius: '50%' }} />
    <div className="absolute bottom-4 left-4 w-4 h-4 rounded-full opacity-20" style={{ backgroundColor: color }} />
    
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-lg text-[#5D4E4E] brush-title flex items-center gap-2">
        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
        {title}
      </h3>
      {onAdd && (
        <button 
          onClick={onAdd}
          className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#5D4E4E] text-xl hover:scale-110 transition-transform shadow-sm"
        >
          +
        </button>
      )}
    </div>
    <div className="space-y-2">
      {children}
    </div>
  </div>
)

const InlineEditableItem = ({ 
  item, 
  onSave, 
  onDelete,
  color 
}: { 
  item: DetailItem, 
  onSave: (item: DetailItem) => void, 
  onDelete: () => void,
  color: string
}) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(item.title)
  const [editDesc, setEditDesc] = useState(item.description || '')

  const handleSave = () => {
    onSave({ ...item, title: editTitle, description: editDesc })
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditTitle(item.title)
    setEditDesc(item.description || '')
    setIsEditing(false)
  }

  return (
    <div className="py-2">
      {isEditing ? (
        <div className="space-y-3 p-3 rounded-xl bg-white/80 border-2 border-[#FFC0CB]/50">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full px-4 py-3 bg-white/90 border-2 border-[#FFC0CB] rounded-xl text-[#5D4E4E] brush-title text-lg focus:outline-none focus:border-[#FF69B4] transition-colors"
            autoFocus
          />
          <textarea
            value={editDesc}
            onChange={(e) => setEditDesc(e.target.value)}
            className="w-full px-4 py-3 bg-white/90 border-2 border-[#FFC0CB]/60 rounded-xl text-[#5D4E4E] brush-text text-base focus:outline-none focus:border-[#FFC0CB] transition-colors resize-none"
            rows={2}
          />
          <div className="flex gap-3">
            <button 
              onClick={handleSave}
              className="flex-1 py-2.5 rounded-xl text-white brush-title text-base hover:opacity-90 transition-opacity"
              style={{ backgroundColor: color }}
            >
              保存
            </button>
            <button 
              onClick={handleCancel}
              className="flex-1 py-2.5 rounded-xl bg-[#E8E8E8] text-[#5D4E4E] brush-title text-base hover:bg-[#D0D0D0] transition-colors"
            >
              取消
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-start justify-between gap-2 p-3 rounded-xl hover:bg-white/60 transition-colors">
          <div className="flex-1 cursor-pointer" onClick={() => setIsEditing(true)}>
            <span className="text-[#5D4E4E] brush-title text-lg block">{item.title}</span>
            <span className="text-[#5D4E4E]/50 brush-text text-sm block mt-1 line-clamp-2">{item.description}</span>
          </div>
          <div className="flex gap-1 opacity-0 hover:opacity-100 transition-opacity">
            <button 
              onClick={() => setIsEditing(true)} 
              className="w-7 h-7 rounded-full bg-white/70 flex items-center justify-center text-[#5D4E4E] hover:bg-[#87CEEB]/20 hover:text-[#4682B4] transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button 
              onClick={onDelete} 
              className="w-7 h-7 rounded-full bg-white/70 flex items-center justify-center text-[#5D4E4E] hover:bg-[#FFC0CB]/20 hover:text-[#DB7093] transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

const DetailModal = ({ 
  item, 
  onClose, 
  onSave, 
  onDelete,
  color 
}: { 
  item: DetailItem | null, 
  onClose: () => void, 
  onSave: (data: DetailItem) => void, 
  onDelete: () => void,
  color: string
}) => {
  if (!item) return null

  const [title, setTitle] = useState(item.title)
  const [description, setDescription] = useState(item.description || '')
  const [workContent, setWorkContent] = useState(item.workContent || '')
  const [achievement, setAchievement] = useState(item.achievement || '')

  const handleSave = () => {
    onSave({
      ...item,
      title,
      description,
      workContent,
      achievement
    })
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content p-8" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl text-[#5D4E4E] brush-title">编辑详情</h3>
          <button onClick={onClose} className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[#5D4E4E] hover:bg-[#FFC0CB]/30 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="space-y-5">
          <div>
            <label className="text-sm text-[#5D4E4E]/70 brush-text mb-2 block">标题</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 bg-white/80 border border-[#E0E0E0] rounded-xl text-[#5D4E4E] brush-title focus:outline-none focus:border-[#FFC0CB] focus:ring-2 focus:ring-[#FFC0CB]/30 transition-all"
              placeholder="请输入标题"
            />
          </div>
          
          <div>
            <label className="text-sm text-[#5D4E4E]/70 brush-text mb-2 block">描述</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 bg-white/80 border border-[#E0E0E0] rounded-xl text-[#5D4E4E] brush-text focus:outline-none focus:border-[#FFC0CB] focus:ring-2 focus:ring-[#FFC0CB]/30 transition-all resize-none"
              rows={3}
              placeholder="请输入描述"
            />
          </div>
          
          <div>
            <label className="text-sm text-[#5D4E4E]/70 brush-text mb-2 block">内容</label>
            <textarea
              value={workContent}
              onChange={(e) => setWorkContent(e.target.value)}
              className="w-full px-4 py-3 bg-white/80 border border-[#E0E0E0] rounded-xl text-[#5D4E4E] brush-text focus:outline-none focus:border-[#FFC0CB] focus:ring-2 focus:ring-[#FFC0CB]/30 transition-all resize-none"
              rows={4}
              placeholder="请输入内容"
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

const ListItem = ({ title, onDelete, onClick }: { 
  title: string, 
  onDelete?: () => void,
  onClick?: () => void
}) => (
  <div 
    className="flex items-center justify-between p-4 bg-white/70 rounded-xl cursor-pointer hover:bg-white/90 transition-all group hover:shadow-md"
    onClick={onClick}
  >
    <span className="text-[#5D4E4E] brush-text flex-1">{title}</span>
    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
      <button 
        onClick={(e) => { e.stopPropagation(); onDelete?.() }} 
        className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[#5D4E4E] hover:bg-[#FFC0CB]/20 hover:text-[#DB7093] transition-colors"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  </div>
)

export default function About() {
  const [isEditingAvatar, setIsEditingAvatar] = useState(false)
  const [uploadingAvatar, setUploadingAvatar] = useState<string | null>(null)
  
  const [name] = useState('蟹蟹')
  const [hobbies] = useState('打羽毛球、唱歌、研究美食')
  const [personality] = useState('想要 做到 得到')
  
  const { 
    profile, 
    workExperiences, setWorkExperiences, refreshWorkExperiences,
    projectExperiences, setProjectExperiences, refreshProjectExperiences,
    skills, setSkills, refreshSkills,
    selfEvaluations, setSelfEvaluations, refreshSelfEvaluations,
    refreshProfile
  } = useData()

  const [selectedItem, setSelectedItem] = useState<{ item: DetailItem; type: string } | null>(null)
  const [selectedColor, setSelectedColor] = useState('')

  const avatar = uploadingAvatar || (profile?.avatar ? (profile.avatar.startsWith('/') ? `${profile.avatar}` : profile.avatar) : null)

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const result = event.target?.result as string
        setUploadingAvatar(result)
        
        api.profile.uploadAvatar(file)
          .then(async (res) => {
            if (res.avatar) {
              await refreshProfile()
              setUploadingAvatar(null)
            }
          })
          .catch(err => {
            console.error('Failed to upload avatar:', err)
            setUploadingAvatar(null)
          })
      }
      reader.readAsDataURL(file)
    }
    setIsEditingAvatar(false)
  }

  const addItem = async (apiMethod: (data: Omit<DetailItem, 'id'>) => Promise<DetailItem>, currentList: DetailItem[], setList: (items: DetailItem[]) => void, refreshFn: () => Promise<void>) => {
    const newItem = { 
      title: '新添加的内容', 
      description: '请填写描述',
      workContent: '请填写工作内容',
      achievement: '请填写成果'
    }
    const result = await apiMethod(newItem)
    setList([...currentList, result])
    await refreshFn()
  }

  const saveItem = async (apiMethod: (id: string, data: Partial<DetailItem>) => Promise<DetailItem>, currentList: DetailItem[], setList: (items: DetailItem[]) => void, item: DetailItem, refreshFn: () => Promise<void>) => {
    await apiMethod(item.id, item)
    setList(currentList.map(i => i.id === item.id ? item : i))
    await refreshFn()
  }

  const deleteItem = async (apiMethod: (id: string) => Promise<any>, currentList: DetailItem[], setList: (items: DetailItem[]) => void, id: string, refreshFn: () => Promise<void>) => {
    await apiMethod(id)
    setList(currentList.filter(item => item.id !== id))
    setSelectedItem(null)
    await refreshFn()
  }

  const handleViewItem = (item: DetailItem, type: string, color: string) => {
    setSelectedItem({ item, type })
    setSelectedColor(color)
  }

  const getCurrentList = (): { list: DetailItem[], setList: (items: DetailItem[]) => void, refreshFn: () => Promise<void> } => {
    if (!selectedItem) return { list: [], setList: () => {}, refreshFn: async () => {} }
    switch (selectedItem.type) {
      case 'work': return { list: workExperiences, setList: setWorkExperiences, refreshFn: refreshWorkExperiences }
      case 'project': return { list: projectExperiences, setList: setProjectExperiences, refreshFn: refreshProjectExperiences }
      case 'skill': return { list: skills, setList: setSkills, refreshFn: refreshSkills }
      case 'self': return { list: selfEvaluations, setList: setSelfEvaluations, refreshFn: refreshSelfEvaluations }
      default: return { list: [], setList: () => {}, refreshFn: async () => {} }
    }
  }

  const colors = {
    work: '#B0E0E6',
    project: '#FFC0CB',
    skill: '#98FB98',
    self: '#FFDAB9'
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <div className="p-6 bg-white/80 backdrop-blur-xl rounded-3xl shadow-lg mb-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FFC0CB]/30 to-[#87CEEB]/30 blur-xl" />
              <div 
                className="relative w-24 h-24 rounded-full overflow-hidden cursor-pointer shadow-lg hover:shadow-xl transition-all"
                onClick={() => setIsEditingAvatar(true)}
              >
                {avatar ? (
                  <img src={avatar} alt="头像" className="w-full h-full object-cover" />
                ) : (
                  <DefaultAvatar />
                )}
              </div>
              <div 
                className="absolute bottom-1 right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md cursor-pointer hover:scale-110 transition-transform"
                onClick={() => setIsEditingAvatar(true)}
              >
                <svg className="w-3 h-3 text-[#5D4E4E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
            </div>
            
            <div className="flex-1">
              <h2 className="text-2xl text-[#5D4E4E] brush-title mb-2">
                你好，我叫{name}
              </h2>
              <p className="text-[#5D4E4E]/70 brush-text mb-1">
                爱好：{hobbies}
              </p>
              <p className="text-[#5D4E4E]/70 brush-text">
                个性：{personality}
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <DrawnCard 
            title="工作经历" 
            color={colors.work}
            onAdd={() => addItem(api.workExperiences.create, workExperiences, setWorkExperiences, refreshWorkExperiences)}
          >
            {workExperiences.map(item => (
              <ListItem 
                key={item.id} 
                title={item.title}
                onDelete={() => deleteItem(api.workExperiences.delete, workExperiences, setWorkExperiences, item.id, refreshWorkExperiences)}
                onClick={() => handleViewItem(item, 'work', colors.work)}
              />
            ))}
          </DrawnCard>

          <DrawnCard 
            title="项目经历" 
            color={colors.project}
            onAdd={() => addItem(api.projectExperiences.create, projectExperiences, setProjectExperiences, refreshProjectExperiences)}
          >
            {projectExperiences.map(item => (
              <ListItem 
                key={item.id} 
                title={item.title}
                onDelete={() => deleteItem(api.projectExperiences.delete, projectExperiences, setProjectExperiences, item.id, refreshProjectExperiences)}
                onClick={() => handleViewItem(item, 'project', colors.project)}
              />
            ))}
          </DrawnCard>

          <DrawnCard 
            title="技能" 
            color={colors.skill}
            onAdd={() => addItem(api.skills.create, skills, setSkills, refreshSkills)}
          >
            {skills.map(item => (
              <InlineEditableItem 
                key={item.id} 
                item={item}
                color={colors.skill}
                onSave={(updatedItem) => saveItem(api.skills.update, skills, setSkills, updatedItem, refreshSkills)}
                onDelete={() => deleteItem(api.skills.delete, skills, setSkills, item.id, refreshSkills)}
              />
            ))}
          </DrawnCard>

          <DrawnCard 
            title="自我评价" 
            color={colors.self}
            onAdd={() => addItem(api.selfEvaluations.create, selfEvaluations, setSelfEvaluations, refreshSelfEvaluations)}
          >
            {selfEvaluations.map(item => (
              <InlineEditableItem 
                key={item.id} 
                item={item}
                color={colors.self}
                onSave={(updatedItem) => saveItem(api.selfEvaluations.update, selfEvaluations, setSelfEvaluations, updatedItem, refreshSelfEvaluations)}
                onDelete={() => deleteItem(api.selfEvaluations.delete, selfEvaluations, setSelfEvaluations, item.id, refreshSelfEvaluations)}
              />
            ))}
          </DrawnCard>
        </div>
      </div>

      {isEditingAvatar && (
        <div className="modal-overlay" onClick={() => setIsEditingAvatar(false)}>
          <div className="modal-content p-8" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl text-[#5D4E4E] brush-title mb-4 text-center">
              更换头像
            </h3>
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full overflow-hidden mb-4">
                {avatar ? (
                  <img src={avatar} alt="当前头像" className="w-full h-full object-cover" />
                ) : (
                  <DefaultAvatar />
                )}
              </div>
              <label className="text-white cursor-pointer hover:opacity-90 px-8 py-3 rounded-xl" style={{ background: 'linear-gradient(135deg, #FFC0CB, #87CEEB)' }}>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
                选择照片
              </label>
              <button
                onClick={() => setIsEditingAvatar(false)}
                className="mt-4 text-sm text-[#5D4E4E]/50 hover:text-[#5D4E4E]"
              >
                取消
              </button>
            </div>
          </div>
        </div>
      )}

      <DetailModal
        item={selectedItem?.item || null}
        color={selectedColor}
        onClose={() => setSelectedItem(null)}
        onSave={(item) => {
          if (selectedItem) {
            const { list, setList, refreshFn } = getCurrentList()
            const apiMethod = selectedItem.type === 'work' ? api.workExperiences.update :
                             selectedItem.type === 'project' ? api.projectExperiences.update :
                             selectedItem.type === 'skill' ? api.skills.update :
                             api.selfEvaluations.update
            saveItem(apiMethod, list, setList, item, refreshFn)
          }
        }}
        onDelete={() => {
          if (selectedItem) {
            const { list, setList, refreshFn } = getCurrentList()
            const apiMethod = selectedItem.type === 'work' ? api.workExperiences.delete :
                             selectedItem.type === 'project' ? api.projectExperiences.delete :
                             selectedItem.type === 'skill' ? api.skills.delete :
                             api.selfEvaluations.delete
            deleteItem(apiMethod, list, setList, selectedItem.item.id, refreshFn)
          }
        }}
      />
    </div>
  )
}