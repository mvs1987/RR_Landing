#!/usr/bin/env ts-node
const fs = require('fs');
const path = require('path');
const UI_PATTERNS = [
    {
        name: 'Sticky Glass Header',
        description: 'Header with glass morphism effect and sticky positioning',
        examples: ['glass', 'sticky', 'backdrop-blur'],
        files: ['components/header.tsx']
    },
    {
        name: 'Gradient Border Cards',
        description: 'Cards with animated gradient borders',
        examples: ['gradient-border-animated', 'glow-gold'],
        files: ['components/ui/card.tsx', 'components/**/*.tsx']
    },
    {
        name: '48px Tap Targets',
        description: 'All interactive elements meet minimum 48px touch target size',
        examples: ['min-h-12', 'min-w-12', 'p-3'],
        files: ['components/**/*.tsx']
    },
    {
        name: 'Dark Theme with Gold Accents',
        description: 'Consistent dark theme using CSS custom properties',
        examples: ['--gold', '--background', '--foreground'],
        files: ['app/globals.css']
    },
    {
        name: 'Mobile-First Responsive',
        description: 'Mobile-first design with responsive breakpoints',
        examples: ['sm:', 'md:', 'lg:', 'xl:'],
        files: ['components/**/*.tsx', 'app/**/*.tsx']
    }
];
const A11Y_FEATURES = [
    {
        component: 'Header',
        focusable: true,
        ariaLabels: ['navigation', 'main menu'],
        role: 'navigation',
        keyboardNavigation: true,
        screenReader: 'Main navigation with logo and menu items'
    },
    {
        component: 'Skip Link',
        focusable: true,
        ariaLabels: ['skip to main content'],
        keyboardNavigation: true,
        screenReader: 'Skip to main content link for keyboard users'
    },
    {
        component: 'Buttons',
        focusable: true,
        ariaLabels: ['button labels'],
        keyboardNavigation: true,
        screenReader: 'Interactive buttons with clear labels and focus states'
    },
    {
        component: 'Form Inputs',
        focusable: true,
        ariaLabels: ['input labels', 'error messages'],
        keyboardNavigation: true,
        screenReader: 'Form inputs with associated labels and error announcements'
    }
];
// Simple file finder function
function findFiles(pattern, baseDir) {
    const results = [];
    function searchDirectory(dir) {
        if (!fs.existsSync(dir))
            return;
        const items = fs.readdirSync(dir);
        for (const item of items) {
            const fullPath = path.join(dir, item);
            const stat = fs.statSync(fullPath);
            if (stat.isDirectory() && !item.startsWith('.') && item !== 'node_modules') {
                searchDirectory(fullPath);
            }
            else if (stat.isFile() && (item.endsWith('.tsx') || item.endsWith('.ts')) && !item.endsWith('.d.ts')) {
                if (pattern === 'components/**/*' && fullPath.includes('/components/')) {
                    results.push(fullPath);
                }
                else if (pattern === 'app/**/*' && fullPath.includes('/app/')) {
                    results.push(fullPath);
                }
            }
        }
    }
    searchDirectory(baseDir);
    return results;
}
async function extractUI() {
    const projectRoot = path.join(process.cwd());
    const handoffDir = path.join(projectRoot, 'handoff');
    const components = [];
    // Find all component files
    const componentFiles = [
        ...findFiles('components/**/*', projectRoot),
        ...findFiles('app/**/*', projectRoot)
    ];
    console.log(`🔍 Analyzing ${componentFiles.length} component files...`);
    // Analyze each component
    for (const filePath of componentFiles) {
        const content = fs.readFileSync(filePath, 'utf-8');
        const relativePath = path.relative(projectRoot, filePath);
        const fileName = path.basename(filePath, path.extname(filePath));
        // Check if client component
        const isClient = content.includes('use client') || content.includes('"use client"') || content.includes("'use client'");
        // Check if server component (default in app directory)
        const isServer = filePath.includes('/app/');
        // Extract exports
        const exports = extractExports(content);
        // Extract props (simplified TypeScript analysis)
        const props = extractProps(content);
        // Find component dependencies
        const dependencies = extractDependencies(content);
        // Find where this component is used
        const usedBy = await findUsage(filePath, fileName);
        components.push({
            name: fileName,
            filePath: relativePath,
            isClient,
            isServer,
            props,
            exports,
            usedBy,
            dependencies
        });
    }
    const uiData = {
        components,
        patterns: UI_PATTERNS,
        accessibility: A11Y_FEATURES,
        timestamp: new Date().toISOString()
    };
    // Write UI documentation
    const uiMd = generateUIMarkdown(uiData);
    fs.writeFileSync(path.join(handoffDir, 'UI_UX.md'), uiMd);
    console.log(`✅ Generated UI_UX.md with ${components.length} components`);
}
function extractExports(content) {
    const exports = [];
    // Match export statements
    const exportMatches = content.match(/export\s+(?:const|function|default|async function)\s+(\w+)/g) || [];
    exportMatches.forEach(match => {
        const exportName = match.match(/(?:const|function|default|async function)\s+(\w+)/)?.[1];
        if (exportName)
            exports.push(exportName);
    });
    // Match named exports
    const namedExportMatches = content.match(/export\s*{\s*([^}]+)\s*}/g) || [];
    namedExportMatches.forEach(match => {
        const names = match.match(/{\s*([^}]+)\s*}/)?.[1]?.split(',').map(n => n.trim()) || [];
        exports.push(...names);
    });
    return [...new Set(exports)];
}
function extractProps(content) {
    const props = [];
    // Look for interface definitions
    const interfaceMatches = content.match(/interface\s+(\w+).*?{([^}]*)}/gs) || [];
    interfaceMatches.forEach(match => {
        const interfaceName = match.match(/interface\s+(\w+)/)?.[1];
        if (interfaceName && (interfaceName.endsWith('Props') || interfaceName.includes('Props'))) {
            const propMatches = match.match(/(\w+)(?:\?)?\s*:\s*([^;]+)/g) || [];
            propMatches.forEach(propMatch => {
                const [, name, type] = propMatch.match(/(\w+)(?:\?)?\s*:\s*(.+)/) || [];
                if (name && type) {
                    props.push({
                        name,
                        type: type.trim(),
                        required: !propMatch.includes('?'),
                        defaultValue: extractDefaultValue(content, name)
                    });
                }
            });
        }
    });
    // Look for React.FC type annotations
    const fcMatches = content.match(/React\.FC<([^>]+)>/g) || [];
    fcMatches.forEach(match => {
        const typeContent = match.match(/React\.FC<([^>]+)>/)?.[1];
        if (typeContent) {
            const propMatches = typeContent.match(/(\w+)(?:\?)?\s*:\s*([^;]+)/g) || [];
            propMatches.forEach(propMatch => {
                const [, name, type] = propMatch.match(/(\w+)(?:\?)?\s*:\s*(.+)/) || [];
                if (name && type) {
                    props.push({
                        name,
                        type: type.trim(),
                        required: !propMatch.includes('?')
                    });
                }
            });
        }
    });
    return props;
}
function extractDefaultValue(content, propName) {
    const defaultMatch = content.match(new RegExp(`${propName}\\s*[:=]\\s*([^,\\n\\r]+)`));
    return defaultMatch?.[1]?.trim();
}
function extractDependencies(content) {
    const deps = [];
    // Extract import statements
    const importMatches = content.match(/import\s+.*?\s+from\s+['"]([^'"]+)['"]/g) || [];
    importMatches.forEach(match => {
        const importPath = match.match(/from\s+['"]([^'"]+)['"]/)?.[1];
        if (importPath && !importPath.startsWith('.')) {
            deps.push(importPath);
        }
    });
    // Extract from imports
    const fromMatches = content.match(/import\s*{\s*[^}]+\s*}\s*from\s+['"]([^'"]+)['"]/g) || [];
    fromMatches.forEach(match => {
        const importPath = match.match(/from\s+['"]([^'"]+)['"]/)?.[1];
        if (importPath && !importPath.startsWith('.')) {
            deps.push(importPath);
        }
    });
    return [...new Set(deps)];
}
async function findUsage(componentPath, componentName) {
    const usedBy = [];
    const projectRoot = path.join(process.cwd());
    const allFiles = [
        ...findFiles('app/**/*', projectRoot),
        ...findFiles('components/**/*', projectRoot)
    ];
    const componentFileName = path.basename(componentPath, path.extname(componentPath));
    for (const file of allFiles) {
        if (file === componentPath)
            continue;
        const content = fs.readFileSync(file, 'utf-8');
        // Check for import usage
        if (content.includes(`import ${componentName}`) ||
            content.includes(`import { ${componentName}`) ||
            content.includes(`from '${componentFileName}'`) ||
            content.includes(`from "./${componentFileName}"`)) {
            usedBy.push(path.relative(projectRoot, file));
        }
    }
    return usedBy;
}
function generateUIMarkdown(data) {
    let md = `# UI/UX Documentation

Generated: ${data.timestamp}

## Component Inventory

`;
    data.components.forEach(component => {
        md += `### ${component.name}

**File:** \`${component.filePath}\`
**Type:** ${component.isClient ? 'Client' : 'Server'} Component
**Exports:** ${component.exports.join(', ')}

#### Props

`;
        if (component.props.length > 0) {
            component.props.forEach(prop => {
                md += `- **${prop.name}** ${prop.required ? '(required)' : '(optional)'}: \`${prop.type}\``;
                if (prop.defaultValue)
                    md += ` (default: \`${prop.defaultValue}\`)`;
                md += '\n';
            });
        }
        else {
            md += 'No props defined\n';
        }
        if (component.usedBy.length > 0) {
            md += '\n#### Used By\n';
            component.usedBy.forEach(usage => {
                md += `- \`${usage}\`\n`;
            });
        }
        if (component.dependencies.length > 0) {
            md += '\n#### Dependencies\n';
            component.dependencies.forEach(dep => {
                md += `- \`${dep}\`\n`;
            });
        }
        md += '\n---\n\n';
    });
    // UI Patterns
    md += '## UI Patterns\n\n';
    data.patterns.forEach(pattern => {
        md += `### ${pattern.name}\n\n`;
        md += `${pattern.description}\n\n`;
        md += '**Examples:**\n';
        pattern.examples.forEach(example => {
            md += `- \`${example}\`\n`;
        });
        md += '\n**Files:**\n';
        pattern.files.forEach(file => {
            md += `- \`${file}\`\n`;
        });
        md += '\n';
    });
    // Accessibility
    md += '## Accessibility Features\n\n';
    data.accessibility.forEach(feature => {
        md += `### ${feature.component}\n\n`;
        md += `- **Focusable:** ${feature.focusable ? 'Yes' : 'No'}\n`;
        md += `- **Keyboard Navigation:** ${feature.keyboardNavigation ? 'Yes' : 'No'}\n`;
        if (feature.ariaLabels.length > 0) {
            md += `- **ARIA Labels:** ${feature.ariaLabels.join(', ')}\n`;
        }
        if (feature.role) {
            md += `- **Role:** \`${feature.role}\`\n`;
        }
        md += `- **Screen Reader Support:** ${feature.screenReader}\n\n`;
    });
    // Color Tokens
    md += '## Color Tokens\n\n';
    md += '| Token | Description | Value |\n';
    md += '|-------|-------------|-------|\n';
    md += '| `--gold` | Primary gold accent | #d4af37 |\n';
    md += '| `--gold-text` | Gold text variant | #E3B341 |\n';
    md += '| `--background` | Main background | #000000 |\n';
    md += '| `--foreground` | Main text color | #ffffff |\n';
    md += '| `--muted` | Muted elements | #888888 |\n';
    md += '| `--neon-green` | Accent green | #39ff14 |\n';
    md += '| `--neon-blue` | Accent blue | #00d4ff |\n';
    return md;
}
console.log('🔍 Analyzing UI components...');
extractUI().catch(console.error);
