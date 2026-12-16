import { describe, expect, it } from 'vitest'
import { sanitizeSvgMarkup } from '../icons/svg-sanitizer'

describe('sanitizeSvgMarkup', () => {
  it('strips blocked tags, inline handlers, dangerous URIs, and external style imports', () => {
    const dirty = `
      <svg viewBox="0 0 100 100" onload="alert(1)">
        <script>alert('xss')</script>
        <foreignObject><div>bad</div></foreignObject>
        <style>
          @import url("https://evil.test/a.css");
          @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
          .box { animation: fadeIn 1s ease; background: url(https://evil.test/x.png); }
        </style>
        <use href="https://evil.test/sprite.svg#x" />
        <a href="javascript:alert(1)"><rect width="10" height="10" onclick="evil()" /></a>
      </svg>
    `
    const safe = sanitizeSvgMarkup(dirty)
    expect(safe).not.toContain('<script')
    expect(safe).not.toContain('foreignObject')
    expect(safe).not.toContain('onload')
    expect(safe).not.toContain('onclick')
    expect(safe).not.toContain('javascript:')
    expect(safe).not.toContain('@import')
    expect(safe).not.toContain('https://evil.test')
    expect(safe).toContain('@keyframes fadeIn')
    expect(safe).toContain('xmlns="http://www.w3.org/2000/svg"')
  })

  it('isolates DOM ids, url(#...) references, and @keyframes names when scopeId is given', () => {
    const raw = `
      <svg viewBox="0 0 24 24">
        <defs>
          <linearGradient id="grad"><stop offset="0%" /></linearGradient>
        </defs>
        <style>
          @keyframes pulse { to { opacity: 0.5; } }
          .ring { fill: url(#grad); animation: pulse 1s infinite; }
        </style>
        <circle class="ring" cx="12" cy="12" r="8" fill="url(#grad)" />
      </svg>
    `
    const scopedA = sanitizeSvgMarkup(raw, { scopeId: 'instA' })
    const scopedB = sanitizeSvgMarkup(raw, { scopeId: 'instB' })

    expect(scopedA).toContain('id="instA_grad"')
    expect(scopedA).toContain('url(#instA_grad)')
    expect(scopedA).toContain('@keyframes instA_pulse')
    expect(scopedA).toContain('animation: instA_pulse')

    expect(scopedB).toContain('id="instB_grad"')
    expect(scopedB).not.toContain('instA_grad')
  })
})
