import express from 'express'
import { rateLimit } from 'express-rate-limit'
import { extname, resolve } from 'node:path'

export type Inquiry = { name: string; email: string; message: string }
type StoreInquiry = (inquiry: Inquiry) => Promise<void>

export function createApp(storeInquiry: StoreInquiry | null, staticDirectory = resolve('dist')) {
  const app = express()
  // Render runs the application behind one reverse proxy.
  if (process.env.RENDER === 'true') app.set('trust proxy', 1)
  app.use('/api', rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
  }))
  app.use(express.json({ limit: '16kb' }))

  app.post('/api/inquiries', async (req, res) => {
    const body: unknown = req.body
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ error: 'Please provide your name, email, and message.' })
      return
    }
    const { name, email, message } = body as Record<string, unknown>
    if (
      typeof name !== 'string' || name.trim().length < 1 || name.trim().length > 100 ||
      typeof email !== 'string' || email.trim().length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof message !== 'string' || message.trim().length < 1 || message.trim().length > 5000
    ) {
      res.status(400).json({ error: 'Please provide a valid name, email, and message.' })
      return
    }
    if (!storeInquiry) {
      res.status(503).json({ error: 'Contact is not configured yet. Please try again later.' })
      return
    }
    try {
      await storeInquiry({ name: name.trim(), email: email.trim(), message: message.trim() })
      res.status(201).json({ message: 'Your inquiry has been received.' })
    } catch (error) {
      console.error('Failed to store inquiry:', error)
      res.status(500).json({ error: 'Your inquiry could not be saved. Please try again later.' })
    }
  })

  app.use(express.static(staticDirectory))
  app.get(/.*/, (req, res, next) => {
    if (req.path === '/api' || req.path.startsWith('/api/') || extname(req.path) || !req.accepts('html')) {
      next()
      return
    }
    res.sendFile(resolve(staticDirectory, 'index.html'))
  })
  return app
}
