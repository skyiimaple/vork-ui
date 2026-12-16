const BLOCKED_TAGS = new Set([
  'script',
  'iframe',
  'object',
  'embed',
  'foreignobject',
  'link',
  'meta',
  'base',
])

const SVG_NS = 'http://www.w3.org/2000/svg'
const FALLBACK_SVG = `<svg xmlns="${SVG_NS}" viewBox="0 0 24 24" fill="none"></svg>`

export interface SanitizeSvgOptions {
  /** Optional prefix used to isolate internal DOM ids, url(#...) references, and CSS keyframes. */
  scopeId?: string
}

function extractSvgSlice(raw: string): string {
  const match = raw.match(/<svg[\s\S]*<\/svg>/i)
  return match ? match[0] : raw.trim()
}

function sanitizeStyleText(css: string): string {
  return css
    .replace(/@import[\s\S]*?(?:;|$)/gi, '')
    .replace(/expression\s*\([^)]*\)/gi, '')
    .replace(/-moz-binding\s*:[^;]+;?/gi, '')
    .replace(/javascript\s*:/gi, '')
    .replace(/url\(\s*(['"]?)(?!#)(?:[^)"']+)\1\s*\)/gi, 'none')
}

function isDangerousUri(value: string): boolean {
  const normalized = value.replace(/[\u0000-\u0020]+/g, '').toLowerCase()
  return (
    normalized.startsWith('javascript:') ||
    normalized.startsWith('vbscript:') ||
    normalized.startsWith('data:text/html')
  )
}

function stripDangerousAttributes(element: Element) {
  const tagName = element.tagName.toLowerCase()
  const attrs = Array.from(element.attributes)
  for (const attr of attrs) {
    const lowerName = attr.name.toLowerCase()
    const trimmedVal = attr.value.trim()
    if (lowerName.startsWith('on')) {
      element.removeAttribute(attr.name)
      continue
    }
    if (lowerName === 'style') {
      const cleaned = sanitizeStyleText(attr.value)
      if (cleaned.trim()) element.setAttribute('style', cleaned)
      else element.removeAttribute('style')
      continue
    }
    if (
      lowerName === 'href' ||
      lowerName === 'xlink:href' ||
      lowerName === 'src' ||
      lowerName === 'action' ||
      lowerName === 'formaction'
    ) {
      if (isDangerousUri(trimmedVal)) {
        element.removeAttribute(attr.name)
        continue
      }
      if (tagName === 'use' && !trimmedVal.startsWith('#')) {
        element.removeAttribute(attr.name)
        continue
      }
      if (
        (lowerName === 'href' || lowerName === 'xlink:href') &&
        tagName !== 'use' &&
        !trimmedVal.startsWith('#')
      ) {
        element.removeAttribute(attr.name)
      }
    }
  }
}

function cleanDomTree(root: Element) {
  stripDangerousAttributes(root)
  if (root.tagName.toLowerCase() === 'style') {
    root.textContent = sanitizeStyleText(root.textContent ?? '')
  }
  const children = Array.from(root.children)
  for (const child of children) {
    if (BLOCKED_TAGS.has(child.tagName.toLowerCase())) {
      child.remove()
      continue
    }
    cleanDomTree(child)
  }
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function scopeSvgIdentifiers(svgNode: Element, scopeId: string) {
  const prefix = `${scopeId.replace(/[^a-zA-Z0-9_-]/g, '_')}_`
  const idMap = new Map<string, string>()

  const allNodes = [svgNode, ...Array.from(svgNode.querySelectorAll('*'))]
  for (const el of allNodes) {
    const id = el.getAttribute('id')
    if (id && !id.startsWith(prefix)) {
      const scoped = `${prefix}${id}`
      idMap.set(id, scoped)
      el.setAttribute('id', scoped)
    }
  }

  const keyframeNames = new Map<string, string>()
  for (const styleEl of Array.from(svgNode.querySelectorAll('style'))) {
    const css = styleEl.textContent ?? ''
    for (const match of css.matchAll(/@(?:-[a-z]+-)?keyframes\s+([a-zA-Z0-9_-]+)/g)) {
      const name = match[1]
      if (name && !name.startsWith(prefix)) {
        keyframeNames.set(name, `${prefix}${name}`)
      }
    }
  }

  const rewriteText = (input: string): string => {
    let out = input
    for (const [oldId, newId] of idMap.entries()) {
      const escaped = escapeRegExp(oldId)
      out = out.replace(new RegExp(`url\\(\\s*(['"]?)#${escaped}\\1\\s*\\)`, 'g'), `url(#${newId})`)
      out = out.replace(new RegExp(`#${escaped}\\b`, 'g'), `#${newId}`)
    }
    for (const [oldKf, newKf] of keyframeNames.entries()) {
      const escaped = escapeRegExp(oldKf)
      out = out.replace(new RegExp(`\\b${escaped}\\b`, 'g'), newKf)
    }
    return out
  }

  if (idMap.size > 0 || keyframeNames.size > 0) {
    for (const el of allNodes) {
      if (el.tagName.toLowerCase() === 'style') {
        el.textContent = rewriteText(el.textContent ?? '')
        continue
      }
      for (const attr of Array.from(el.attributes)) {
        const val = attr.value
        if (val.includes('#') || keyframeNames.size > 0) {
          const next = rewriteText(val)
          if (next !== val) el.setAttribute(attr.name, next)
        }
      }
    }
  }
}

export function sanitizeSvgMarkup(raw: string, options: SanitizeSvgOptions = {}): string {
  const candidate = extractSvgSlice(raw)
  if (!candidate) return FALLBACK_SVG

  if (typeof DOMParser === 'undefined') {
    return candidate
      .replace(
        /<(script|iframe|object|embed|foreignobject|link|meta|base)\b[^>]*>[\s\S]*?<\/\1>/gi,
        '',
      )
      .replace(/<(script|iframe|object|embed|foreignobject|link|meta|base)\b[^>]*\/?>/gi, '')
      .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
      .replace(/javascript\s*:/gi, '')
      .replace(/@import[\s\S]*?(?:;|$)/gi, '')
  }

  const parser = new DOMParser()
  const xmlDoc = parser.parseFromString(candidate, 'image/svg+xml')
  const parserError = xmlDoc.querySelector('parsererror')
  let svgNode: Element | null = parserError ? null : xmlDoc.documentElement

  if (!svgNode || svgNode.tagName.toLowerCase() !== 'svg') {
    const htmlDoc = parser.parseFromString(candidate, 'text/html')
    svgNode = htmlDoc.querySelector('svg')
  }

  if (!svgNode || svgNode.tagName.toLowerCase() !== 'svg') {
    return FALLBACK_SVG
  }

  cleanDomTree(svgNode)
  if (!svgNode.getAttribute('xmlns')) {
    svgNode.setAttribute('xmlns', SVG_NS)
  }
  if (options.scopeId) {
    scopeSvgIdentifiers(svgNode, options.scopeId)
  }

  return new XMLSerializer().serializeToString(svgNode)
}
