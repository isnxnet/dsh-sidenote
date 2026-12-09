/** Full plugin build: type-check the sources, then emit the DSH client bundle. */
import { spawnSync } from 'node:child_process'

function run(command, args) {
  const result = spawnSync(command, args, { stdio: 'inherit' })
  if (result.status !== 0) process.exit(result.status ?? 1)
}

run('node', ['node_modules/typescript/bin/tsc', '--noEmit'])
run('node', ['scripts/build-client.mjs'])
