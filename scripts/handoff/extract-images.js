#!/usr/bin/env ts-node
const fs = require('fs');
const path = require('path');
// Simple file finder function
function findImageFiles(baseDir) {
    const results = [];
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg', '.ico'];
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
            else if (stat.isFile()) {
                const ext = path.extname(item).toLowerCase();
                if (imageExtensions.includes(ext)) {
                    results.push(fullPath);
                }
            }
        }
    }
    searchDirectory(baseDir);
    return results;
}
async function extractImages() {
    const projectRoot = path.join(process.cwd());
    const handoffDir = path.join(projectRoot, 'handoff');
    const publicDir = path.join(projectRoot, 'public');
    const images = [];
    // Find all image files in public directory
    const imageFiles = findImageFiles(publicDir);
    console.log(`🖼️  Analyzing ${imageFiles.length} image files...`);
    for (const filePath of imageFiles) {
        const relativePath = path.relative(publicDir, filePath);
        const fileName = path.basename(filePath);
        const format = path.extname(filePath).toLowerCase().slice(1);
        const fileSize = fs.statSync(filePath).size;
        // Determine image type
        const type = determineImageType(fileName, relativePath);
        // Get image dimensions (simplified - just use file info)
        let dimensions;
        // For now, we'll skip dimension extraction to avoid sharp dependency
        // In a real implementation, you'd use sharp or another image library
        if (format === 'svg') {
            dimensions = { width: 0, height: 0 }; // SVG dimensions are in the file content
        }
        // Find usage in code
        const usage = await findImageUsage(relativePath, fileName);
        // Extract alt text if available in code
        const alt = extractAltText(relativePath, usage);
        images.push({
            src: '/' + relativePath,
            fileName,
            type,
            format,
            size: dimensions,
            fileSize,
            usage,
            alt,
            description: generateImageDescription(fileName, type, dimensions)
        });
    }
    // Find inline SVGs in components
    await extractInlineSVGs(images);
    // Calculate summary
    const summary = {
        totalImages: images.length,
        totalSize: images.reduce((sum, img) => sum + img.fileSize, 0),
        formats: images.reduce((acc, img) => {
            acc[img.format] = (acc[img.format] || 0) + 1;
            return acc;
        }, {}),
        types: images.reduce((acc, img) => {
            acc[img.type] = (acc[img.type] || 0) + 1;
            return acc;
        }, {})
    };
    const imagesData = {
        images,
        summary,
        timestamp: new Date().toISOString()
    };
    // Write images manifest
    fs.writeFileSync(path.join(handoffDir, 'IMAGES.json'), JSON.stringify(imagesData, null, 2));
    console.log(`✅ Generated IMAGES.json with ${images.length} images`);
    console.log(`📊 Total size: ${(summary.totalSize / 1024 / 1024).toFixed(2)} MB`);
}
function determineImageType(fileName, relativePath) {
    const lowerName = fileName.toLowerCase();
    const lowerPath = relativePath.toLowerCase();
    if (lowerName.includes('logo') || lowerName.includes('mark'))
        return 'logo';
    if (lowerName.includes('icon') || lowerName.includes('favicon') || lowerName.includes('apple-touch'))
        return 'icon';
    if (lowerName.includes('og-') || lowerName.includes('opengraph'))
        return 'image';
    if (lowerPath.includes('telegram') || lowerPath.includes('interface'))
        return 'image';
    if (lowerName.endsWith('.svg'))
        return 'svg';
    return 'image';
}
async function findImageUsage(imagePath, fileName) {
    const usage = [];
    const projectRoot = path.join(process.cwd());
    const codeFiles = [
        ...findCodeFiles(projectRoot, 'app/**/*'),
        ...findCodeFiles(projectRoot, 'components/**/*')
    ];
    for (const file of codeFiles) {
        const content = fs.readFileSync(file, 'utf-8');
        const relativeFile = path.relative(projectRoot, file);
        // Check for direct path references
        if (content.includes(imagePath) || content.includes(fileName)) {
            usage.push(relativeFile);
        }
        // Check for dynamic imports or template literals
        if (content.includes('`' + fileName) || content.includes('"' + fileName)) {
            usage.push(relativeFile);
        }
    }
    return [...new Set(usage)];
}
// Simple code file finder
function findCodeFiles(baseDir, pattern) {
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
                if (pattern === 'app/**/*' && relativePath.startsWith('app/')) {
                    results.push(fullPath);
                }
                else if (pattern === 'components/**/*' && relativePath.startsWith('components/')) {
                    results.push(fullPath);
                }
            }
        }
    }
    searchDirectory(baseDir);
    return results;
}
function extractAltText(imagePath, usage) {
    const projectRoot = path.join(process.cwd());
    // Look for alt attributes in usage files
    for (const file of usage) {
        const filePath = path.join(projectRoot, file);
        if (fs.existsSync(filePath)) {
            const content = fs.readFileSync(filePath, 'utf-8');
            const altMatch = content.match(new RegExp(`alt=["']([^"']*${imagePath}[^"']*)["']`, 'i'));
            if (altMatch) {
                return altMatch[1];
            }
        }
    }
    return undefined;
}
function generateImageDescription(fileName, type, dimensions) {
    let description = `${type.charAt(0).toUpperCase() + type.slice(1)} asset: ${fileName}`;
    if (dimensions) {
        description += ` (${dimensions.width}×${dimensions.height}px)`;
    }
    // Add specific descriptions based on filename
    const lowerName = fileName.toLowerCase();
    if (lowerName.includes('og-')) {
        description += ' - Open Graph image for social media sharing';
    }
    else if (lowerName.includes('telegram')) {
        description += ' - Telegram trading bot interface screenshot';
    }
    else if (lowerName.includes('favicon')) {
        description += ' - Browser tab icon';
    }
    else if (lowerName.includes('logo')) {
        description += ' - Brand logo';
    }
    else if (lowerName.includes('mark')) {
        description += ' - Brand mark/symbol';
    }
    return description;
}
async function extractInlineSVGs(images) {
    const projectRoot = path.join(process.cwd());
    const componentFiles = [
        ...findCodeFiles(projectRoot, 'components/**/*'),
        ...findCodeFiles(projectRoot, 'app/**/*')
    ];
    for (const file of componentFiles) {
        const content = fs.readFileSync(file, 'utf-8');
        const relativeFile = path.relative(projectRoot, file);
        // Look for inline SVG content
        const svgMatches = content.match(/<svg[^>]*>[\s\S]*?<\/svg>/gi) || [];
        svgMatches.forEach((svg, index) => {
            // Extract basic info from SVG
            const widthMatch = svg.match(/width=["']([^"']+)["']/);
            const heightMatch = svg.match(/height=["']([^"']+)["']/);
            const viewBoxMatch = svg.match(/viewBox=["']([^"']+)["']/);
            const dimensions = widthMatch && heightMatch ? {
                width: parseInt(widthMatch[1]) || 0,
                height: parseInt(heightMatch[1]) || 0
            } : undefined;
            images.push({
                src: `inline-svg-${path.basename(file, path.extname(file))}-${index}`,
                fileName: `inline-svg-${index}.svg`,
                type: 'svg',
                format: 'svg',
                size: dimensions,
                fileSize: svg.length,
                usage: [relativeFile],
                description: `Inline SVG in ${path.basename(file)}`
            });
        });
    }
}
console.log('🖼️  Extracting image assets...');
extractImages().catch(console.error);
