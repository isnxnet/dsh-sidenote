import { build } from 'esbuild'
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

const OUT = 'dist/client.js'
const ID = 'dsh-sidenote'

const result = await build({
  entryPoints: ['src/integration/client.tsx'],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: ['chrome110'],
  external: ['react'],
  jsx: 'automatic',
  loader: { '.css': 'text' },
  minify: true,
  legalComments: 'none',
})

const code = result.outputFiles[0].text
const body = code.replace(/\n\/\/# sourceMappingURL=.*$/u, '')

// DSH loads plugin client scripts as classic scripts that register a lazy
// CommonJS factory with the shell's module loader. React comes from the
// shell's module table; everything else is bundled.
const wrapped = `window.__ModuleLoader__.load({id:${JSON.stringify(ID)},factory:function(require){var module={exports:{}};(function(module,exports,require){${body}
})(module,module.exports,require);return module.exports}});`

await mkdir(dirname(OUT), { recursive: true })
await writeFile(OUT, wrapped)
console.log(`built ${OUT} (${(wrapped.length / 1024).toFixed(1)} kB)`)
