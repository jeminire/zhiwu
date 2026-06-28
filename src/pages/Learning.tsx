import { useState } from 'react'
import { api, LearningItem } from '../api'
import { useData } from '../context/DataContext'

const categories = [
  { key: 'english', label: '英语', color: '#FFC0CB' },
  { key: 'testing', label: '软测', color: '#87CEEB' },
  { key: 'product', label: '产品', color: '#98FB98' },
  { key: 'reading', label: '阅读', color: '#FFDAB9' },
]

const DetailModal = ({ item, onClose, onSave, onDelete, color }: { 
  item: LearningItem | null, 
  onClose: () => void, 
  onSave: (data: LearningItem) => void, 
  onDelete: () => void,
  color: string
}) => {
  if (!item) return null

  const [title, setTitle] = useState(item.title)
  const [completed, setCompleted] = useState(item.completed)
  const [description, setDescription] = useState(item.description)

  const handleSave = () => {
    onSave({
      ...item,
      title,
      completed,
      description
    })
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content p-8" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl text-[#5D4E4E] brush-title">编辑学习内容</h3>
          <button onClick={onClose} className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[#5D4E4E] hover:bg-[#FFC0CB]/30 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="space-y-5">
          <div>
            <label className="text-sm text-[#5D4E4E]/70 brush-text mb-2 block">学习内容</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 bg-white/80 border border-[#E0E0E0] rounded-xl text-[#5D4E4E] brush-title focus:outline-none focus:border-[#FFC0CB] focus:ring-2 focus:ring-[#FFC0CB]/30 transition-all"
              placeholder="请输入学习内容"
            />
          </div>
          
          <div>
            <label className="text-sm text-[#5D4E4E]/70 brush-text mb-2 block">完成状态</label>
            <button
              onClick={() => setCompleted(!completed)}
              className={`w-full py-3 rounded-xl flex items-center justify-center gap-2 transition-all ${
                completed 
                  ? 'bg-[#98FB98]/30 text-[#228B22]' 
                  : 'bg-white/80 border border-[#E0E0E0] text-[#5D4E4E]'
              }`}
            >
              <svg className={`w-5 h-5 ${completed ? 'text-[#228B22]' : 'text-[#5D4E4E]/50'}`} fill={completed ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {completed ? '已完成' : '未完成'}
            </button>
          </div>
          
          <div>
            <label className="text-sm text-[#5D4E4E]/70 brush-text mb-2 block">学习笔记</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 bg-white/80 border border-[#E0E0E0] rounded-xl text-[#5D4E4E] brush-text focus:outline-none focus:border-[#FFC0CB] focus:ring-2 focus:ring-[#FFC0CB]/30 transition-all resize-none"
              rows={5}
              placeholder="请输入学习笔记"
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

export default function Learning() {
  const [selectedItem, setSelectedItem] = useState<LearningItem | null>(null)
  const [currentCategory, setCurrentCategory] = useState('english')
  const { learning: items, setLearning: setItems, refreshLearning } = useData()

  const addItem = async () => {
    const newItem = {
      category: currentCategory,
      title: '新学习内容',
      description: '',
      completed: false
    }
    const result = await api.learning.create(newItem)
    setItems([...items, result])
    await refreshLearning()
  }

  const saveItem = async (item: LearningItem) => {
    await api.learning.update(item.id, item)
    setItems(items.map(i => i.id === item.id ? item : i))
    await refreshLearning()
  }

  const deleteItem = async (id: string) => {
    await api.learning.delete(id)
    setItems(items.filter(i => i.id !== id))
    setSelectedItem(null)
    await refreshLearning()
  }

  const filteredItems = items.filter(item => item.category === currentCategory)
  const currentColor = categories.find(c => c.key === currentCategory)?.color || '#87CEEB'

  const getProgress = (category: string) => {
    const categoryItems = items.filter(i => i.category === category)
    if (categoryItems.length === 0) return 0
    const completed = categoryItems.filter(i => i.completed).length
    return Math.round((completed / categoryItems.length) * 100)
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {categories.map(cat => (
            <div
              key={cat.key}
              onClick={() => setCurrentCategory(cat.key)}
              className={`p-5 rounded-2xl cursor-pointer transition-all ${
                currentCategory === cat.key
                  ? 'bg-white/90 shadow-lg scale-105'
                  : 'bg-white/60 hover:bg-white/80'
              }`}
            >
              <div className="text-lg text-[#5D4E4E] brush-title mb-2">{cat.label}</div>
              <div className="relative h-2 bg-[#F0F0F0] rounded-full overflow-hidden mb-2">
                <div 
                  className="absolute top-0 left-0 h-full rounded-full transition-all duration-500"
                  style={{ 
                    width: `${getProgress(cat.key)}%`,
                    backgroundColor: cat.color
                  }}
                />
              </div>
              <div className="text-xs text-[#5D4E4E]/50 brush-text">
                {items.filter(i => i.category === cat.key).length} 项 · {getProgress(cat.key)}%
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end mb-4">
          <button 
            onClick={addItem}
            className="text-white cursor-pointer hover:opacity-90 px-8 py-3 rounded-xl"
            style={{ background: `linear-gradient(135deg, ${currentColor}, #98FB98)` }}
          >
            + 添加学习内容
          </button>
        </div>

        <div className="space-y-4 max-h-[500px] overflow-y-auto scrollbar-hide pr-2">
          {filteredItems.map(item => (
            <div 
              key={item.id} 
              className="p-5 bg-white/60 rounded-2xl cursor-pointer hover:bg-white/90 transition-all relative overflow-hidden"
              onClick={() => setSelectedItem(item)}
            >
              <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: item.completed ? '#98FB98' : currentColor }} />
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div 
                    className={`w-5 h-5 rounded-xl border-2 flex items-center justify-center transition-all ${
                      item.completed 
                        ? 'border-[#98FB98] bg-[#98FB98]' 
                        : 'border-[#5D4E4E]/30 hover:border-[#98FB98]/60'
                    }`}
                    onClick={(e) => {
                      e.stopPropagation()
                      saveItem({ ...item, completed: !item.completed })
                    }}
                  >
                    {item.completed && (
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <span className={`text-[#5D4E4E] brush-title ${item.completed ? 'line-through opacity-50' : ''}`}>
                      {item.title}
                    </span>
                    <p className="text-sm text-[#5D4E4E]/50 brush-text truncate max-w-md">
                      {item.description || '暂无笔记'}
                    </p>
                  </div>
                </div>
                <div className="opacity-0 hover:opacity-100 transition-opacity">
                  <button onClick={(e) => { e.stopPropagation(); deleteItem(item.id) }} className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[#5D4E4E] hover:bg-[#FFC0CB]/20 hover:text-[#DB7093] transition-colors">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#5D4E4E]/50 brush-text text-lg">还没有学习内容哦，点击上方按钮添加吧~</p>
          </div>
        )}
      </div>

      <DetailModal
        item={selectedItem}
        color={currentColor}
        onClose={() => setSelectedItem(null)}
        onSave={(item) => saveItem(item)}
        onDelete={() => selectedItem && deleteItem(selectedItem.id)}
      />
    </div>
  )
}
