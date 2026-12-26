import { cp, mkdir, rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

// Only publish website files. Resume.pdf stays in one place between updates.
const output = fileURLToPath(new URL('./dist/', import.meta.url))
await rm(output, { recursive: true, force: true })
await mkdir(output)
for (const file of ['index.html', 'style.css', 'site.js', 'assets', 'Resume.pdf', 'sitemap.xml']) {
  await cp(file, output + file, {
    recursive: true,
    filter: path => !path.endsWith('.webp.json'),
  })
}
