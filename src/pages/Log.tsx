import { useState, useEffect } from 'react'
import { api, LogData } from '../api'
import { useData } from '../context/DataContext'

const moodEmojis = [
  { emoji: '😊', label: '开心' },
  { emoji: '😌', label: '平静' },
  { emoji: '🥰', label: '幸福' },
  { emoji: '😤', label: '生气' },
  { emoji: '😢', label: '难过' },
  { emoji: '😴', label: '疲惫' },
  { emoji: '🤔', label: '思考' },
  { emoji: '🎉', label: '兴奋' },
]

const todayStr = new Date().toISOString().split('T')[0]

const defaultLog: LogData = {
  id: todayStr,
  date: todayStr,
  mood: '😊',
  water: 8,
  expense: '',
  diet: '',
  exercise: '',
  study: '',
  schedule: '',
  plan: '',
  summary: '',
  insight: '',
}

export default function Log() {
  const [selectedLog, setSelectedLog] = useState<LogData | null>(null)
  const [currentDate, setCurrentDate] = useState(todayStr)
  const { logs, setLogs, refreshLogs } = useData()

  useEffect(() => {
    if (logs.length > 0) {
      const today = logs.find((l: LogData) => l.id === todayStr)
      if (today) {
        setSelectedLog(today)
      } else {
        setSelectedLog(defaultLog)
      }
    } else {
      setSelectedLog(defaultLog)
    }
  }, [logs])

  const updateLog = async (key: keyof LogData, value: any) => {
    if (!selectedLog) return
    
    const updated = { ...selectedLog, [key]: value }
    setSelectedLog(updated)
    
    const exists = logs.find((l: LogData) => l.id === updated.id)
    if (exists) {
      await api.logs.update(updated.id, updated)
      setLogs(logs.map((l: LogData) => l.id === updated.id ? updated : l))
    } else {
      const result = await api.logs.create(updated)
      setLogs([...logs, result])
    }
    await refreshLogs()
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return `${date.getMonth() + 1}月${date.getDate()}日`
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-6 p-2 rounded-full bg-white/60 backdrop-blur-sm">
            <button 
              onClick={() => {
                const prev = new Date(currentDate)
                prev.setDate(prev.getDate() - 1)
                const prevStr = prev.toISOString().split('T')[0]
                setCurrentDate(prevStr)
                const prevLog = logs.find((l: LogData) => l.id === prevStr)
                setSelectedLog(prevLog || { ...defaultLog, id: prevStr, date: prevStr })
              }}
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#5D4E4E] hover:bg-white/80 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="px-6">
              <div className="text-xl text-[#5D4E4E] brush-title text-center">
                {formatDate(currentDate)}
              </div>
              <div className="text-xs text-[#5D4E4E]/50 text-center brush-text">
                {new Date(currentDate).toLocaleDateString('zh-CN', { weekday: 'long' })}
              </div>
            </div>
            <button 
              onClick={() => {
                const next = new Date(currentDate)
                next.setDate(next.getDate() + 1)
                const nextStr = next.toISOString().split('T')[0]
                setCurrentDate(nextStr)
                const nextLog = logs.find((l: LogData) => l.id === nextStr)
                setSelectedLog(nextLog || { ...defaultLog, id: nextStr, date: nextStr })
              }}
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#5D4E4E] hover:bg-white/80 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-5 rounded-3xl bg-white/60 backdrop-blur-sm hover:bg-white/80 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFC0CB] to-[#FFB6C1] flex items-center justify-center text-white text-lg">
                💧
              </div>
              <div>
                <div className="text-[#5D4E4E] brush-title">喝水量</div>
                <div className="text-xs text-[#5D4E4E]/50 brush-text">每日目标 8 杯</div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-2 flex-wrap">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                <button
                  key={num}
                  onClick={() => updateLog('water', num)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all ${
                    (selectedLog?.water || 0) >= num
                      ? 'bg-gradient-to-br from-[#87CEEB] to-[#87CEFA] scale-110'
                      : 'bg-white/50 hover:bg-white/80'
                  }`}
                >
                  💧
                </button>
              ))}
            </div>
            <div className="text-center mt-3 text-sm text-[#5D4E4E]/60 brush-text">
              已喝 {selectedLog?.water || 0} 杯
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-white/60 backdrop-blur-sm hover:bg-white/80 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFDAB9] to-[#FFB347] flex items-center justify-center text-white text-lg">
                💰
              </div>
              <div>
                <div className="text-[#5D4E4E] brush-title">今日开销</div>
                <div className="text-xs text-[#5D4E4E]/50 brush-text">记录花费</div>
              </div>
            </div>
            <input
              type="text"
              value={selectedLog?.expense || ''}
              onChange={(e) => updateLog('expense', e.target.value)}
              placeholder="今日花了多少钱..."
              className="w-full px-4 py-3 bg-white/80 rounded-xl text-[#5D4E4E] brush-text focus:outline-none focus:ring-2 focus:ring-[#FFDAB9]"
            />
          </div>

          <div className="p-5 rounded-3xl bg-white/60 backdrop-blur-sm hover:bg-white/80 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#98FB98] to-[#90EE90] flex items-center justify-center text-white text-lg">
                🍽️
              </div>
              <div>
                <div className="text-[#5D4E4E] brush-title">饮食</div>
                <div className="text-xs text-[#5D4E4E]/50 brush-text">今日吃了什么</div>
              </div>
            </div>
            <textarea
              value={selectedLog?.diet || ''}
              onChange={(e) => updateLog('diet', e.target.value)}
              placeholder="早餐、午餐、晚餐..."
              rows={3}
              className="w-full px-4 py-3 bg-white/80 rounded-xl text-[#5D4E4E] brush-text focus:outline-none focus:ring-2 focus:ring-[#98FB98] resize-none"
            />
          </div>

          <div className="p-5 rounded-3xl bg-white/60 backdrop-blur-sm hover:bg-white/80 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#87CEEB] to-[#6495ED] flex items-center justify-center text-white text-lg">
                🏃
              </div>
              <div>
                <div className="text-[#5D4E4E] brush-title">运动</div>
                <div className="text-xs text-[#5D4E4E]/50 brush-text">动起来吧</div>
              </div>
            </div>
            <textarea
              value={selectedLog?.exercise || ''}
              onChange={(e) => updateLog('exercise', e.target.value)}
              placeholder="今天做了什么运动..."
              rows={3}
              className="w-full px-4 py-3 bg-white/80 rounded-xl text-[#5D4E4E] brush-text focus:outline-none focus:ring-2 focus:ring-[#87CEEB] resize-none"
            />
          </div>

          <div className="p-5 rounded-3xl bg-white/60 backdrop-blur-sm hover:bg-white/80 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#DDA0DD] to-[#BA55D3] flex items-center justify-center text-white text-lg">
                📚
              </div>
              <div>
                <div className="text-[#5D4E4E] brush-title">学习</div>
                <div className="text-xs text-[#5D4E4E]/50 brush-text">学无止境</div>
              </div>
            </div>
            <textarea
              value={selectedLog?.study || ''}
              onChange={(e) => updateLog('study', e.target.value)}
              placeholder="今天学了什么..."
              rows={3}
              className="w-full px-4 py-3 bg-white/80 rounded-xl text-[#5D4E4E] brush-text focus:outline-none focus:ring-2 focus:ring-[#DDA0DD] resize-none"
            />
          </div>

          <div className="p-5 rounded-3xl bg-white/60 backdrop-blur-sm hover:bg-white/80 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFC0CB] to-[#FF69B4] flex items-center justify-center text-white text-lg">
                📅
              </div>
              <div>
                <div className="text-[#5D4E4E] brush-title">今日行程</div>
                <div className="text-xs text-[#5D4E4E]/50 brush-text">安排好每一天</div>
              </div>
            </div>
            <textarea
              value={selectedLog?.schedule || ''}
              onChange={(e) => updateLog('schedule', e.target.value)}
              placeholder="今天的行程安排..."
              rows={3}
              className="w-full px-4 py-3 bg-white/80 rounded-xl text-[#5D4E4E] brush-text focus:outline-none focus:ring-2 focus:ring-[#FFC0CB] resize-none"
            />
          </div>

          <div className="p-5 rounded-3xl bg-white/60 backdrop-blur-sm hover:bg-white/80 transition-all md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#98FB98] to-[#3CB371] flex items-center justify-center text-white text-lg">
                🎯
              </div>
              <div>
                <div className="text-[#5D4E4E] brush-title">计划</div>
                <div className="text-xs text-[#5D4E4E]/50 brush-text">明日/未来计划</div>
              </div>
            </div>
            <textarea
              value={selectedLog?.plan || ''}
              onChange={(e) => updateLog('plan', e.target.value)}
              placeholder="明天/未来的计划..."
              rows={3}
              className="w-full px-4 py-3 bg-white/80 rounded-xl text-[#5D4E4E] brush-text focus:outline-none focus:ring-2 focus:ring-[#98FB98] resize-none"
            />
          </div>

          <div className="p-5 rounded-3xl bg-white/60 backdrop-blur-sm hover:bg-white/80 transition-all md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFD700] to-[#FFA500] flex items-center justify-center text-white text-lg">
                ✨
              </div>
              <div>
                <div className="text-[#5D4E4E] brush-title">总结</div>
                <div className="text-xs text-[#5D4E4E]/50 brush-text">今日收获</div>
              </div>
            </div>
            <textarea
              value={selectedLog?.summary || ''}
              onChange={(e) => updateLog('summary', e.target.value)}
              placeholder="今天的收获和总结..."
              rows={3}
              className="w-full px-4 py-3 bg-white/80 rounded-xl text-[#5D4E4E] brush-text focus:outline-none focus:ring-2 focus:ring-[#FFD700] resize-none"
            />
          </div>

          <div className="p-5 rounded-3xl bg-white/60 backdrop-blur-sm hover:bg-white/80 transition-all md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#9370DB] to-[#6A5ACD] flex items-center justify-center text-white text-lg">
                💡
              </div>
              <div>
                <div className="text-[#5D4E4E] brush-title">感悟</div>
                <div className="text-xs text-[#5D4E4E]/50 brush-text">心灵鸡汤</div>
              </div>
            </div>
            <textarea
              value={selectedLog?.insight || ''}
              onChange={(e) => updateLog('insight', e.target.value)}
              placeholder="今天的感悟和思考..."
              rows={3}
              className="w-full px-4 py-3 bg-white/80 rounded-xl text-[#5D4E4E] brush-text focus:outline-none focus:ring-2 focus:ring-[#9370DB] resize-none"
            />
          </div>

          <div className="p-5 rounded-3xl bg-white/60 backdrop-blur-sm hover:bg-white/80 transition-all md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFC0CB] to-[#FFB6C1] flex items-center justify-center text-white text-lg">
                {selectedLog?.mood || '😊'}
              </div>
              <div>
                <div className="text-[#5D4E4E] brush-title">今日心情</div>
                <div className="text-xs text-[#5D4E4E]/50 brush-text">选一个表情代表今天</div>
              </div>
            </div>
            <div className="flex justify-center gap-3 flex-wrap">
              {moodEmojis.map(item => (
                <button
                  key={item.emoji}
                  onClick={() => updateLog('mood', item.emoji)}
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-all ${
                    selectedLog?.mood === item.emoji
                      ? 'bg-white scale-125 shadow-lg'
                      : 'bg-white/50 hover:bg-white/80 hover:scale-110'
                  }`}
                >
                  {item.emoji}
                </button>
              ))}
            </div>
            <div className="text-center mt-3 text-sm text-[#5D4E4E]/60 brush-text">
              {moodEmojis.find(m => m.emoji === selectedLog?.mood)?.label || ''}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
