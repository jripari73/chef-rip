import 'dotenv/config'
import pg from 'pg'
import { createApp } from './app.ts'

const connectionString = process.env.DATABASE_URL
const pool = connectionString ? new pg.Pool({ connectionString }) : null
if (!pool) console.warn('DATABASE_URL is not set; contact submissions are unavailable.')

const app = createApp(pool ? async ({ name, email, message }) => {
  await pool.query(
    'INSERT INTO inquiries (name, email, message) VALUES ($1, $2, $3)',
    [name, email, message],
  )
} : null)

const port = Number(process.env.PORT ?? 3001)
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid PORT')
app.listen(port, '0.0.0.0', () => console.log(`Chef Rips listening on port ${port}`))
