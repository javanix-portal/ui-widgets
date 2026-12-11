import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

describe('styles', () => {
  it('draws the group hairline after the action reset, so two actions in a row keep their divider', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/styles.css'), 'utf8')
    const divider = css.indexOf('.pw-sgroup-body > * + * {')
    const reset = css.indexOf('.pw-saction {')
    expect(reset).toBeGreaterThan(-1)
    expect(divider).toBeGreaterThan(reset)
    expect(css.lastIndexOf('.pw-sgroup-body > * + * {')).toBe(divider) // only one such rule
  })
})
