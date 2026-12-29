import assert from 'node:assert/strict'
import { once } from 'node:events'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { createApp, type Inquiry } from './app.ts'

async function withServer(store: ((inquiry: Inquiry) => Promise<void>) | null, run: (url: string) => Promise<void>) {
  const server = createApp(store).listen(0, '127.0.0.1')
  await once(server, 'listening')
  const address = server.address()
  assert.ok(address && typeof address !== 'string')
  try {
    await run(`http://127.0.0.1:${address.port}/api/inquiries`)
  } finally {
    await new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve()))
  }
}

function submit(url: string, body: unknown) {
  return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
}

test('stores a valid inquiry after trimming it', async () => {
  const saved: Inquiry[] = []
  await withServer(async inquiry => { saved.push(inquiry) }, async url => {
    const response = await submit(url, { name: ' Ada ', email: ' ada@example.com ', message: ' Hello ' })
    assert.equal(response.status, 201)
    assert.deepEqual(saved, [{ name: 'Ada', email: 'ada@example.com', message: 'Hello' }])
  })
})

test('rejects invalid input without storing it', async () => {
  let called = false
  await withServer(async () => { called = true }, async url => {
    assert.equal((await submit(url, { name: 'A', email: 'invalid', message: 'Hello' })).status, 400)
    assert.equal((await submit(url, { name: 'A', email: 'a@example.com', message: ' '.repeat(2) })).status, 400)
    assert.equal((await submit(url, { name: 'A', email: 'a@example.com', message: 'x'.repeat(5001) })).status, 400)
    assert.equal(called, false)
  })
})

test('reports unavailable or failed storage rather than claiming success', async () => {
  const body = { name: 'Ada', email: 'ada@example.com', message: 'Hello' }
  await withServer(null, async url => assert.equal((await submit(url, body)).status, 503))
  await withServer(async () => { throw new Error('Database unavailable') }, async url => {
    assert.equal((await submit(url, body)).status, 500)
  })
})

test('serves the app for browser routes without masking API or missing asset errors', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'chef-rips-static-'))
  await writeFile(join(directory, 'index.html'), '<html>app</html>')
  const server = createApp(null, directory).listen(0, '127.0.0.1')
  try {
    await once(server, 'listening')
    const address = server.address()
    assert.ok(address && typeof address !== 'string')
    const url = `http://127.0.0.1:${address.port}`

    const page = await fetch(`${url}/future/page`, { headers: { Accept: 'text/html' } })
    assert.equal(page.status, 200)
    assert.equal(await page.text(), '<html>app</html>')
    assert.equal((await fetch(`${url}/api/missing`, { headers: { Accept: 'text/html' } })).status, 404)
    assert.equal((await fetch(`${url}/missing.js`, { headers: { Accept: 'text/html' } })).status, 404)
    assert.equal((await fetch(`${url}/future/page`, { headers: { Accept: 'application/json' } })).status, 404)
  } finally {
    await new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve()))
    await rm(directory, { recursive: true, force: true })
  }
})
