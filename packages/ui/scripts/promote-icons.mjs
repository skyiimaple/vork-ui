#!/usr/bin/env node
/**
 * 将 vork-server 文件库中的指定远程 SVG 图标「转正」内置到 vork-ui 的 motion.ts 中。
 *
 * 用法：
 *   VORK_ICONS_MANIFEST_URL=<manifestUrl> pnpm icons:promote icon-a icon-b
 *   pnpm icons:promote --url=<manifestUrl> icon-a icon-b
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const args = process.argv.slice(2)
let manifestUrl = process.env.VORK_ICONS_MANIFEST_URL || ''
const names = []

for (const arg of args) {
  if (arg.startsWith('--url=')) {
    manifestUrl = arg.slice('--url='.length).trim()
  } else if (!arg.startsWith('-')) {
    names.push(arg.trim())
  }
}

if (!manifestUrl || names.length === 0) {
  console.error(
    '用法: pnpm icons:promote --url=<manifestUrl> <icon-name> [icon-name...]（或设置环境变量 VORK_ICONS_MANIFEST_URL）',
  )
  process.exit(1)
}

const response = await fetch(manifestUrl, { headers: { Accept: 'application/json' } })
if (!response.ok) {
  console.error(`拉取图标清单失败 (${response.status}): ${manifestUrl}`)
  process.exit(1)
}

const json = await response.json()
const manifest = json?.data?.items ? json.data : json
const byName = new Map((manifest?.items ?? []).map((item) => [item.name, item]))

const motionPath = resolve(import.meta.dirname, '../src/icons/motion.ts')
let source = readFileSync(motionPath, 'utf8')
const anchor = '\n} as const satisfies Record<string, string>'
if (!source.includes(anchor)) {
  console.error('无法定位 motion.ts 插入锚点')
  process.exit(1)
}

const promoted = []
for (const name of names) {
  const item = byName.get(name)
  if (!item) {
    console.error(`未在远程清单中找到图标: ${name}`)
    process.exit(1)
  }
  const escaped = item.svg.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${')
  const keyPattern = new RegExp(`  '${name}': \`[\\s\\S]*?\`,\\n`, 'm')
  const entry = `  '${name}': \`${escaped}\`,\n`
  if (keyPattern.test(source)) {
    source = source.replace(keyPattern, entry)
  } else {
    source = source.replace(anchor, `\n${entry}${anchor}`)
  }
  promoted.push(name)
}

writeFileSync(motionPath, source, 'utf8')
console.log(`已将以下图标内置到 packages/ui/src/icons/motion.ts: ${promoted.join(', ')}`)
console.log('提示: 请运行 pnpm format && pnpm test 验证单测与格式。')
