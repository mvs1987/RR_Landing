#!/usr/bin/env ts-node
const fs = require('fs');
const path = require('path');
// Simple glob function using fs and path
async function glob(pattern, options = {}) {
    const { cwd = process.cwd(), absolute = false } = options;
    // Simple implementation for common patterns
    if (pattern === '**/page.tsx') {
        return findFiles('page.tsx', cwd, absolute);
    }
    else if (pattern === '**/page.ts') {
        return findFiles('page.ts', cwd, absolute);
    }
    else if (pattern === '**/route.ts') {
        return findFiles('route.ts', cwd, absolute);
    }
    else if (pattern === '**/layout.tsx') {
        return findFiles('layout.tsx', cwd, absolute);
    }
    else if (pattern === '**/layout.ts') {
        return findFiles('layout.ts', cwd, absolute);
    }
    else if (pattern === '**/loading.tsx') {
        return findFiles('loading.tsx', cwd, absolute);
    }
    else if (pattern === '**/loading.ts') {
        return findFiles('loading.ts', cwd, absolute);
    }
    else if (pattern === '**/error.tsx') {
        return findFiles('error.tsx', cwd, absolute);
    }
    else if (pattern === '**/error.ts') {
        return findFiles('error.ts', cwd, absolute);
    }
    else if (pattern === '**/not-found.tsx') {
        return findFiles('not-found.tsx', cwd, absolute);
    }
    else if (pattern === '**/not-found.ts') {
        return findFiles('not-found.ts', cwd, absolute);
    }
    return [];
}
function findFiles(fileName, cwd, absolute) {
    const results = [];
    const appDir = path.join(cwd, 'app');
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
            else if (stat.isFile() && item === fileName) {
                const relativePath = absolute ? fullPath : path.relative(cwd, fullPath);
                results.push(relativePath);
            }
        }
    }
    searchDirectory(appDir);
    return results;
}
async function crawlRoutes() {
    const projectRoot = path.join(process.cwd());
    const appDir = path.join(projectRoot, 'app');
    const routes = [];
    // Find all route files
    const routeFiles = [];
    const patterns = [
        '**/page.tsx', '**/page.ts', '**/route.ts',
        '**/layout.tsx', '**/layout.ts',
        '**/loading.tsx', '**/loading.ts',
        '**/error.tsx', '**/error.ts',
        '**/not-found.tsx', '**/not-found.ts'
    ];
    for (const pattern of patterns) {
        const files = await glob(pattern, { cwd: projectRoot, absolute: true });
        routeFiles.push(...files);
    }
    // Process each route file
    for (const filePath of routeFiles) {
        const relativePath = path.relative(appDir, filePath);
        const segments = relativePath.split(path.sep);
        const fileName = segments.pop() || '';
        // Determine route type
        let type = 'page';
        if (fileName.startsWith('route.'))
            type = 'api';
        else if (fileName.startsWith('layout.'))
            type = 'layout';
        else if (fileName.startsWith('loading.'))
            type = 'loading';
        else if (fileName.startsWith('error.'))
            type = 'error';
        else if (fileName.startsWith('not-found.'))
            type = 'not-found';
        // Build route path
        let routePath = '';
        const hasDynamic = segments.some(s => s.startsWith('[') && s.endsWith(']'));
        for (let i = 0; i < segments.length; i++) {
            const segment = segments[i];
            if (segment === 'api') {
                routePath += '/api';
            }
            else if (segment.startsWith('[') && segment.endsWith(']')) {
                routePath += '/[...dynamic]';
            }
            else if (segment.startsWith('(') && segment.endsWith(')')) {
                // Route group, skip
                continue;
            }
            else {
                routePath += '/' + segment;
            }
        }
        // Handle special cases
        if (routePath === '')
            routePath = '/';
        if (type === 'api' && routePath === '/api')
            continue; // Skip base api directory
        routes.push({
            path: routePath,
            type,
            filePath: relativePath,
            hasDynamic,
            segments
        });
    }
    // Extract anchors from components (basic grep for id attributes and href anchors)
    const anchors = [];
    const componentFiles = [];
    // Find component files
    const componentPatterns = ['components/**/*.tsx', 'components/**/*.ts', 'app/**/*.tsx', 'app/**/*.ts'];
    for (const pattern of componentPatterns) {
        const files = await glob(pattern, { cwd: projectRoot, absolute: true });
        componentFiles.push(...files);
    }
    for (const file of componentFiles) {
        const content = fs.readFileSync(file, 'utf-8');
        const idMatches = content.match(/id=["']([^"']+)["']/g) || [];
        const hrefMatches = content.match(/href=["']#([^"']+)["']/g) || [];
        idMatches.forEach(match => {
            const id = match.match(/id=["']([^"']+)["']/)?.[1];
            if (id && !anchors.includes(id))
                anchors.push(id);
        });
        hrefMatches.forEach(match => {
            const href = match.match(/href=["']#([^"']+)["']/)?.[1];
            if (href && !anchors.includes(href))
                anchors.push(href);
        });
    }
    // Generate sitemap
    const sitemap = routes
        .filter(r => r.type === 'page' && !r.hasDynamic && !r.path.includes('api'))
        .map(r => `https://rustrocket.io${r.path}`)
        .sort();
    // Build layout tree
    const layoutTree = {};
    routes
        .filter(r => r.type === 'layout')
        .forEach(route => {
        const routePath = route.path === '/' ? 'root' : route.path.slice(1);
        layoutTree[routePath] = {
            file: route.filePath,
            children: routes
                .filter(r => r.path.startsWith(route.path) && r.path !== route.path)
                .map(r => r.path)
        };
    });
    const routesData = {
        routes,
        layoutTree,
        anchors: anchors.sort(),
        sitemap,
        timestamp: new Date().toISOString()
    };
    // Write outputs
    const handoffDir = path.join(projectRoot, 'handoff');
    fs.writeFileSync(path.join(handoffDir, 'ROUTES.json'), JSON.stringify(routesData, null, 2));
    fs.writeFileSync(path.join(handoffDir, 'SITEMAP.txt'), sitemap.join('\n'));
    console.log(`✅ Generated ROUTES.json and SITEMAP.txt`);
    console.log(`📊 Found ${routes.length} routes, ${anchors.length} anchors, ${sitemap.length} sitemap entries`);
}
crawlRoutes().catch(console.error);
