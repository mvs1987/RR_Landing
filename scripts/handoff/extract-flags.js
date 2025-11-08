#!/usr/bin/env ts-node
const fs = require('fs');
const path = require('path');
// Simple file finder function
function findCodeFiles(baseDir) {
    const results = [];
    function searchDirectory(dir) {
        if (!fs.existsSync(dir))
            return;
        const items = fs.readdirSync(dir);
        for (const item of items) {
            const fullPath = path.join(dir, item);
            const stat = fs.statSync(fullPath);
            if (stat.isDirectory() && !item.startsWith('.') && item !== 'node_modules' && item !== 'dist' && item !== '.next') {
                searchDirectory(fullPath);
            }
            else if (stat.isFile() && (item.endsWith('.ts') || item.endsWith('.tsx') || item.endsWith('.js') || item.endsWith('.jsx'))) {
                results.push(fullPath);
            }
        }
    }
    searchDirectory(baseDir);
    return results;
}
async function extractFlags() {
    const projectRoot = path.join(process.cwd());
    const handoffDir = path.join(projectRoot, 'handoff');
    const flags = [];
    // Read config file first
    const configPath = path.join(projectRoot, 'lib/config.ts');
    if (fs.existsSync(configPath)) {
        const configContent = fs.readFileSync(configPath, 'utf-8');
        extractConfigFlags(configContent, flags);
    }
    // Find all environment variable usage
    const codeFiles = findCodeFiles(projectRoot);
    console.log(`🔍 Searching for environment variables in ${codeFiles.length} files...`);
    for (const file of codeFiles) {
        const content = fs.readFileSync(file, 'utf-8');
        const relativeFile = path.relative(projectRoot, file);
        extractEnvironmentUsage(content, relativeFile, flags);
    }
    // Calculate summary
    const summary = {
        totalFlags: flags.length,
        envVars: flags.filter(f => f.source === 'env' || f.source === 'both').length,
        configVars: flags.filter(f => f.source === 'config' || f.source === 'both').length,
        featureFlags: flags.filter(f => f.name.includes('SHOW_') || f.name.includes('ENABLE') || f.name.includes('FLAG')).length
    };
    const flagsData = {
        flags,
        summary,
        timestamp: new Date().toISOString()
    };
    // Write flags manifest
    fs.writeFileSync(path.join(handoffDir, 'FLAGS.json'), JSON.stringify(flagsData, null, 2));
    console.log(`✅ Generated FLAGS.json with ${flags.length} flags`);
    console.log(`📊 Found ${summary.envVars} environment variables, ${summary.configVars} config variables`);
}
function extractConfigFlags(configContent, flags) {
    // Extract config object properties
    const configMatches = configContent.match(/const config\s*=\s*{([^}]*)}/s);
    if (configMatches) {
        const configBody = configMatches[1];
        // Extract nested properties like config.flags, config.metrics, etc.
        const flagMatches = configBody.match(/flags:\s*{([^}]*)}/s);
        if (flagMatches) {
            const flagsBody = flagMatches[1];
            const propMatches = flagsBody.match(/(\w+):\s*([^,}\n]+)[,}\n]/g) || [];
            propMatches.forEach(match => {
                const [, name, defaultValue] = match.match(/(\w+):\s*([^,}\n]+)/) || [];
                if (name && defaultValue) {
                    const cleanValue = defaultValue.trim();
                    const type = determineType(cleanValue);
                    const description = generateFlagDescription(name);
                    flags.push({
                        name: `config.flags.${name}`,
                        defaultValue: cleanValue,
                        type,
                        description,
                        usage: ['lib/config.ts'],
                        source: 'config',
                        environment: []
                    });
                }
            });
        }
        // Extract other config sections
        const sections = ['metrics', 'public'];
        sections.forEach(section => {
            const sectionMatches = configBody.match(new RegExp(`${section}:\\s*{([^}]*)}`, 's'));
            if (sectionMatches) {
                const sectionBody = sectionMatches[1];
                const propMatches = sectionBody.match(/(\w+):\s*([^,}\n]+)[,}\n]/g) || [];
                propMatches.forEach(match => {
                    const [, name, defaultValue] = match.match(/(\w+):\s*([^,}\n]+)/) || [];
                    if (name && defaultValue) {
                        const cleanValue = defaultValue.trim().replace(/process\.env\./g, '');
                        const type = determineType(cleanValue);
                        const description = generateFlagDescription(`${section}.${name}`);
                        flags.push({
                            name: `config.${section}.${name}`,
                            defaultValue: cleanValue,
                            type,
                            description,
                            usage: ['lib/config.ts'],
                            source: 'config',
                            environment: []
                        });
                    }
                });
            }
        });
    }
}
function extractEnvironmentUsage(content, filePath, flags) {
    // Look for process.env usage
    const envMatches = content.match(/process\.env\.(\w+)/g) || [];
    envMatches.forEach(match => {
        const varName = match.match(/process\.env\.(\w+)/)?.[1];
        if (varName) {
            // Check if this environment variable is already documented
            const existingFlag = flags.find(f => f.name === `NEXT_PUBLIC_${varName}` || f.name === varName);
            if (existingFlag) {
                if (!existingFlag.usage.includes(filePath)) {
                    existingFlag.usage.push(filePath);
                }
                existingFlag.environment.push(varName);
            }
            else {
                // Create new flag entry
                const defaultValue = extractDefaultValue(content, varName);
                const type = determineType(defaultValue);
                const description = generateFlagDescription(varName);
                flags.push({
                    name: varName.startsWith('NEXT_PUBLIC_') ? varName : `NEXT_PUBLIC_${varName}`,
                    defaultValue,
                    type,
                    description,
                    usage: [filePath],
                    source: 'env',
                    environment: [varName]
                });
            }
        }
    });
    // Look for NEXT_PUBLIC_ constants
    const nextPublicMatches = content.match(/NEXT_PUBLIC_(\w+)/g) || [];
    nextPublicMatches.forEach(match => {
        const varName = match.match(/NEXT_PUBLIC_(\w+)/)?.[1];
        if (varName) {
            const existingFlag = flags.find(f => f.name === `NEXT_PUBLIC_${varName}`);
            if (existingFlag) {
                if (!existingFlag.usage.includes(filePath)) {
                    existingFlag.usage.push(filePath);
                }
            }
        }
    });
}
function extractDefaultValue(content, varName) {
    // Look for default values in the same file
    const defaultMatch = content.match(new RegExp(`${varName}\\s*\\?\\?\\s*['"]?([^'"]*)['"]?`));
    if (defaultMatch) {
        return defaultMatch[1];
    }
    // Look for environment variable with fallback
    const fallbackMatch = content.match(new RegExp(`process\.env\.${varName}\\s*\\?\\?\\s*['"]?([^'"]*)['"]?`));
    if (fallbackMatch) {
        return fallbackMatch[1];
    }
    return 'undefined';
}
function determineType(value) {
    if (value === 'true' || value === 'false')
        return 'boolean';
    if (/^\d+$/.test(value))
        return 'number';
    return 'string';
}
function generateFlagDescription(name) {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('show'))
        return 'Feature visibility toggle';
    if (lowerName.includes('enable'))
        return 'Feature enable/disable flag';
    if (lowerName.includes('metrics'))
        return 'Metrics collection configuration';
    if (lowerName.includes('relay'))
        return 'Network relay configuration';
    if (lowerName.includes('onramp'))
        return 'Payment integration toggle';
    if (lowerName.includes('telegram'))
        return 'Telegram integration configuration';
    if (lowerName.includes('ga') || lowerName.includes('analytics'))
        return 'Analytics tracking configuration';
    if (lowerName.includes('app') || lowerName.includes('env'))
        return 'Application environment setting';
    if (lowerName.includes('api') || lowerName.includes('key'))
        return 'API authentication configuration';
    return 'Configuration variable';
}
console.log('🔍 Extracting feature flags and environment variables...');
extractFlags().catch(console.error);
