#!/usr/bin/env ts-node

const fs = require('fs')
const path = require('path')

// @ts-ignore - Type definitions for CommonJS
interface TokenInfo {
  name: string
  value: string
  type: 'color' | 'spacing' | 'typography' | 'border' | 'shadow' | 'animation' | 'other'
  usage: string[]
}

// @ts-ignore - Type definitions for CommonJS
interface StyleData {
  tokens: TokenInfo[]
  utilities: UtilityInfo[]
  animations: AnimationInfo[]
  breakpoints: BreakpointInfo[]
  theme: ThemeInfo
  timestamp: string
}

// @ts-ignore - Type definitions for CommonJS
interface UtilityInfo {
  name: string
  description: string
  css: string
  usage: string[]
}

// @ts-ignore - Type definitions for CommonJS
interface AnimationInfo {
  name: string
  keyframes: string
  duration: string
  timing: string
  usage: string[]
}

// @ts-ignore - Type definitions for CommonJS
interface BreakpointInfo {
  name: string
  value: string
  description: string
}

// @ts-ignore - Type definitions for CommonJS
interface ThemeInfo {
  fonts: Record<string, string>
  fontSizes: Record<string, string>
  lineHeights: Record<string, string>
  colors: Record<string, string>
}

async function extractStyles() {
  const projectRoot = path.join(process.cwd())
  const handoffDir = path.join(projectRoot, 'handoff')
  const styles: StyleData = {
    tokens: [],
    utilities: [],
    animations: [],
    breakpoints: [
      { name: 'sm', value: '640px', description: 'Small screens and up' },
      { name: 'md', value: '768px', description: 'Medium screens and up' },
      { name: 'lg', value: '1024px', description: 'Large screens and up' },
      { name: 'xl', value: '1280px', description: 'Extra large screens and up' },
      { name: '2xl', value: '1536px', description: '2X large screens and up' }
    ],
    theme: {
      fonts: {
        'font-sans': 'Inter, system-ui, sans-serif',
        'font-heading': 'Space Grotesk, system-ui, sans-serif'
      },
      fontSizes: {
        'xs': '0.75rem',
        'sm': '0.875rem',
        'base': '1rem',
        'lg': '1.125rem',
        'xl': '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.875rem',
        '4xl': '2.25rem'
      },
      lineHeights: {
        'none': '1',
        'tight': '1.25',
        'snug': '1.375',
        'normal': '1.5',
        'relaxed': '1.625',
        'loose': '2'
      },
      colors: {}
    },
    timestamp: new Date().toISOString()
  }

  // Extract CSS custom properties from globals.css
  const globalsPath = path.join(projectRoot, 'app/globals.css')
  if (fs.existsSync(globalsPath)) {
    const cssContent = fs.readFileSync(globalsPath, 'utf-8')
    extractCSSTokens(cssContent, styles)
  }

  // Extract Tailwind utilities and classes
  await extractTailwindUtilities(styles)

  // Extract animations
  extractAnimations(styles)

  // Generate CSS file with extracted styles
  const extractedCSS = generateExtractedCSS(styles)
  fs.writeFileSync(path.join(handoffDir, 'STYLES.css'), extractedCSS)

  // Write tokens JSON
  fs.writeFileSync(
    path.join(handoffDir, 'TOKENS.json'),
    JSON.stringify(styles, null, 2)
  )

  console.log(`✅ Generated TOKENS.json and STYLES.css`)
  console.log(`📊 Extracted ${styles.tokens.length} tokens, ${styles.utilities.length} utilities, ${styles.animations.length} animations`)
}

function extractCSSTokens(cssContent: string, styles: StyleData) {
  // Extract CSS custom properties from :root
  const rootMatches = cssContent.match(/:root\s*{([^}]*)}/s)
  if (rootMatches) {
    const rootContent = rootMatches[1]
    const propMatches = rootContent.match(/--([^:]+):\s*([^;]+);/g) || []

    propMatches.forEach(match => {
      const [, name, value] = match.match(/--([^:]+):\s*([^;]+);/) || []
      if (name && value) {
        const tokenType = determineTokenType(name, value)
        styles.tokens.push({
          name: `--${name}`,
          value: value.trim(),
          type: tokenType,
          usage: []
        })
      }
    })
  }

  // Extract utility classes
  const utilityMatches = cssContent.match(/\.([^{]+)\s*{([^}]*)}/g) || []
  utilityMatches.forEach(match => {
    const classMatch = match.match(/\.([^{]+)\s*{/)
    if (classMatch) {
      const className = classMatch[1]
      const cssContent = match.match(/{([^}]*)}/)?.[1] || ''

      if (isUtilityClass(className)) {
        styles.utilities.push({
          name: className,
          description: generateUtilityDescription(className, cssContent),
          css: match,
          usage: []
        })
      }
    }
  })
}

function determineTokenType(name: string, value: string): TokenInfo['type'] {
  const lowerName = name.toLowerCase()
  const lowerValue = value.toLowerCase()

  if (lowerName.includes('color') || lowerValue.includes('#') || lowerValue.includes('rgb') || lowerValue.includes('hsl')) {
    return 'color'
  } else if (lowerName.includes('space') || lowerName.includes('padding') || lowerName.includes('margin') || lowerValue.includes('px') || lowerValue.includes('rem') || lowerValue.includes('em')) {
    return 'spacing'
  } else if (lowerName.includes('font') || lowerName.includes('text')) {
    return 'typography'
  } else if (lowerName.includes('border') || lowerName.includes('radius')) {
    return 'border'
  } else if (lowerName.includes('shadow') || lowerName.includes('glow')) {
    return 'shadow'
  } else if (lowerName.includes('animation') || lowerValue.includes('keyframes')) {
    return 'animation'
  }

  return 'other'
}

function isUtilityClass(className: string): boolean {
  const utilityPrefixes = [
    'text-', 'bg-', 'border-', 'rounded-', 'shadow-', 'flex-', 'grid-',
    'p-', 'm-', 'px-', 'py-', 'mx-', 'my-', 'gap-', 'space-',
    'w-', 'h-', 'min-w-', 'min-h-', 'max-w-', 'max-h-',
    'animate-', 'transition-', 'transform-', 'scale-', 'rotate-',
    'opacity-', 'blur-', 'brightness-', 'contrast-', 'grayscale-',
    'hover:', 'focus:', 'active:', 'disabled:',
    'sm:', 'md:', 'lg:', 'xl:', '2xl:',
    'dark:', 'light:'
  ]

  return utilityPrefixes.some(prefix => className.startsWith(prefix))
}

function generateUtilityDescription(className: string, cssContent: string): string {
  if (className.startsWith('text-')) return 'Text styling utility'
  if (className.startsWith('bg-')) return 'Background styling utility'
  if (className.startsWith('border-')) return 'Border styling utility'
  if (className.startsWith('rounded-')) return 'Border radius utility'
  if (className.startsWith('shadow-')) return 'Box shadow utility'
  if (className.startsWith('flex-')) return 'Flexbox utility'
  if (className.startsWith('grid-')) return 'Grid utility'
  if (className.startsWith('p-') || className.startsWith('m-')) return 'Spacing utility'
  if (className.startsWith('w-') || className.startsWith('h-')) return 'Sizing utility'
  if (className.startsWith('animate-')) return 'Animation utility'
  if (className.startsWith('transition-')) return 'Transition utility'
  if (className.includes(':')) return 'Responsive or state utility'

  return 'Custom utility class'
}

async function extractTailwindUtilities(styles: StyleData) {
  const projectRoot = path.join(process.cwd())

  // Look for Tailwind config files
  const configFiles = ['tailwind.config.js', 'tailwind.config.mjs', 'tailwind.config.ts', 'next.config.js', 'next.config.mjs']

  for (const configFile of configFiles) {
    const configPath = path.join(projectRoot, configFile)
    if (fs.existsSync(configPath)) {
      const content = fs.readFileSync(configPath, 'utf-8')

      // Extract theme configuration
      if (content.includes('theme')) {
        extractTailwindTheme(content, styles)
      }
    }
  }
}

function extractTailwindTheme(content: string, styles: StyleData) {
  // Extract colors
  const colorMatches = content.match(/colors:\s*{([^}]*)}/s)
  if (colorMatches) {
    const colorsContent = colorMatches[1]
    const colorProps = colorsContent.match(/['"]?([^'":\s]+)['"]?:\s*['"]?([^'":,\s]+)['"]?/g) || []

    colorProps.forEach(match => {
      const [, name, value] = match.match(/['"]?([^'":\s]+)['"]?:\s*['"]?([^'":,\s]+)['"]?/) || []
      if (name && value) {
        styles.theme.colors[name] = value
      }
    })
  }

  // Extract font sizes
  const fontSizeMatches = content.match(/fontSize:\s*{([^}]*)}/s)
  if (fontSizeMatches) {
    const fontSizesContent = fontSizeMatches[1]
    const sizeProps = fontSizesContent.match(/['"]?([^'":\s]+)['"]?:\s*['"]?([^'":,\s]+)['"]?/g) || []

    sizeProps.forEach(match => {
      const [, name, value] = match.match(/['"]?([^'":\s]+)['"]?:\s*['"]?([^'":,\s]+)['"]?/) || []
      if (name && value) {
        styles.theme.fontSizes[name] = value
      }
    })
  }
}

function extractAnimations(styles: StyleData) {
  const globalsPath = path.join(__dirname, '../app/globals.css')
  if (!fs.existsSync(globalsPath)) return

  const cssContent = fs.readFileSync(globalsPath, 'utf-8')

  // Extract @keyframes
  const keyframeMatches = cssContent.match(/@keyframes\s+(\w+)\s*{([^}]*)}/gs) || []
  keyframeMatches.forEach(match => {
    const name = match.match(/@keyframes\s+(\w+)/)?.[1]
    const keyframes = match.match(/{([^}]*)}/)?.[1] || ''

    if (name) {
      styles.animations.push({
        name,
        keyframes: `@keyframes ${name} ${keyframes}`,
        duration: extractAnimationDuration(name, cssContent),
        timing: extractAnimationTiming(name, cssContent),
        usage: []
      })
    }
  })
}

function extractAnimationDuration(animationName: string, cssContent: string): string {
  const animationMatch = cssContent.match(new RegExp(`\\.animate-${animationName}[^{]*{[^}]*animation:[^}]*([^;}]*)`))
  if (animationMatch) {
    const duration = animationMatch[1].match(/(\d+\.?\d*s)/)?.[1]
    return duration || 'unknown'
  }
  return 'unknown'
}

function extractAnimationTiming(animationName: string, cssContent: string): string {
  const animationMatch = cssContent.match(new RegExp(`\\.animate-${animationName}[^{]*{[^}]*animation-timing-function:[^}]*([^;}]*)`))
  if (animationMatch) {
    const timing = animationMatch[1].match(/(ease|ease-in|ease-out|ease-in-out|linear|cubic-bezier[^)]*\))/)?.[1]
    return timing || 'ease'
  }
  return 'ease'
}

function generateExtractedCSS(styles: StyleData): string {
  let css = `/* Extracted Styles - Rust Rocket Handoff */
/* Generated: ${styles.timestamp} */

/* CSS Custom Properties */
:root {
`

  styles.tokens.forEach(token => {
    css += `  ${token.name}: ${token.value};\n`
  })

  css += `}\n\n`

  // Add utility classes
  styles.utilities.forEach(utility => {
    css += `/* ${utility.description} */\n`
    css += `${utility.css}\n\n`
  })

  // Add animations
  styles.animations.forEach(animation => {
    css += `${animation.keyframes}\n\n`
  })

  return css
}

console.log('🎨 Extracting styles and tokens...')
extractStyles().catch(console.error)
