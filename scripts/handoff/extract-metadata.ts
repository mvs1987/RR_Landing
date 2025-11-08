#!/usr/bin/env ts-node

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { JSDOM } from 'jsdom'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

interface PageMetadata {
  route: string
  url: string
  title: string
  description: string
  keywords: string[]
  canonical: string
  robots: string
  openGraph: {
    type: string
    title: string
    description: string
    image: string
    url: string
  }
  twitter: {
    card: string
    title: string
    description: string
    image: string
  }
  jsonLd: any[]
}

interface MetadataData {
  pages: PageMetadata[]
  timestamp: string
}

async function extractMetadata(baseUrl: string) {
  const handoffDir = path.join(__dirname, '../handoff')
  const routesPath = path.join(handoffDir, 'ROUTES.json')

  if (!fs.existsSync(routesPath)) {
    console.error('❌ ROUTES.json not found. Run crawl-routes first.')
    process.exit(1)
  }

  const routesData = JSON.parse(fs.readFileSync(routesPath, 'utf-8'))
  const pageRoutes = routesData.routes.filter((r: any) => r.type === 'page' && !r.hasDynamic)

  const metadataData: MetadataData = {
    pages: [],
    timestamp: new Date().toISOString()
  }

  console.log(`📊 Extracting metadata from ${pageRoutes.length} pages...`)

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

      // Extract basic metadata
      const title = document.querySelector('title')?.textContent || ''
      const description = document.querySelector('meta[name="description"]')?.getAttribute('content') || ''
      const keywords = document.querySelector('meta[name="keywords"]')?.getAttribute('content')?.split(',').map(k => k.trim()) || []
      const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || url
      const robots = document.querySelector('meta[name="robots"]')?.getAttribute('content') || ''

      // Extract Open Graph
      const ogType = document.querySelector('meta[property="og:type"]')?.getAttribute('content') || ''
      const ogTitle = document.querySelector('meta[property="og:title"]')?.getAttribute('content') || title
      const ogDescription = document.querySelector('meta[property="og:description"]')?.getAttribute('content') || description
      const ogImage = document.querySelector('meta[property="og:image"]')?.getAttribute('content') || ''
      const ogUrl = document.querySelector('meta[property="og:url"]')?.getAttribute('content') || url

      // Extract Twitter
      const twitterCard = document.querySelector('meta[name="twitter:card"]')?.getAttribute('content') || ''
      const twitterTitle = document.querySelector('meta[name="twitter:title"]')?.getAttribute('content') || title
      const twitterDescription = document.querySelector('meta[name="twitter:description"]')?.getAttribute('content') || description
      const twitterImage = document.querySelector('meta[name="twitter:image"]')?.getAttribute('content') || ''

      // Extract JSON-LD
      const jsonLdScripts = document.querySelectorAll('script[type="application/ld+json"]')
      const jsonLd: any[] = []

      jsonLdScripts.forEach(script => {
        try {
          const data = JSON.parse(script.textContent || '{}')
          if (data && typeof data === 'object') {
            jsonLd.push(data)
          }
        } catch (e) {
          // Invalid JSON, skip
        }
      })

      metadataData.pages.push({
        route: route.path,
        url,
        title,
        description,
        keywords,
        canonical,
        robots,
        openGraph: {
          type: ogType,
          title: ogTitle,
          description: ogDescription,
          image: ogImage,
          url: ogUrl
        },
        twitter: {
          card: twitterCard,
          title: twitterTitle,
          description: twitterDescription,
          image: twitterImage
        },
        jsonLd
      })

    } catch (error) {
      console.log(`    ⚠️  Error processing ${route.path}: ${error.message}`)
    }
  }

  // Write metadata file
  fs.writeFileSync(
    path.join(handoffDir, 'METADATA.json'),
    JSON.stringify(metadataData, null, 2)
  )

  // Extract and save JSON-LD schemas to separate files
  const schemasDir = path.join(handoffDir, 'SCHEMAS')
  if (!fs.existsSync(schemasDir)) {
    fs.mkdirSync(schemasDir, { recursive: true })
  }

  metadataData.pages.forEach(page => {
    page.jsonLd.forEach((schema, index) => {
      if (schema['@type']) {
        const schemaType = schema['@type'].replace(/[^a-zA-Z0-9]/g, '')
        const fileName = `${page.route.replace(/[^a-zA-Z0-9]/g, '_')}_${schemaType}_${index}.json`
        const filePath = path.join(schemasDir, fileName)

        fs.writeFileSync(filePath, JSON.stringify(schema, null, 2))
      }
    })
  })

  console.log(`✅ Generated METADATA.json and ${metadataData.pages.length} schema files`)
  console.log(`📊 Extracted metadata from ${metadataData.pages.length} pages`)
}

// Main execution
const baseUrl = process.argv[2] || 'http://localhost:3030'
console.log(`🌐 Extracting metadata from ${baseUrl}`)
extractMetadata(baseUrl).catch(console.error)






