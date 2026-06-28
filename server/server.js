import express from 'express'
import cors from 'cors'
import multer from 'multer'
import path from 'path'
import { fileURLToPath } from 'url'
import { db, initDb } from './db.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const port = process.env.PORT || 5002

app.use(cors())
app.use(express.json())

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, 'uploads'))
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, uniqueSuffix + path.extname(file.originalname))
  }
})

const upload = multer({ 
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024
  },
  fileFilter: function (req, file, cb) {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true)
    } else {
      cb(new Error('Only image files are allowed'))
    }
  }
})

app.get('/api/profile', async (req, res) => {
  try {
    const profile = db.data.profile
    res.json(profile)
  } catch (err) {
    console.error('Error in /api/profile:', err)
    res.status(500).json({ error: err.message })
  }
})

app.post('/api/profile', async (req, res) => {
  db.data.profile = { ...db.data.profile, ...req.body }
  await db.write()
  res.json(db.data.profile)
})

app.post('/api/profile/avatar', upload.single('avatar'), async (req, res) => {
  if (req.file) {
    const avatarUrl = `/uploads/${req.file.filename}`
    db.data.profile.avatar = avatarUrl
    await db.write()
    res.json({ avatar: avatarUrl })
  } else {
    res.status(400).json({ error: 'No file uploaded' })
  }
})

app.get('/api/work-experiences', async (req, res) => {
  res.json(db.data.workExperiences)
})

app.post('/api/work-experiences', async (req, res) => {
  const newItem = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date().toISOString()
  }
  db.data.workExperiences.push(newItem)
  await db.write()
  res.json(newItem)
})

app.put('/api/work-experiences/:id', async (req, res) => {
  const index = db.data.workExperiences.findIndex(item => item.id === req.params.id)
  if (index !== -1) {
    db.data.workExperiences[index] = { ...db.data.workExperiences[index], ...req.body }
    await db.write()
    res.json(db.data.workExperiences[index])
  } else {
    res.status(404).json({ error: 'Not found' })
  }
})

app.delete('/api/work-experiences/:id', async (req, res) => {
  db.data.workExperiences = db.data.workExperiences.filter(item => item.id !== req.params.id)
  await db.write()
  res.json({ success: true })
})

app.get('/api/project-experiences', async (req, res) => {
  res.json(db.data.projectExperiences)
})

app.post('/api/project-experiences', async (req, res) => {
  const newItem = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date().toISOString()
  }
  db.data.projectExperiences.push(newItem)
  await db.write()
  res.json(newItem)
})

app.put('/api/project-experiences/:id', async (req, res) => {
  const index = db.data.projectExperiences.findIndex(item => item.id === req.params.id)
  if (index !== -1) {
    db.data.projectExperiences[index] = { ...db.data.projectExperiences[index], ...req.body }
    await db.write()
    res.json(db.data.projectExperiences[index])
  } else {
    res.status(404).json({ error: 'Not found' })
  }
})

app.delete('/api/project-experiences/:id', async (req, res) => {
  db.data.projectExperiences = db.data.projectExperiences.filter(item => item.id !== req.params.id)
  await db.write()
  res.json({ success: true })
})

app.get('/api/skills', async (req, res) => {
  res.json(db.data.skills)
})

app.post('/api/skills', async (req, res) => {
  const newItem = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date().toISOString()
  }
  db.data.skills.push(newItem)
  await db.write()
  res.json(newItem)
})

app.put('/api/skills/:id', async (req, res) => {
  const index = db.data.skills.findIndex(item => item.id === req.params.id)
  if (index !== -1) {
    db.data.skills[index] = { ...db.data.skills[index], ...req.body }
    await db.write()
    res.json(db.data.skills[index])
  } else {
    res.status(404).json({ error: 'Not found' })
  }
})

app.delete('/api/skills/:id', async (req, res) => {
  db.data.skills = db.data.skills.filter(item => item.id !== req.params.id)
  await db.write()
  res.json({ success: true })
})

app.get('/api/self-evaluations', async (req, res) => {
  res.json(db.data.selfEvaluations)
})

app.post('/api/self-evaluations', async (req, res) => {
  const newItem = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date().toISOString()
  }
  db.data.selfEvaluations.push(newItem)
  await db.write()
  res.json(newItem)
})

app.put('/api/self-evaluations/:id', async (req, res) => {
  const index = db.data.selfEvaluations.findIndex(item => item.id === req.params.id)
  if (index !== -1) {
    db.data.selfEvaluations[index] = { ...db.data.selfEvaluations[index], ...req.body }
    await db.write()
    res.json(db.data.selfEvaluations[index])
  } else {
    res.status(404).json({ error: 'Not found' })
  }
})

app.delete('/api/self-evaluations/:id', async (req, res) => {
  db.data.selfEvaluations = db.data.selfEvaluations.filter(item => item.id !== req.params.id)
  await db.write()
  res.json({ success: true })
})

app.get('/api/portfolio', async (req, res) => {
  res.json(db.data.portfolio)
})

app.post('/api/portfolio', async (req, res) => {
  const newItem = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date().toISOString()
  }
  db.data.portfolio.push(newItem)
  await db.write()
  res.json(newItem)
})

app.put('/api/portfolio/:id', async (req, res) => {
  const index = db.data.portfolio.findIndex(item => item.id === req.params.id)
  if (index !== -1) {
    db.data.portfolio[index] = { ...db.data.portfolio[index], ...req.body }
    await db.write()
    res.json(db.data.portfolio[index])
  } else {
    res.status(404).json({ error: 'Not found' })
  }
})

app.delete('/api/portfolio/:id', async (req, res) => {
  db.data.portfolio = db.data.portfolio.filter(item => item.id !== req.params.id)
  await db.write()
  res.json({ success: true })
})

app.get('/api/learning', async (req, res) => {
  res.json(db.data.learning)
})

app.post('/api/learning', async (req, res) => {
  const newItem = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date().toISOString()
  }
  db.data.learning.push(newItem)
  await db.write()
  res.json(newItem)
})

app.put('/api/learning/:id', async (req, res) => {
  const index = db.data.learning.findIndex(item => item.id === req.params.id)
  if (index !== -1) {
    db.data.learning[index] = { ...db.data.learning[index], ...req.body }
    await db.write()
    res.json(db.data.learning[index])
  } else {
    res.status(404).json({ error: 'Not found' })
  }
})

app.delete('/api/learning/:id', async (req, res) => {
  db.data.learning = db.data.learning.filter(item => item.id !== req.params.id)
  await db.write()
  res.json({ success: true })
})

app.get('/api/logs', async (req, res) => {
  res.json(db.data.logs)
})

app.post('/api/logs', async (req, res) => {
  const newItem = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date().toISOString()
  }
  db.data.logs.push(newItem)
  await db.write()
  res.json(newItem)
})

app.put('/api/logs/:id', async (req, res) => {
  const index = db.data.logs.findIndex(item => item.id === req.params.id)
  if (index !== -1) {
    db.data.logs[index] = { ...db.data.logs[index], ...req.body }
    await db.write()
    res.json(db.data.logs[index])
  } else {
    res.status(404).json({ error: 'Not found' })
  }
})

app.delete('/api/logs/:id', async (req, res) => {
  db.data.logs = db.data.logs.filter(item => item.id !== req.params.id)
  await db.write()
  res.json({ success: true })
})

app.get('/api/stats/progress', async (req, res) => {
  const totalSkills = db.data.skills.length
  const totalProjects = db.data.projectExperiences.length + db.data.portfolio.length
  const totalLogs = db.data.logs.length
  const learningProgress = db.data.learning.length > 0 ? Math.min(100, Math.round((db.data.learning.filter(l => l.completed).length / db.data.learning.length) * 100)) : 0

  res.json({
    totalSkills,
    totalProjects,
    totalLogs,
    learningProgress
  })
})

app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

app.use(express.static(path.join(__dirname, '../dist')))

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist', 'index.html'))
})

app.use((err, req, res, next) => {
  console.error('Server error:', err)
  res.status(500).json({ error: err.message || 'Internal server error' })
})

initDb().then(() => {
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${port}`)
  })
})