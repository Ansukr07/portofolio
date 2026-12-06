import { build } from 'vite'
import { readFile, mkdir, writeFile, rm } from 'node:fs/promises'
import { resolve, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
const output = join(root, 'dist')
const serverOutput = join(root, 'dist-ssr')

await build({ root })
await build({ root, build: { ssr: 'src/entry-server.jsx', outDir: serverOutput } })

try {
  const { routes, render } = await import(pathToFileURL(join(serverOutput, 'entry-server.js')).href)
  const template = await readFile(join(output, 'index.html'), 'utf8')

  for (const route of routes) {
    const html = template.replace('<div id="root"></div>', `<div id="root">${render(route)}</div>`)
    const destination = route === '/' ? output : join(output, route.slice(1))
    await mkdir(destination, { recursive: true })
    await writeFile(join(destination, 'index.html'), html)
  }
} finally {
  await rm(serverOutput, { recursive: true, force: true })
}
