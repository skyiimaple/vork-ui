import { copyFile, mkdir } from 'node:fs/promises'
import { fileURLToPath, URL } from 'node:url'

const src = fileURLToPath(new URL('../src/tokens/theme.css', import.meta.url))
const distDir = fileURLToPath(new URL('../dist', import.meta.url))
const dest = fileURLToPath(new URL('../dist/tokens.css', import.meta.url))

await mkdir(distDir, { recursive: true })
await copyFile(src, dest)
