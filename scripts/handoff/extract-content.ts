#!/usr/bin/env ts-node

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { JSDOM } from 'jsdom'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

interface ContentSection {
  route: string
  title: string
  sections: {
    id: string
    heading: string
    content: string[]
  }[]
}

interface ContentData {
  routes: ContentSection[]
  index: { route: string; title: string; sections: string[] }[]
  timestamp: string
}

async function extractContent(baseUrl: string) {
  const handoffDir = path.join(__dirname, '../handoff')
  const routesPath = path.join(handoffDir, 'ROUTES.json')

  if (!fs.existsSync(routesPath)) {
    console.error('❌ ROUTES.json not found. Run crawl-routes first.')
    process.exit(1)
  }

  const routesData = JSON.parse(fs.readFileSync(routesPath, 'utf-8'))
  const pageRoutes = routesData.routes.filter((r: any) => r.type === 'page' && !r.hasDynamic)

  const contentData: ContentData = {
    routes: [],
    index: [],
    timestamp: new Date().toISOString()
  }

  console.log(`📄 Extracting content from ${pageRoutes.length} pages...`)

  for (const route of pageRoutes) {
    try {
      const url = `${baseUrl}${route.path}`
      console.log(`  → ${url}`)

      const response = await fetch(url)
      if (!response.ok) {
        console.log(`    ⚠️  Failed to fetch ${url}`)
        continue
      }

      const html = await response.text()
      const dom = new JSDOM(html)
      const document = dom.window.document

      // Extract title
      const title = document.querySelector('title')?.textContent || route.path

      // Extract main content sections
      const sections: ContentSection['sections'] = []
      const main = document.querySelector('main') || document.body

      // Find all headings and their content
      const headings = main.querySelectorAll('h1, h2, h3, h4, h5, h6')

      for (let i = 0; i < headings.length; i++) {
        const heading = headings[i]
        const level = parseInt(heading.tagName.charAt(1))
        const id = heading.id || heading.textContent?.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') || `heading-${i}`
        const text = heading.textContent?.trim() || ''

        // Skip if this is just a number or too short
        if (text.length < 3 || /^\d+$/.test(text)) continue

        // Extract content until next heading or end of section
        let content: string[] = []
        let nextElement = heading.nextElementSibling

        while (nextElement && !['H1', 'H2', 'H3', 'H4', 'H5', 'H6'].includes(nextElement.tagName)) {
          if (nextElement.tagName === 'P') {
            const text = nextElement.textContent?.trim()
            if (text) content.push(text)
          } else if (nextElement.tagName === 'UL' || nextElement.tagName === 'OL') {
            const items = Array.from(nextElement.querySelectorAll('li'))
              .map(li => `• ${li.textContent?.trim()}`)
              .filter(item => item.length > 2)
            content.push(...items)
          } else if (nextElement.tagName === 'DIV' || nextElement.tagName === 'SECTION') {
            // Extract button labels and important text
            const buttons = nextElement.querySelectorAll('button')
            buttons.forEach(btn => {
              const text = btn.textContent?.trim()
              if (text && text.length > 2) content.push(`[Button: ${text}]`)
            })

            // Extract form labels and inputs
            const inputs = nextElement.querySelectorAll('input, textarea')
            inputs.forEach(input => {
              const placeholder = input.getAttribute('placeholder')
              const label = nextElement.querySelector(`label[for="${input.id}"]`)
              if (placeholder) content.push(`[Input: ${placeholder}]`)
              if (label?.textContent) content.push(`[Label: ${label.textContent.trim()}]`)
            })
          }

          nextElement = nextElement.nextElementSibling
        }

        // Only add section if it has meaningful content
        if (text && (content.length > 0 || text.length > 10)) {
          sections.push({
            id,
            heading: text,
            content: content.slice(0, 20) // Limit content to avoid too much noise
          })
        }
      }

      // If no sections found, try to extract from common content areas
      if (sections.length === 0) {
        const contentSelectors = [
          '.hero-section',
          '.content',
          '.main-content',
          '[data-content]',
          'section',
          '.section'
        ]

        for (const selector of contentSelectors) {
          const elements = main.querySelectorAll(selector)
          if (elements.length > 0) {
            elements.forEach(el => {
              const text = el.textContent?.trim()
              if (text && text.length > 20) {
                sections.push({
                  id: el.id || el.className?.split(' ')[0] || 'content',
                  heading: el.querySelector('h1, h2, h3, h4, h5, h6')?.textContent?.trim() || 'Content',
                  content: text.split('\n').filter(line => line.trim().length > 10).slice(0, 10)
                })
              }
            })
            break
          }
        }
      }

      if (sections.length > 0) {
        contentData.routes.push({
          route: route.path,
          title,
          sections
        })

        contentData.index.push({
          route: route.path,
          title,
          sections: sections.map(s => s.heading)
        })
      }

    } catch (error) {
      console.log(`    ⚠️  Error processing ${route.path}: ${error.message}`)
    }
  }

  // Write content file
  const contentMd = generateMarkdown(contentData)
  fs.writeFileSync(path.join(handoffDir, 'CONTENT.md'), contentMd)

  console.log(`✅ Generated CONTENT.md with ${contentData.routes.length} routes`)
}

function generateMarkdown(data: ContentData): string {
  let md = `# Rust Rocket Content Documentation

Generated: ${data.timestamp}

## Table of Contents

`

  data.index.forEach(route => {
    md += `- [${route.title}](${route.route})\n`
    route.sections.forEach(section => {
      md += `  - [${section}](#${route.route.replace('/', '')}-${section.toLowerCase().replace(/\s+/g, '-')})\n`
    })
  })

  md += '\n---\n\n'

  data.routes.forEach(route => {
    md += `## ${route.title}\n\n`
    md += `**Route:** \`${route.route}\`\n\n`

    route.sections.forEach(section => {
      md += `### ${section.heading}\n\n`
      md += `**ID:** \`${section.id}\`\n\n`

      section.content.forEach(content => {
        md += `${content}\n\n`
      })

      md += '---\n\n'
    })

    md += '\n'
  })

  return md
}

// Main execution
const baseUrl = process.argv[2] || 'http://localhost:3030'
console.log(`🌐 Extracting content from ${baseUrl}`)
extractContent(baseUrl).catch(console.error)






