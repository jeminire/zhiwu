import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api'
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

export default function Home() {
  const [isEditingAvatar, setIsEditingAvatar] = useState(false)
  const [uploadingAvatar, setUploadingAvatar] = useState<string | null>(null)
  const { profile, refreshProfile } = useData()
  const navigate = useNavigate()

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

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-lg space-y-8">
        <div className="flex flex-col items-center animate-float">
          <div className="relative mb-6">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FFC0CB]/40 via-[#87CEEB]/40 to-[#98FB98]/40 blur-3xl" />
            <div 
              className="relative w-52 h-52 rounded-full overflow-hidden cursor-pointer transition-all duration-500 hover:scale-105"
              onClick={() => setIsEditingAvatar(true)}
            >
              {avatar ? (
                <img src={avatar} alt="头像" className="w-full h-full object-cover" />
              ) : (
                <DefaultAvatar />
              )}
            </div>
            <div 
              className="absolute bottom-3 right-3 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer"
              onClick={() => setIsEditingAvatar(true)}
            >
              <svg className="w-6 h-6 text-[#5D4E4E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
          </div>

          <div className="text-center">
            <div className="text-2xl text-[#5D4E4E] brush-title mb-2">
              {profile?.greeting || '你好'}
            </div>
            <div className="text-lg text-[#5D4E4E]/60 brush-text">
              {profile?.welcome || '欢迎'}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="p-6 rounded-3xl bg-white/80 backdrop-blur-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FFC0CB] to-[#FFB6C1] flex items-center justify-center text-white">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xl text-[#5D4E4E] brush-title">知吾</div>
                  <div className="text-sm text-[#5D4E4E]/50">{profile?.slogan || ''}</div>
                </div>
              </div>
              <button
                onClick={() => navigate('/about')}
                className="w-12 h-12 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform shadow-lg"
                style={{ background: 'linear-gradient(135deg, #FFC0CB, #87CEEB)' }}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#FFC0CB]/60" />
          <div className="w-2 h-2 rounded-full bg-[#87CEEB]/60" />
          <div className="w-2 h-2 rounded-full bg-[#98FB98]/60" />
          <div className="w-2 h-2 rounded-full bg-[#FFDAB9]/60" />
        </div>
      </div>

      {isEditingAvatar && (
        <div className="modal-overlay" onClick={() => setIsEditingAvatar(false)}>
          <div className="modal-content p-8" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-[#5D4E4E] handwritten mb-4 text-center">
              更换头像
            </h3>
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-full overflow-hidden hand-drawn-avatar mb-6">
                {avatar ? (
                  <img src={avatar} alt="当前头像" className="w-full h-full object-cover" />
                ) : (
                  <DefaultAvatar />
                )}
              </div>
              <label className="hand-drawn-btn text-white cursor-pointer hover:opacity-90 px-8 py-3" style={{ background: 'linear-gradient(135deg, #FFC0CB, #87CEEB)' }}>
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
                className="mt-6 text-sm text-[#5D4E4E]/50 hover:text-[#5D4E4E]"
              >
                取消
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}