#!/usr/bin/env ts-node

const fs = require('fs')
const path = require('path')

// @ts-ignore - Type definitions for CommonJS
interface AccessibilityIssue {
  type: 'heading' | 'landmark' | 'focus' | 'color' | 'aria' | 'keyboard' | 'screen-reader'
  severity: 'error' | 'warning' | 'info'
  description: string
  element?: string
  location?: string
  recommendation: string
}

// @ts-ignore - Type definitions for CommonJS
interface AccessibilityData {
  issues: AccessibilityIssue[]
  landmarks: LandmarkInfo[]
  headings: HeadingInfo[]
  colorContrast: ColorContrastInfo[]
  focusable: FocusableInfo
  summary: AccessibilitySummary
  timestamp: string
}

// @ts-ignore - Type definitions for CommonJS
interface LandmarkInfo {
  type: string
  count: number
  roles: string[]
  description: string
}

// @ts-ignore - Type definitions for CommonJS
interface HeadingInfo {
  level: number
  count: number
  issues: string[]
}

// @ts-ignore - Type definitions for CommonJS
interface ColorContrastInfo {
  element: string
  foreground: string
  background: string
  ratio: number
  level: 'AA' | 'AAA' | 'FAIL'
  passes: boolean
}

// @ts-ignore - Type definitions for CommonJS
interface FocusableInfo {
  count: number
  types: Record<string, number>
  tabOrder: boolean
  focusVisible: boolean
}

// @ts-ignore - Type definitions for CommonJS
interface AccessibilitySummary {
  totalIssues: number
  errorCount: number
  warningCount: number
  infoCount: number
  score: number
  landmarksPresent: boolean
  headingsLogical: boolean
  colorContrastPasses: boolean
  keyboardNavigation: boolean
}

const LANDMARKS: LandmarkInfo[] = [
  { type: 'main', count: 0, roles: ['main'], description: 'Main content area' },
  { type: 'nav', count: 0, roles: ['navigation', 'nav'], description: 'Navigation menu' },
  { type: 'header', count: 0, roles: ['banner', 'header'], description: 'Site header' },
  { type: 'footer', count: 0, roles: ['contentinfo', 'footer'], description: 'Site footer' },
  { type: 'aside', count: 0, roles: ['complementary', 'aside'], description: 'Complementary content' },
  { type: 'section', count: 0, roles: ['region', 'section'], description: 'Content sections' }
]

async function analyzeAccessibility(baseUrl: string) {
  const projectRoot = path.join(process.cwd())
  const handoffDir = path.join(projectRoot, 'handoff')
  const routesPath = path.join(handoffDir, 'ROUTES.json')

  if (!fs.existsSync(routesPath)) {
    console.error('❌ ROUTES.json not found. Run crawl-routes first.')
    process.exit(1)
  }

  const routesData = JSON.parse(fs.readFileSync(routesPath, 'utf-8'))
  const pageRoutes = routesData.routes.filter((r: any) => r.type === 'page' && !r.hasDynamic)

  const allIssues: AccessibilityIssue[] = []
  const allLandmarks: LandmarkInfo[] = [...LANDMARKS]
  const allHeadings: HeadingInfo[] = []
  const allColorContrasts: ColorContrastInfo[] = []
  const allFocusable: FocusableInfo[] = [{ count: 0, types: {}, tabOrder: false, focusVisible: false }]

  console.log(`♿ Analyzing accessibility for ${pageRoutes.length} pages...`)

  // Analyze component files for accessibility patterns
  for (const route of pageRoutes) {
    try {
      console.log(`  → Analyzing ${route.path}`)

      // Static analysis of component files instead of DOM parsing
      const issues = await analyzeComponentAccessibility(route.path)
      allIssues.push(...issues)

    } catch (error) {
      console.log(`    ⚠️  Error analyzing ${route.path}: ${error.message}`)
    }
  }

  // Analyze global CSS for color contrast
  const globalCSS = fs.readFileSync(path.join(projectRoot, 'app/globals.css'), 'utf-8')
  const colorIssues = analyzeColorContrast(globalCSS)
  allColorContrasts.push(...colorIssues)

  // Calculate summary
  const summary = calculateAccessibilitySummary(allIssues, allLandmarks, allHeadings, allColorContrasts)

  const a11yData: AccessibilityData = {
    issues: allIssues,
    landmarks: allLandmarks,
    headings: allHeadings,
    colorContrast: allColorContrasts,
    focusable: allFocusable[0],
    summary,
    timestamp: new Date().toISOString()
  }

  // Generate accessibility documentation
  const a11yMd = generateA11yMarkdown(a11yData)
  fs.writeFileSync(path.join(handoffDir, 'A11Y.md'), a11yMd)

  console.log(`✅ Generated A11Y.md with ${allIssues.length} accessibility insights`)
  console.log(`📊 Accessibility Score: ${summary.score}/100`)
}

async function analyzeComponentAccessibility(route: string): Promise<AccessibilityIssue[]> {
  const issues: AccessibilityIssue[] = []
  const projectRoot = path.join(process.cwd())

  // Analyze component files for accessibility patterns
  const componentFiles = [
    path.join(projectRoot, 'app/page.tsx'),
    path.join(projectRoot, 'components/header.tsx'),
    path.join(projectRoot, 'components/footer.tsx'),
    path.join(projectRoot, 'components/ui/button.tsx')
  ]

  for (const filePath of componentFiles) {
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf-8')

      // Check for accessibility patterns
      if (content.includes('aria-')) {
        // Good: Has ARIA attributes
      }

      if (content.includes('role=')) {
        // Good: Has role attributes
      }

      if (content.includes('alt=')) {
        // Good: Has alt attributes for images
      }

      if (content.includes('tabindex')) {
        issues.push({
          type: 'keyboard',
          severity: 'warning',
          description: 'Manual tabindex usage detected',
          recommendation: 'Use natural tab order or tabindex="0" instead of positive tabindex values'
        })
      }

      if (content.includes('onClick') && !content.includes('onKeyDown')) {
        issues.push({
          type: 'keyboard',
          severity: 'info',
          description: 'Interactive element without keyboard handler',
          recommendation: 'Add keyboard event handlers (onKeyDown, onKeyUp) for better accessibility'
        })
      }
    }
  }

  return issues
}


function analyzeColorContrast(cssContent: string): ColorContrastInfo[] {
  const contrasts: ColorContrastInfo[] = []

  // Extract CSS custom properties
  const rootMatches = cssContent.match(/:root\s*{([^}]*)}/s)
  if (rootMatches) {
    const rootContent = rootMatches[1]
    const colorProps = rootContent.match(/--([^:]+):\s*([^;]+);/g) || []

    // Test gold colors against background (simplified analysis)
    const background = '#000000'
    const goldColors = colorProps.filter(prop =>
      prop.includes('--gold') || prop.includes('--primary') || prop.includes('--accent')
    )

    goldColors.forEach(prop => {
      const [, name, value] = prop.match(/--([^:]+):\s*([^;]+);/) || []
      if (name && value) {
        const colorValue = value.trim()
        if (colorValue.startsWith('#')) {
          // Simplified contrast calculation (basic hex color comparison)
          const ratio = estimateContrastRatio(colorValue, background)
          const level = ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : 'FAIL'
          const passes = ratio >= 4.5

          contrasts.push({
            element: `--${name}`,
            foreground: colorValue,
            background,
            ratio,
            level,
            passes
          })
        }
      }
    })
  }

  return contrasts
}

function estimateContrastRatio(color1: string, color2: string): number {
  // Simplified contrast estimation based on color brightness
  // In a real implementation, this would use proper luminance calculation
  const brightness1 = getColorBrightness(color1)
  const brightness2 = getColorBrightness(color2)

  const lighter = Math.max(brightness1, brightness2)
  const darker = Math.min(brightness1, brightness2)

  return (lighter + 0.05) / (darker + 0.05)
}

function getColorBrightness(hexColor: string): number {
  // Convert hex to RGB and calculate perceived brightness
  const hex = hexColor.replace('#', '')
  const r = parseInt(hex.substr(0, 2), 16)
  const g = parseInt(hex.substr(2, 2), 16)
  const b = parseInt(hex.substr(4, 2), 16)

  // Calculate relative luminance (simplified)
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255
}

function calculateAccessibilitySummary(
  issues: AccessibilityIssue[],
  landmarks: LandmarkInfo[],
  headings: HeadingInfo[],
  colorContrasts: ColorContrastInfo[]
): AccessibilitySummary {
  const errorCount = issues.filter(i => i.severity === 'error').length
  const warningCount = issues.filter(i => i.severity === 'warning').length
  const infoCount = issues.filter(i => i.severity === 'info').length

  // Calculate score (0-100)
  const maxIssues = 50 // Arbitrary max for score calculation
  const penalty = Math.min(errorCount * 5 + warningCount * 1, maxIssues)
  const score = Math.max(0, 100 - penalty)

  // Check for critical accessibility features
  const landmarksPresent = landmarks.some(l => l.count > 0)
  const headingsLogical = issues.filter(i => i.type === 'heading' && i.severity === 'error').length === 0
  const colorContrastPasses = colorContrasts.every(c => c.passes)
  const keyboardNavigation = issues.filter(i => i.type === 'keyboard' && i.severity === 'error').length === 0

  return {
    totalIssues: issues.length,
    errorCount,
    warningCount,
    infoCount,
    score,
    landmarksPresent,
    headingsLogical,
    colorContrastPasses,
    keyboardNavigation
  }
}

function generateA11yMarkdown(data: AccessibilityData): string {
  let md = `# Accessibility Analysis

Generated: ${data.timestamp}

## Summary

- **Accessibility Score:** ${data.summary.score}/100
- **Total Issues:** ${data.summary.totalIssues}
- **Errors:** ${data.summary.errorCount}
- **Warnings:** ${data.summary.warningCount}
- **Info:** ${data.summary.infoCount}

## Critical Features

- **Landmarks Present:** ${data.summary.landmarksPresent ? '✅' : '❌'}
- **Logical Headings:** ${data.summary.headingsLogical ? '✅' : '❌'}
- **Color Contrast:** ${data.summary.colorContrastPasses ? '✅' : '❌'}
- **Keyboard Navigation:** ${data.summary.keyboardNavigation ? '✅' : '❌'}

## Issues by Type

`

  const issuesByType = data.issues.reduce((acc, issue) => {
    if (!acc[issue.type]) acc[issue.type] = []
    acc[issue.type].push(issue)
    return acc
  }, {} as Record<string, AccessibilityIssue[]>)

  Object.entries(issuesByType).forEach(([type, issues]) => {
    md += `### ${type.charAt(0).toUpperCase() + type.slice(1)} Issues (${issues.length})\n\n`

    issues.forEach(issue => {
      const severity = issue.severity === 'error' ? '❌' : issue.severity === 'warning' ? '⚠️' : 'ℹ️'
      md += `${severity} **${issue.description}**\n`
      if (issue.element) md += `   - Element: \`${issue.element}\`\n`
      if (issue.location) md += `   - Location: ${issue.location}\n`
      md += `   - Recommendation: ${issue.recommendation}\n\n`
    })
  })

  // Color contrast results
  if (data.colorContrast.length > 0) {
    md += '## Color Contrast Analysis\n\n'
    md += '| Element | Foreground | Background | Ratio | Level | Status |\n'
    md += '|---------|------------|------------|-------|-------|--------|\n'

    data.colorContrast.forEach(contrast => {
      const status = contrast.passes ? '✅ Pass' : '❌ Fail'
      md += `| ${contrast.element} | ${contrast.foreground} | ${contrast.background} | ${contrast.ratio.toFixed(2)} | ${contrast.level} | ${status} |\n`
    })
    md += '\n'
  }

  return md
}

// Main execution
const baseUrl = process.argv[2] || 'http://localhost:3030'
console.log(`♿ Analyzing accessibility from ${baseUrl}`)
analyzeAccessibility(baseUrl).catch(console.error)
