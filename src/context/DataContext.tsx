import { createContext, useContext, useState, useEffect, ReactNode, Dispatch, SetStateAction } from 'react'
import { api, Profile, DetailItem, LearningItem, LogData, Project } from '../api'

interface DataContextType {
  profile: Profile | null
  setProfile: Dispatch<SetStateAction<Profile | null>>
  refreshProfile: () => Promise<void>
  
  skills: DetailItem[]
  setSkills: Dispatch<SetStateAction<DetailItem[]>>
  refreshSkills: () => Promise<void>
  
  selfEvaluations: DetailItem[]
  setSelfEvaluations: Dispatch<SetStateAction<DetailItem[]>>
  refreshSelfEvaluations: () => Promise<void>
  
  workExperiences: DetailItem[]
  setWorkExperiences: Dispatch<SetStateAction<DetailItem[]>>
  refreshWorkExperiences: () => Promise<void>
  
  projectExperiences: DetailItem[]
  setProjectExperiences: Dispatch<SetStateAction<DetailItem[]>>
  refreshProjectExperiences: () => Promise<void>
  
  portfolio: Project[]
  setPortfolio: Dispatch<SetStateAction<Project[]>>
  refreshPortfolio: () => Promise<void>
  
  learning: LearningItem[]
  setLearning: Dispatch<SetStateAction<LearningItem[]>>
  refreshLearning: () => Promise<void>
  
  logs: LogData[]
  setLogs: Dispatch<SetStateAction<LogData[]>>
  refreshLogs: () => Promise<void>
  
  refreshAll: () => Promise<void>
}

const DataContext = createContext<DataContextType | null>(null)

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [skills, setSkills] = useState<DetailItem[]>([])
  const [selfEvaluations, setSelfEvaluations] = useState<DetailItem[]>([])
  const [workExperiences, setWorkExperiences] = useState<DetailItem[]>([])
  const [projectExperiences, setProjectExperiences] = useState<DetailItem[]>([])
  const [portfolio, setPortfolio] = useState<Project[]>([])
  const [learning, setLearning] = useState<LearningItem[]>([])
  const [logs, setLogs] = useState<LogData[]>([])

  const parseListData = (data: any) => {
    if (Array.isArray(data)) return data
    if (data && Array.isArray(data.value)) return data.value
    if (data && Array.isArray(data.data)) return data.data
    return []
  }

  const refreshProfile = async () => {
    try {
      const data = await api.profile.get()
      setProfile(data)
    } catch (err) {
      console.error('Failed to fetch profile:', err)
    }
  }

  const refreshSkills = async () => {
    try {
      const data = await api.skills.get()
      setSkills(parseListData(data))
    } catch (err) {
      console.error('Failed to fetch skills:', err)
    }
  }

  const refreshSelfEvaluations = async () => {
    try {
      const data = await api.selfEvaluations.get()
      setSelfEvaluations(parseListData(data))
    } catch (err) {
      console.error('Failed to fetch self evaluations:', err)
    }
  }

  const refreshWorkExperiences = async () => {
    try {
      const data = await api.workExperiences.get()
      setWorkExperiences(parseListData(data))
    } catch (err) {
      console.error('Failed to fetch work experiences:', err)
    }
  }

  const refreshProjectExperiences = async () => {
    try {
      const data = await api.projectExperiences.get()
      setProjectExperiences(parseListData(data))
    } catch (err) {
      console.error('Failed to fetch project experiences:', err)
    }
  }

  const refreshPortfolio = async () => {
    try {
      const data = await api.portfolio.get()
      setPortfolio(parseListData(data))
    } catch (err) {
      console.error('Failed to fetch portfolio:', err)
    }
  }

  const refreshLearning = async () => {
    try {
      const data = await api.learning.get()
      setLearning(parseListData(data))
    } catch (err) {
      console.error('Failed to fetch learning:', err)
    }
  }

  const refreshLogs = async () => {
    try {
      const data = await api.logs.get()
      setLogs(parseListData(data))
    } catch (err) {
      console.error('Failed to fetch logs:', err)
    }
  }

  const refreshAll = async () => {
    await Promise.all([
      refreshProfile(),
      refreshSkills(),
      refreshSelfEvaluations(),
      refreshWorkExperiences(),
      refreshProjectExperiences(),
      refreshPortfolio(),
      refreshLearning(),
      refreshLogs()
    ])
  }

  useEffect(() => {
    refreshAll()
  }, [])

  return (
    <DataContext.Provider value={{
      profile, setProfile, refreshProfile,
      skills, setSkills, refreshSkills,
      selfEvaluations, setSelfEvaluations, refreshSelfEvaluations,
      workExperiences, setWorkExperiences, refreshWorkExperiences,
      projectExperiences, setProjectExperiences, refreshProjectExperiences,
      portfolio, setPortfolio, refreshPortfolio,
      learning, setLearning, refreshLearning,
      logs, setLogs, refreshLogs,
      refreshAll
    }}>
      {children}
    </DataContext.Provider>
  )
}

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}
