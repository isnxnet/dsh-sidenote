/**
 * Guards the shipped DSH client bundle: it must register through the shell's
 * module loader, expose `apply`, register all three slots, and inject its
 * stylesheet — the parts of the integration that unit tests of shared code
 * cannot see.
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const bundle = readFileSync(resolve(process.cwd(), 'dist/client.js'), 'utf8')

type Registered = { name: string; key?: string; id?: string }

function reactShim(): unknown {
  const jsx = (type: unknown, props: unknown) => ({ type, props })
  return {
    createElement: jsx,
    Fragment: 'fragment',
    useRef: (value: unknown) => ({ current: value }),
    useEffect: () => {},
    useLayoutEffect: () => {},
    useMemo: (fn: () => unknown) => fn(),
    useState: (value: unknown) => [value, () => {}],
    forwardRef: (render: unknown) => render,
    jsx,
    jsxs: jsx,
  }
}

describe('dsh client bundle', () => {
  it('registers the panel, rail icon, composer bridge and stylesheet', () => {
    const registered: Registered[] = []
    const cleanups: Array<() => void> = []
    let loaderId = ''

    const win = window as unknown as { __ModuleLoader__?: unknown }
    win.__ModuleLoader__ = {
      load(registration: { id: string; factory: (require: (id: string) => unknown) => unknown }) {
        loaderId = registration.id
        const exports = registration.factory(() => reactShim()) as { apply: (ctx: unknown) => void; inject: string[] }
        expect(exports.inject).toEqual(['slots', 'layout', 'locale'])

        const ctx = {
          effect(factory: () => void | (() => void)) {
            const cleanup = factory()
            if (typeof cleanup === 'function') cleanups.push(cleanup)
          },
          slots: {
            inject(_name: string, factory: () => unknown) {
              const result = factory() as Generator<() => void> | (() => void)
              if (typeof (result as Generator<() => void>).next !== 'function') {
                if (typeof result === 'function') cleanups.push(result)
                return
              }
              const iterator = result as Generator<() => void>
              let next = iterator.next()
              while (!next.done) {
                if (typeof next.value === 'function') cleanups.push(next.value)
                next = iterator.next()
              }
            },
            register(definition: Registered) {
              registered.push(definition)
              return () => {}
            },
          },
          get: () => undefined,
        }
        exports.apply(ctx)
      },
    }

    // eslint-disable-next-line no-eval
    window.eval(bundle)

    expect(loaderId).toBe('dsh-sidenote')
    expect(registered.map((entry) => entry.name)).toEqual([
      'main',
      'sidebar.panellist',
      'conversation.input.left',
    ])
    expect(registered.find((entry) => entry.name === 'main')?.key).toBe('sidenote')
    expect(registered.find((entry) => entry.name === 'sidebar.panellist')?.id).toBe('sidenote')

    const style = document.querySelector('style[data-dsh-plugin="dsh-sidenote"]')
    expect(style?.textContent).toContain('.sn-root')
    expect(style?.textContent).toContain("html[data-theme='dark']")

    // Disposal is part of the bundle contract: styles must be removable.
    for (const cleanup of cleanups) cleanup()
    expect(document.querySelector('style[data-dsh-plugin="dsh-sidenote"]')).toBeNull()
  })
})
