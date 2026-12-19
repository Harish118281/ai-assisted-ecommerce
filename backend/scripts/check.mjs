import { spawnSync } from 'node:child_process'
import { globSync } from 'node:fs'

const [action, suite] = process.argv.slice(2)
const source = globSync('src/**/*.{ts,js,mts,mjs,cts,cjs}')

if (action === 'build') {
  if (!source.length) {
    console.log('PENDING backend build: no source in backend/src')
    process.exit(0)
  }
  run('typescript/bin/tsc', '-p', 'tsconfig.build.json')
} else if (action === 'test') {
  const folder = suite ? `tests/${suite}` : 'tests'
  const tests = globSync(`${folder}/**/*.{test,spec}.{ts,js,mts,mjs,cts,cjs}`)
  if (!tests.length && !source.length) {
    console.log(
      `PENDING backend ${suite ?? 'unit, integration and API'} tests: no implementation or tests yet`,
    )
    process.exit(0)
  }
  run('vitest/vitest.mjs', 'run', folder)
} else {
  throw new Error('Expected test or build')
}

/** @param {string} tool @param {string[]} args */
function run(tool, ...args) {
  const result = spawnSync(
    process.execPath,
    [`node_modules/${tool}`, ...args],
    { stdio: 'inherit' },
  )
  if (result.error) throw result.error
  process.exit(result.status ?? 1)
}
