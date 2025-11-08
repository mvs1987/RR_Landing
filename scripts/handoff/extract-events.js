#!/usr/bin/env ts-node
const fs = require('fs');
const path = require('path');
const FUNNEL_STEPS = [
    {
        name: 'Awareness',
        events: ['section_view'],
        description: 'User views key sections of the site',
        priority: 1
    },
    {
        name: 'Interest',
        events: ['cta_click'],
        description: 'User engages with call-to-action buttons',
        priority: 2
    },
    {
        name: 'Consideration',
        events: ['form_start', 'download'],
        description: 'User starts forms or downloads resources',
        priority: 3
    },
    {
        name: 'Conversion',
        events: ['form_complete'],
        description: 'User completes forms or key actions',
        priority: 4
    }
];
// Simple file finder function
function findCodeFiles(baseDir, patterns) {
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
            else if (stat.isFile() && (item.endsWith('.ts') || item.endsWith('.tsx'))) {
                const relativePath = path.relative(baseDir, fullPath);
                // Check if file matches any of the patterns
                if (patterns.some(pattern => {
                    if (pattern.endsWith('/**/*')) {
                        const basePattern = pattern.replace('/**/*', '');
                        return relativePath.startsWith(basePattern);
                    }
                    return relativePath.includes(pattern.replace('*', ''));
                })) {
                    results.push(fullPath);
                }
            }
        }
    }
    searchDirectory(baseDir);
    return results;
}
async function extractEvents() {
    const projectRoot = path.join(process.cwd());
    const handoffDir = path.join(projectRoot, 'handoff');
    const events = [];
    // Find all files that might contain analytics events
    const codeFiles = findCodeFiles(projectRoot, [
        'lib/**/*',
        'components/**/*',
        'app/**/*',
        'hooks/**/*'
    ]);
    console.log(`🔍 Searching for analytics events in ${codeFiles.length} files...`);
    for (const file of codeFiles) {
        const content = fs.readFileSync(file, 'utf-8');
        const relativeFile = path.relative(projectRoot, file);
        const lines = content.split('\n');
        // Look for track() calls
        const trackMatches = content.match(/track\([^)]+\)/g) || [];
        trackMatches.forEach(match => {
            const lineIndex = content.indexOf(match);
            const lineNumber = content.substring(0, lineIndex).split('\n').length;
            // Extract event name and parameters
            const trackCall = match.match(/track\(([^,]+),\s*({[^}]*})?\)/);
            if (trackCall) {
                const eventName = trackCall[1].replace(/['"]/g, '').trim();
                const params = trackCall[2] || '{}';
                // Extract parameter keys
                const paramMatches = params.match(/['"]?([^'":\s]+)['"]?:\s*[^,}]+/g) || [];
                const parameters = paramMatches.map(p => {
                    const keyMatch = p.match(/['"]?([^'":\s]+)['"]?/);
                    return keyMatch ? keyMatch[1] : '';
                }).filter(p => p.length > 0);
                // Determine category
                const category = determineEventCategory(eventName, parameters);
                // Find UI context
                const context = findEventContext(lines, lineNumber - 1);
                // Try to identify UI element
                const uiElement = identifyUIElement(content, lineIndex, eventName);
                events.push({
                    name: eventName,
                    parameters,
                    file: relativeFile,
                    line: lineNumber,
                    context: context.trim(),
                    category,
                    description: generateEventDescription(eventName, parameters),
                    uiElement
                });
            }
        });
        // Look for Events object usage
        const eventUsageMatches = content.match(/Events\.(\w+)/g) || [];
        eventUsageMatches.forEach(match => {
            const eventName = match.match(/Events\.(\w+)/)?.[1];
            if (eventName) {
                const lineIndex = content.indexOf(match);
                const lineNumber = content.substring(0, lineIndex).split('\n').length;
                // Check if this is already captured in track() calls
                const existingEvent = events.find(e => e.name === eventName && e.file === relativeFile);
                if (!existingEvent) {
                    const context = findEventContext(lines, lineNumber - 1);
                    const category = determineEventCategory(eventName, []);
                    events.push({
                        name: eventName,
                        parameters: [],
                        file: relativeFile,
                        line: lineNumber,
                        context: context.trim(),
                        category,
                        description: `Usage of ${eventName} event constant`
                    });
                }
            }
        });
    }
    // Calculate summary
    const summary = {
        totalEvents: events.length,
        uniqueEvents: new Set(events.map(e => e.name)).size,
        categories: events.reduce((acc, event) => {
            acc[event.category] = (acc[event.category] || 0) + 1;
            return acc;
        }, {}),
        files: events.reduce((acc, event) => {
            acc[event.file] = (acc[event.file] || 0) + 1;
            return acc;
        }, {})
    };
    const eventsData = {
        events,
        summary,
        funnel: FUNNEL_STEPS,
        timestamp: new Date().toISOString()
    };
    // Write events manifest
    fs.writeFileSync(path.join(handoffDir, 'EVENTS.json'), JSON.stringify(eventsData, null, 2));
    console.log(`✅ Generated EVENTS.json with ${events.length} event instances`);
    console.log(`📊 Found ${summary.uniqueEvents} unique events across ${Object.keys(summary.files).length} files`);
}
function determineEventCategory(eventName, parameters) {
    const conversionEvents = ['form_complete', 'cta_click', 'download', 'purchase'];
    const engagementEvents = ['section_view', 'scroll_depth', 'time_on_page'];
    const technicalEvents = ['error', 'performance', 'accessibility'];
    const name = eventName.toLowerCase();
    if (conversionEvents.some(e => name.includes(e)))
        return 'conversion';
    if (engagementEvents.some(e => name.includes(e)))
        return 'engagement';
    if (technicalEvents.some(e => name.includes(e)))
        return 'technical';
    return 'unknown';
}
function findEventContext(lines, lineNumber, contextLines = 2) {
    const start = Math.max(0, lineNumber - contextLines);
    const end = Math.min(lines.length - 1, lineNumber + contextLines);
    return lines.slice(start, end + 1).join('\n');
}
function identifyUIElement(content, eventIndex, eventName) {
    // Look backwards from the event call to find UI elements
    const beforeEvent = content.substring(0, eventIndex);
    // Check for common UI patterns
    if (beforeEvent.includes('onClick') || beforeEvent.includes('onClick={'))
        return 'Button/Clickable';
    if (beforeEvent.includes('onSubmit') || beforeEvent.includes('form'))
        return 'Form';
    if (beforeEvent.includes('onScroll') || beforeEvent.includes('scroll'))
        return 'Scroll Area';
    if (beforeEvent.includes('useEffect') || beforeEvent.includes('useState'))
        return 'Interactive Component';
    // Look for component names in the context
    const componentMatches = beforeEvent.match(/const\s+(\w+)\s*=\s*\(/) ||
        beforeEvent.match(/function\s+(\w+)/) ||
        beforeEvent.match(/(\w+)Component/) ||
        beforeEvent.match(/export\s+(?:const|function)\s+(\w+)/);
    if (componentMatches) {
        return componentMatches[1];
    }
    return undefined;
}
function generateEventDescription(eventName, parameters) {
    let description = `${eventName} event`;
    if (parameters.length > 0) {
        description += ` with parameters: ${parameters.join(', ')}`;
    }
    // Add specific descriptions based on event name
    const name = eventName.toLowerCase();
    if (name.includes('cta')) {
        description += ' - Call-to-action interaction';
    }
    else if (name.includes('form')) {
        description += ' - Form interaction';
    }
    else if (name.includes('section')) {
        description += ' - Section view tracking';
    }
    else if (name.includes('scroll')) {
        description += ' - Scroll depth tracking';
    }
    else if (name.includes('download')) {
        description += ' - File download tracking';
    }
    else if (name.includes('error')) {
        description += ' - Error tracking';
    }
    else if (name.includes('performance')) {
        description += ' - Performance metric tracking';
    }
    return description;
}
console.log('🔍 Extracting analytics events...');
extractEvents().catch(console.error);
