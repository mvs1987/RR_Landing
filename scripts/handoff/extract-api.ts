#!/usr/bin/env ts-node

const fs = require('fs')
const path = require('path')

// @ts-ignore - Type definitions for CommonJS
interface APIEndpoint {
  path: string
  method: string
  file: string
  runtime?: string
  dynamic?: string
  queryParams?: string[]
  bodySchema?: any
  responseSchema?: any
  responseExample?: any
  headers: Record<string, string>
  rateLimit?: string
  auth?: string
  errors: ErrorInfo[]
  caching?: string
  description?: string
}

// @ts-ignore - Type definitions for CommonJS
interface ErrorInfo {
  status: number
  description: string
  example?: string
}

// @ts-ignore - Type definitions for CommonJS
interface APIData {
  endpoints: APIEndpoint[]
  summary: {
    totalEndpoints: number
    methods: Record<string, number>
    authRequired: number
    cached: number
    rateLimited: number
  }
  timestamp: string
}

const COMMON_ERRORS: ErrorInfo[] = [
  { status: 400, description: 'Bad Request - Invalid parameters' },
  { status: 401, description: 'Unauthorized - Authentication required' },
  { status: 403, description: 'Forbidden - Access denied' },
  { status: 404, description: 'Not Found - Resource not found' },
  { status: 429, description: 'Too Many Requests - Rate limit exceeded' },
  { status: 500, description: 'Internal Server Error - Server error' }
]

// Simple file finder function
function findAPIFiles(baseDir: string): string[] {
  const results: string[] = []

  function searchDirectory(dir: string) {
    if (!fs.existsSync(dir)) return

    const items = fs.readdirSync(dir)

    for (const item of items) {
      const fullPath = path.join(dir, item)
      const stat = fs.statSync(fullPath)

      if (stat.isDirectory() && !item.startsWith('.') && item !== 'node_modules') {
        searchDirectory(fullPath)
      } else if (stat.isFile() && (item.endsWith('.ts') || item.endsWith('.tsx'))) {
        const relativePath = path.relative(baseDir, fullPath)
        if (relativePath.includes('/api/')) {
          results.push(fullPath)
        }
      }
    }
  }

  searchDirectory(baseDir)
  return results
}

async function extractAPI() {
  const projectRoot = path.join(process.cwd())
  const handoffDir = path.join(projectRoot, 'handoff')
  const appDir = path.join(projectRoot, 'app')
  const endpoints: APIEndpoint[] = []

  // Find all API route files
  const apiFiles = findAPIFiles(projectRoot)

  console.log(`🔌 Analyzing ${apiFiles.length} API files...`)

  for (const file of apiFiles) {
    const content = fs.readFileSync(file, 'utf-8')
    const relativeFile = path.relative(path.join(projectRoot, 'app'), file)
    const fileName = path.basename(file, path.extname(file))

    // Determine API path
    const apiPath = extractAPIPath(relativeFile)
    const method = extractHTTPMethod(content, fileName)

    if (!method) continue // Skip if no HTTP method found

    // Extract runtime configuration
    const runtime = extractRuntimeConfig(content)

    // Extract dynamic segments
    const dynamic = extractDynamicSegments(apiPath)

    // Extract query parameters
    const queryParams = extractQueryParams(content)

    // Extract response schema and examples
    const responseInfo = extractResponseInfo(content)

    // Extract headers
    const headers = extractHeaders(content)

    // Extract caching configuration
    const caching = extractCaching(content)

    // Extract rate limiting
    const rateLimit = extractRateLimit(content)

    // Extract authentication
    const auth = extractAuth(content)

    // Generate description
    const description = generateEndpointDescription(apiPath, method, content)

    endpoints.push({
      path: apiPath,
      method,
      file: relativeFile,
      runtime,
      dynamic,
      queryParams,
      bodySchema: responseInfo.schema,
      responseExample: responseInfo.example,
      headers,
      rateLimit,
      auth,
      errors: COMMON_ERRORS,
      caching,
      description
    })
  }

  // Calculate summary
  const summary = {
    totalEndpoints: endpoints.length,
    methods: endpoints.reduce((acc, endpoint) => {
      acc[endpoint.method] = (acc[endpoint.method] || 0) + 1
      return acc
    }, {} as Record<string, number>),
    authRequired: endpoints.filter(e => e.auth).length,
    cached: endpoints.filter(e => e.caching).length,
    rateLimited: endpoints.filter(e => e.rateLimit).length
  }

  const apiData: APIData = {
    endpoints,
    summary,
    timestamp: new Date().toISOString()
  }

  // Generate API documentation
  const apiMd = generateAPIMarkdown(apiData)
  fs.writeFileSync(path.join(handoffDir, 'API_SPEC.md'), apiMd)

  // Write API JSON
  fs.writeFileSync(
    path.join(handoffDir, 'API_SPEC.json'),
    JSON.stringify(apiData, null, 2)
  )

  console.log(`✅ Generated API_SPEC.md with ${endpoints.length} endpoints`)
}

function extractAPIPath(relativeFile: string): string {
  // Convert file path to API path
  const pathParts = relativeFile.split(path.sep)

  // Find the api directory index
  const apiIndex = pathParts.indexOf('api')
  if (apiIndex === -1) return '/api'

  let apiPath = '/api'

  for (let i = apiIndex + 1; i < pathParts.length; i++) {
    const part = pathParts[i]
    const fileName = path.basename(part, path.extname(part))

    if (fileName === 'route') continue // Skip 'route' files

    // Handle dynamic segments
    if (part.startsWith('[') && part.endsWith(']')) {
      apiPath += '/[...dynamic]'
    } else {
      apiPath += '/' + fileName
    }
  }

  return apiPath
}

function extractHTTPMethod(content: string, fileName: string): string {
  if (content.includes('export async function GET')) return 'GET'
  if (content.includes('export async function POST')) return 'POST'
  if (content.includes('export async function PUT')) return 'PUT'
  if (content.includes('export async function DELETE')) return 'DELETE'
  if (content.includes('export async function PATCH')) return 'PATCH'

  // Check for NextResponse methods
  if (content.includes('NextResponse.') || content.includes('Response.')) {
    if (fileName.includes('post') || content.toLowerCase().includes('post')) return 'POST'
    if (fileName.includes('get') || content.toLowerCase().includes('get')) return 'GET'
    if (fileName.includes('put') || content.toLowerCase().includes('put')) return 'PUT'
    if (fileName.includes('delete') || content.toLowerCase().includes('delete')) return 'DELETE'
    if (fileName.includes('patch') || content.toLowerCase().includes('patch')) return 'PATCH'
  }

  return 'GET' // Default assumption
}

function extractRuntimeConfig(content: string): string | undefined {
  const runtimeMatch = content.match(/export const runtime\s*=\s*['"]([^'"]+)['"]/)
  return runtimeMatch?.[1]
}

function extractDynamicSegments(apiPath: string): string | undefined {
  if (apiPath.includes('[...dynamic]')) return 'catch-all'
  if (apiPath.includes('[') && apiPath.includes(']')) return 'dynamic'
  return undefined
}

function extractQueryParams(content: string): string[] {
  const params: string[] = []

  // Look for URL or URLSearchParams usage
  const urlMatches = content.match(/URL\([^)]+\)|URLSearchParams|searchParams|params\.get\(['"]([^'"]+)['"]\)/g) || []
  urlMatches.forEach(match => {
    const paramMatch = match.match(/params\.get\(['"]([^'"]+)['"]\)/) ||
                      match.match(/searchParams\.get\(['"]([^'"]+)['"]\)/)
    if (paramMatch) {
      params.push(paramMatch[1])
    }
  })

  // Look for Zod schema validation
  const zodMatches = content.match(/z\.object\s*{([^}]*)}/g) || []
  zodMatches.forEach(match => {
    const propMatches = match.match(/['"]?([^'":\s]+)['"]?:\s*z\./g) || []
    propMatches.forEach(propMatch => {
      const propName = propMatch.match(/['"]?([^'":\s]+)['"]?/)?.[1]
      if (propName) params.push(propName)
    })
  })

  return [...new Set(params)]
}

function extractResponseInfo(content: string): { schema?: any; example?: any } {
  // Look for response examples in comments or return statements
  const responseExampleMatches = content.match(/return NextResponse\.json\(([^)]+)\)/g) || []
  let example: any = undefined

  if (responseExampleMatches.length > 0) {
    try {
      // Extract the first response example
      const exampleMatch = responseExampleMatches[0].match(/return NextResponse\.json\(([^)]+)\)/)?.[1]
      if (exampleMatch) {
        // Try to parse as JSON (might be a variable or object)
        if (exampleMatch.startsWith('{')) {
          example = JSON.parse(exampleMatch)
        }
      }
    } catch (e) {
      // Not valid JSON, might be a variable reference
    }
  }

  return { example }
}

function extractHeaders(content: string): Record<string, string> {
  const headers: Record<string, string> = {}

  // Look for Cache-Control headers
  const cacheMatch = content.match(/Cache-Control['"]?\s*:\s*['"]([^'"]+)['"]/)
  if (cacheMatch) {
    headers['Cache-Control'] = cacheMatch[1]
  }

  // Look for other common headers
  const headerMatches = content.match(/['"](\w+(-\w+)*)['"]\s*:\s*['"]([^'"]+)['"]/g) || []
  headerMatches.forEach(match => {
    const [, name, value] = match.match(/['"](\w+(-\w+)*)['"]\s*:\s*['"]([^'"]+)['"]/) || []
    if (name && value && !name.includes('Cache-Control')) {
      headers[name] = value
    }
  })

  return headers
}

function extractCaching(content: string): string | undefined {
  if (content.includes('Cache-Control') || content.includes('s-maxage') || content.includes('stale-while-revalidate')) {
    return 'HTTP caching enabled'
  }
  return undefined
}

function extractRateLimit(content: string): string | undefined {
  if (content.includes('rate') || content.includes('limit') || content.includes('429')) {
    return 'Rate limiting implemented'
  }
  return undefined
}

function extractAuth(content: string): string | undefined {
  if (content.includes('auth') || content.includes('token') || content.includes('apiKey') || content.includes('API_KEY')) {
    return 'API key authentication'
  }
  return undefined
}

function generateEndpointDescription(apiPath: string, method: string, content: string): string {
  let description = `${method} ${apiPath}`

  if (content.includes('metrics') || apiPath.includes('metrics')) {
    description += ' - Performance metrics endpoint'
  } else if (content.includes('export') || apiPath.includes('export')) {
    description += ' - Data export functionality'
  } else if (content.includes('summary') || apiPath.includes('summary')) {
    description += ' - Summary data endpoint'
  } else {
    description += ' - API endpoint'
  }

  return description
}

function generateAPIMarkdown(apiData: APIData): string {
  let md = `# API Specification

Generated: ${apiData.timestamp}

## Summary

- **Total Endpoints:** ${apiData.summary.totalEndpoints}
- **Methods:** ${Object.entries(apiData.summary.methods).map(([method, count]) => `${method} (${count})`).join(', ')}
- **Auth Required:** ${apiData.summary.authRequired}
- **Cached:** ${apiData.summary.cached}
- **Rate Limited:** ${apiData.summary.rateLimited}

## Endpoints

`

  apiData.endpoints.forEach(endpoint => {
    md += `### ${endpoint.method} ${endpoint.path}

**File:** \`${endpoint.file}\`

${endpoint.description || 'API endpoint'}

`

    if (endpoint.runtime) {
      md += `**Runtime:** ${endpoint.runtime}\n`
    }

    if (endpoint.dynamic) {
      md += `**Dynamic Segments:** ${endpoint.dynamic}\n`
    }

    if (endpoint.auth) {
      md += `**Authentication:** ${endpoint.auth}\n`
    }

    if (endpoint.rateLimit) {
      md += `**Rate Limiting:** ${endpoint.rateLimit}\n`
    }

    if (endpoint.caching) {
      md += `**Caching:** ${endpoint.caching}\n`
    }

    if (endpoint.queryParams && endpoint.queryParams.length > 0) {
      md += `**Query Parameters:** ${endpoint.queryParams.join(', ')}\n`
    }

    if (Object.keys(endpoint.headers).length > 0) {
      md += `**Headers:**\n`
      Object.entries(endpoint.headers).forEach(([name, value]) => {
        md += `- ${name}: ${value}\n`
      })
    }

    if (endpoint.responseExample) {
      md += `**Response Example:**\n\`\`\`json\n${JSON.stringify(endpoint.responseExample, null, 2)}\n\`\`\`\n`
    }

    md += `**Error Responses:**\n`
    endpoint.errors.forEach(error => {
      md += `- ${error.status}: ${error.description}\n`
    })

    md += '\n---\n\n'
  })

  return md
}

console.log('🔌 Extracting API endpoints...')
extractAPI().catch(console.error)
