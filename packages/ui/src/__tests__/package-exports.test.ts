import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

interface PackageJsonShape {
  name: string
  private?: boolean
  license?: string
  main?: string
  module?: string
  types?: string
  publishConfig?: { access?: string }
  dependencies?: Record<string, string>
  peerDependencies?: Record<string, string>
  exports?: Record<string, string | { types?: string; import?: string }>
}

const packageRoot = resolve(import.meta.dirname, '../..')

describe('vork-ui npm package publish contract', () => {
  it('declares public metadata with zero runtime dependencies and no workspace specs', () => {
    const pkg = JSON.parse(
      readFileSync(resolve(packageRoot, 'package.json'), 'utf8'),
    ) as PackageJsonShape

    expect(pkg.name).toBe('vork-ui')
    expect(pkg.private).not.toBe(true)
    expect(pkg.license).toBe('MIT')
    expect(pkg.publishConfig?.access).toBe('public')

    expect(Object.keys(pkg.dependencies ?? {})).toHaveLength(0)
    expect(pkg.peerDependencies).toEqual({ vue: '>=3.5.0' })

    for (const spec of Object.values(pkg.peerDependencies ?? {})) {
      expect(spec).not.toContain('workspace:')
    }
  })

  it('has built artifacts on disk matching main, module, types, and exports', () => {
    const pkg = JSON.parse(
      readFileSync(resolve(packageRoot, 'package.json'), 'utf8'),
    ) as PackageJsonShape

    const expectedPaths = new Set<string>()
    if (pkg.main) expectedPaths.add(pkg.main)
    if (pkg.module) expectedPaths.add(pkg.module)
    if (pkg.types) expectedPaths.add(pkg.types)

    for (const target of Object.values(pkg.exports ?? {})) {
      if (typeof target === 'string') {
        expectedPaths.add(target)
      } else {
        if (target.import) expectedPaths.add(target.import)
        if (target.types) expectedPaths.add(target.types)
      }
    }

    expect(expectedPaths.size).toBeGreaterThanOrEqual(6)
    for (const relPath of expectedPaths) {
      expect(existsSync(resolve(packageRoot, relPath)), `Missing built file: ${relPath}`).toBe(true)
    }
  })
})
