import { readFileSync, writeFileSync, unlinkSync, readdirSync, statSync } from 'fs'
import { join, extname } from 'path'

const DOCS_DIR = './src/content/docs'

function stripHtmlTags(str) {
  return str.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ')
}

function convertSpecsTable(content) {
  return content.replace(
    /<table[^>]*class="specs-table"[^>]*>\s*<tbody>([\s\S]*?)<\/tbody>\s*<\/table>/g,
    (_, tbody) => {
      const rows = []
      const rowRe = /<tr><td>([\s\S]*?)<\/td><td>([\s\S]*?)<\/td><\/tr>/g
      let m
      while ((m = rowRe.exec(tbody)) !== null) {
        const key = stripHtmlTags(m[1]).trim()
        const val = stripHtmlTags(m[2]).trim()
        rows.push(`| ${key} | ${val} |`)
      }
      if (rows.length === 0) return ''
      return `| | |\n|---|---|\n${rows.join('\n')}`
    }
  )
}

function convertMdxToMarkdoc(content) {
  // 1. Remove import lines
  content = content.replace(/^import\s+\{[^}]+\}\s+from\s+'[^']+'\n?/gm, '')

  // 2. Remove blank lines left at top after removing imports (between frontmatter and body)
  content = content.replace(/(---\n)((\n)+)/, '$1\n')

  // 3. Aside: <Aside type="x"> → {% aside type="x" %}, </Aside> → {% /aside %}
  content = content.replace(/<Aside(\s+type="([^"]+)")?>/g, (_, _a, type) =>
    type ? `{% aside type="${type}" %}` : '{% aside %}'
  )
  content = content.replace(/<\/Aside>/g, '{% /aside %}')

  // 4. CardGrid
  content = content.replace(/<CardGrid(\s+stagger)?>/g, (_, stagger) =>
    stagger ? '{% cardgrid stagger=true %}' : '{% cardgrid %}'
  )
  content = content.replace(/<\/CardGrid>/g, '{% /cardgrid %}')

  // 5. Card: <Card title="T" icon="i"> → {% card title="T" icon="i" %}
  content = content.replace(/<Card\s+title="([^"]+)"(?:\s+icon="([^"]+)")?>/g, (_, title, icon) =>
    icon ? `{% card title="${title}" icon="${icon}" %}` : `{% card title="${title}" %}`
  )
  content = content.replace(/<\/Card>/g, '{% /card %}')

  // 6. Badge from starlight: <Badge text="T" variant="V" /> or <Badge>text</Badge>
  content = content.replace(/<Badge\s+text="([^"]+)"(?:\s+variant="([^"]+)")?[^/]*/g, (_, text, variant) =>
    variant ? `{% badge text="${text}" variant="${variant}" /%}` : `{% badge text="${text}" /%}`
  )
  content = content.replace(/<Badge\s*\/>/g, '')

  // 7. badge-calibrated span
  content = content.replace(/<span class="badge-calibrated">([^<]+)<\/span>/g, (_, text) =>
    `{% badge text="${text}" variant="calibrated" /%}`
  )
  content = content.replace(/<span class="badge-gated">([^<]+)<\/span>/g, (_, text) =>
    `{% badge text="${text}" variant="gated" /%}`
  )

  // 8. Steps
  content = content.replace(/<Steps>/g, '{% steps %}')
  content = content.replace(/<\/Steps>/g, '{% /steps %}')

  // 9. Convert specs-table HTML to markdown table
  content = convertSpecsTable(content)

  // 10. Clean up {/* JSX comments */}
  content = content.replace(/\{\/\*[\s\S]*?\*\/\}/g, '')

  return content
}

function walkDir(dir, callback) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) {
      walkDir(full, callback)
    } else if (extname(full) === '.mdx') {
      callback(full)
    }
  }
}

let converted = 0
walkDir(DOCS_DIR, (mdxPath) => {
  const mdocPath = mdxPath.replace(/\.mdx$/, '.mdoc')
  const original = readFileSync(mdxPath, 'utf-8')
  const converted_content = convertMdxToMarkdoc(original)
  writeFileSync(mdocPath, converted_content, 'utf-8')
  unlinkSync(mdxPath)
  console.log(`✓ ${mdxPath.replace(DOCS_DIR + '/', '')}`)
  converted++
})

console.log(`\nConverted ${converted} files.`)
