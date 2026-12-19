import { globSync, readFileSync } from 'node:fs'
import { dirname, relative, resolve } from 'node:path'
import ts from 'typescript'

const files = globSync('{frontend,backend}/src/**/*.{ts,tsx,js,mjs}')
if (!files.length) throw new Error('No application sources found')
for (const file of files) {
  const frontend = file.startsWith('frontend')
  const root = frontend ? 'frontend/src' : 'backend/src'
  const path = relative(root, file).replaceAll('\\', '/')
  const { importedFiles } = ts.preProcessFile(
    readFileSync(file, 'utf8'),
    true,
    true,
  )
  for (const { fileName: spec } of importedFiles) {
    const target = relative(root, resolve(dirname(file), spec)).replaceAll(
      '\\',
      '/',
    )
    const outside = spec.startsWith('.') && target.startsWith('../')
    const wrongRuntime = frontend
      ? /^(node:|express$|mongoose$|backend(\/|$))/
      : /^(react(\/|$)|react-dom(\/|$)|frontend(\/|$))/
    const skipLayer =
      path.startsWith('modules/products/') &&
      ((path.endsWith('/routes.ts') && /\/model(\.ts)?$/.test(target)) ||
        (path.endsWith('/service.ts') &&
          (/\/routes(\.ts)?$/.test(target) || spec === 'express')) ||
        (path.endsWith('/model.ts') &&
          (/\/(routes|service)(\.ts)?$/.test(target) || spec === 'express')))
    if (outside || wrongRuntime.test(spec) || skipLayer) {
      console.error(`Invalid application dependency: ${file} imports ${spec}`)
      process.exitCode = 1
    }
  }
}
if (!process.exitCode)
  console.log(`Checked import boundaries in ${files.length} application files.`)
