import { spawnSync } from 'node:child_process'

const npm = process.env.npm_execpath
if (!npm) throw new Error('Run npm run verify from the project root.')

for (const check of [
  'format:check',
  'lint',
  'typecheck',
  'architecture:check',
  'test',
  'build',
  'test:e2e',
]) {
  const result = spawnSync(process.execPath, [npm, 'run', check], {
    stdio: 'inherit',
    env: { ...process.env, E2E_PREVIEW: '1' },
  })
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
}
