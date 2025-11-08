#!/usr/bin/env ts-node
const fs = require('fs');
const path = require('path');
async function analyzeSEO(baseUrl) {
    const projectRoot = path.join(process.cwd());
    const handoffDir = path.join(projectRoot, 'handoff');
    const routesPath = path.join(handoffDir, 'ROUTES.json');
    const contentPath = path.join(handoffDir, 'CONTENT.md');
    if (!fs.existsSync(routesPath)) {
        console.error('❌ ROUTES.json not found. Run crawl-routes first.');
        process.exit(1);
    }
    const routesData = JSON.parse(fs.readFileSync(routesPath, 'utf-8'));
    const pageRoutes = routesData.routes.filter((r) => r.type === 'page' && !r.hasDynamic);
    const internalLinks = [];
    const pageStructures = [];
    console.log(`🔍 Analyzing SEO for ${pageRoutes.length} pages...`);
    for (const route of pageRoutes) {
        try {
            console.log(`  → Analyzing ${route.path}`);
            // Static analysis of component files instead of DOM parsing
            const pageData = await analyzeComponentSEO(route.path);
            pageStructures.push(pageData);
            // Extract internal links from component files
            const links = extractInternalLinksFromComponents(route.path);
            internalLinks.push(...links);
        }
        catch (error) {
            console.log(`    ⚠️  Error analyzing ${route.path}: ${error.message}`);
        }
    }
    // Analyze keyword patterns
    const keywordAnalysis = analyzeKeywords(pageStructures);
    // Calculate summary statistics
    const summary = calculateSEOSummary(pageStructures, internalLinks);
    const seoData = {
        internalLinks,
        keywordAnalysis,
        pageStructure: pageStructures,
        summary,
        timestamp: new Date().toISOString()
    };
    // Generate SEO documentation
    const seoMd = generateSEOMarkdown(seoData);
    fs.writeFileSync(path.join(handoffDir, 'SEO.md'), seoMd);
    console.log(`✅ Generated SEO.md with comprehensive SEO analysis`);
    console.log(`📊 Found ${internalLinks.length} internal links across ${pageStructures.length} pages`);
}
async function analyzeComponentSEO(route) {
    const projectRoot = path.join(process.cwd());
    // Analyze component files for SEO elements
    let title = '';
    let description = '';
    const headings = [];
    let wordCount = 0;
    let internalLinks = 0;
    let externalLinks = 0;
    if (route === '/') {
        // Analyze main page components
        const componentFiles = [
            path.join(projectRoot, 'app/page.tsx'),
            path.join(projectRoot, 'components/hero-section.tsx'),
            path.join(projectRoot, 'components/network-section.tsx'),
            path.join(projectRoot, 'components/trading-flow-section.tsx'),
            path.join(projectRoot, 'components/sniping-engine-section.tsx'),
            path.join(projectRoot, 'components/execution-profiles.tsx'),
            path.join(projectRoot, 'components/security-section.tsx'),
            path.join(projectRoot, 'components/faq-section.tsx'),
            path.join(projectRoot, 'components/referral-section.tsx')
        ];
        for (const filePath of componentFiles) {
            if (fs.existsSync(filePath)) {
                const content = fs.readFileSync(filePath, 'utf-8');
                // Extract headings
                const headingMatches = content.match(/<h[1-6][^>]*>([^<]*)<\/h[1-6]>/gi) || [];
                headingMatches.forEach(match => {
                    const headingText = match.replace(/<[^>]*>/g, '').trim();
                    if (headingText && !headings.includes(headingText)) {
                        headings.push(headingText);
                    }
                });
                // Count words
                const textContent = content.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
                wordCount += textContent.split(' ').filter(word => word.length > 0).length;
                // Count links
                const linkMatches = content.match(/href=["']([^"']+)["']/g) || [];
                linkMatches.forEach(match => {
                    const href = match.match(/href=["']([^"']+)["']/)?.[1] || '';
                    if (href.startsWith('/')) {
                        internalLinks++;
                    }
                    else if (href.startsWith('http')) {
                        externalLinks++;
                    }
                });
                // Extract title from metadata
                if (content.includes('title:')) {
                    const titleMatch = content.match(/title:\s*["']([^"']+)["']/);
                    if (titleMatch)
                        title = titleMatch[1];
                }
                // Extract description from metadata
                if (content.includes('description:')) {
                    const descMatch = content.match(/description:\s*["']([^"']+)["']/);
                    if (descMatch)
                        description = descMatch[1];
                }
            }
        }
    }
    else if (route === '/methodology') {
        // Analyze methodology page
        const filePath = path.join(projectRoot, 'app/methodology/page.tsx');
        if (fs.existsSync(filePath)) {
            const content = fs.readFileSync(filePath, 'utf-8');
            // Extract title and description
            if (content.includes('title:')) {
                const titleMatch = content.match(/title:\s*["']([^"']+)["']/);
                if (titleMatch)
                    title = titleMatch[1];
            }
            if (content.includes('description:')) {
                const descMatch = content.match(/description:\s*["']([^"']+)["']/);
                if (descMatch)
                    description = descMatch[1];
            }
            // Extract headings
            const headingMatches = content.match(/<h[1-6][^>]*>([^<]*)<\/h[1-6]>/gi) || [];
            headingMatches.forEach(match => {
                const headingText = match.replace(/<[^>]*>/g, '').trim();
                if (headingText && !headings.includes(headingText)) {
                    headings.push(headingText);
                }
            });
            // Count words
            const textContent = content.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
            wordCount = textContent.split(' ').filter(word => word.length > 0).length;
            // Count links
            const linkMatches = content.match(/href=["']([^"']+)["']/g) || [];
            linkMatches.forEach(match => {
                const href = match.match(/href=["']([^"']+)["']/)?.[1] || '';
                if (href.startsWith('/')) {
                    internalLinks++;
                }
                else if (href.startsWith('http')) {
                    externalLinks++;
                }
            });
        }
    }
    return {
        route,
        title,
        description,
        headings,
        wordCount,
        internalLinks,
        externalLinks
    };
}
function extractInternalLinksFromComponents(route) {
    const links = [];
    const projectRoot = path.join(process.cwd());
    // Analyze navigation components for internal links
    const navFiles = [
        path.join(projectRoot, 'components/header.tsx'),
        path.join(projectRoot, 'components/footer.tsx')
    ];
    navFiles.forEach(filePath => {
        if (fs.existsSync(filePath)) {
            const content = fs.readFileSync(filePath, 'utf-8');
            // Extract link information
            const linkMatches = content.match(/href=["']([^"']+)["'][^>]*>([^<]*)<\/a>/gi) || [];
            linkMatches.forEach(match => {
                const hrefMatch = match.match(/href=["']([^"']+)["']/);
                const textMatch = match.match(/>([^<]*)<\/a>/);
                if (hrefMatch && textMatch) {
                    const href = hrefMatch[1];
                    const text = textMatch[1].trim();
                    if (href.startsWith('/') || href.startsWith('#')) {
                        links.push({
                            source: route,
                            target: href.startsWith('#') ? href : href,
                            text,
                            type: href.startsWith('#') ? 'content' : 'navigation',
                            context: 'navigation'
                        });
                    }
                }
            });
        }
    });
    return links;
}
function analyzeKeywords(pages) {
    const allText = pages.map(p => `${p.title} ${p.description} ${p.headings.join(' ')}`).join(' ');
    const words = allText.toLowerCase()
        .replace(/[^\w\s]/g, ' ')
        .split(/\s+/)
        .filter(word => word.length > 2);
    // Count word frequency
    const wordCounts = {};
    words.forEach(word => {
        wordCounts[word] = (wordCounts[word] || 0) + 1;
    });
    // Calculate keyword density
    const totalWords = words.length;
    const keywordDensity = {};
    Object.entries(wordCounts).forEach(([word, count]) => {
        keywordDensity[word] = (count / totalWords) * 100;
    });
    // Categorize keywords
    const sortedKeywords = Object.entries(keywordDensity)
        .sort(([, a], [, b]) => b - a)
        .map(([word]) => word);
    const primaryKeywords = sortedKeywords.slice(0, 10); // Top 10 most frequent
    const secondaryKeywords = sortedKeywords.slice(10, 25); // Next 15
    const longTailKeywords = sortedKeywords.filter(word => word.length > 6 && wordCounts[word] > 1).slice(0, 20);
    return {
        primaryKeywords,
        secondaryKeywords,
        longTailKeywords,
        keywordDensity
    };
}
function calculateSEOSummary(pages, links) {
    const totalPages = pages.length;
    const totalLinks = links.length;
    const avgLinksPerPage = totalPages > 0 ? totalLinks / totalPages : 0;
    // Find orphaned pages (pages with no incoming links)
    const incomingLinks = new Set(links.map(l => l.target));
    const outgoingLinks = new Set(links.map(l => l.source));
    const orphanedPages = pages.filter(p => !incomingLinks.has(p.route) && p.route !== '/').length;
    // Count keyword-rich pages (pages with good keyword density in title/description)
    const keywordRichPages = pages.filter(p => {
        const titleWords = p.title.toLowerCase().split(/\s+/);
        const descWords = p.description.toLowerCase().split(/\s+/);
        return titleWords.length > 3 && descWords.length > 10;
    }).length;
    // Calculate link depth (simplified)
    const linkDepth = Math.max(...pages.map(p => p.internalLinks), 0);
    return {
        totalPages,
        totalLinks,
        avgLinksPerPage: Math.round(avgLinksPerPage * 10) / 10,
        orphanedPages,
        keywordRichPages,
        linkDepth
    };
}
function generateSEOMarkdown(data) {
    let md = `# SEO Analysis

Generated: ${data.timestamp}

## Summary

- **Total Pages:** ${data.summary.totalPages}
- **Total Internal Links:** ${data.summary.totalLinks}
- **Average Links per Page:** ${data.summary.avgLinksPerPage}
- **Orphaned Pages:** ${data.summary.orphanedPages}
- **Keyword-Rich Pages:** ${data.summary.keywordRichPages}
- **Max Link Depth:** ${data.summary.linkDepth}

## Internal Link Analysis

### Link Network

`;
    // Create link graph
    const linkGraph = new Map();
    data.internalLinks.forEach(link => {
        if (!linkGraph.has(link.source))
            linkGraph.set(link.source, []);
        linkGraph.get(link.source).push(link.target);
    });
    linkGraph.forEach((targets, source) => {
        md += `**${source}** → ${targets.join(', ')}\n`;
    });
    // Keyword analysis
    md += '\n## Keyword Analysis\n\n';
    md += '### Primary Keywords (Top 10)\n';
    data.keywordAnalysis.primaryKeywords.forEach(keyword => {
        const density = data.keywordAnalysis.keywordDensity[keyword];
        md += `- **${keyword}** (${density.toFixed(2)}% density)\n`;
    });
    md += '\n### Secondary Keywords\n';
    data.keywordAnalysis.secondaryKeywords.forEach(keyword => {
        const density = data.keywordAnalysis.keywordDensity[keyword];
        md += `- ${keyword} (${density.toFixed(2)}%)\n`;
    });
    md += '\n### Long-tail Keywords\n';
    data.keywordAnalysis.longTailKeywords.forEach(keyword => {
        const density = data.keywordAnalysis.keywordDensity[keyword];
        md += `- ${keyword} (${density.toFixed(2)}%)\n`;
    });
    // Page structure analysis
    md += '\n## Page Structure Analysis\n\n';
    md += '| Route | Title | Word Count | Internal Links | External Links | SEO Score |\n';
    md += '|-------|-------|------------|----------------|----------------|-----------|\n';
    data.pageStructure.forEach(page => {
        const seoScore = calculatePageSEOScore(page);
        md += `| ${page.route} | ${page.title.substring(0, 30)}... | ${page.wordCount} | ${page.internalLinks} | ${page.externalLinks} | ${seoScore}/100 |\n`;
    });
    // Link types breakdown
    const linkTypes = data.internalLinks.reduce((acc, link) => {
        acc[link.type] = (acc[link.type] || 0) + 1;
        return acc;
    }, {});
    md += '\n## Link Types\n\n';
    Object.entries(linkTypes).forEach(([type, count]) => {
        md += `- **${type}**: ${count} links\n`;
    });
    return md;
}
function calculatePageSEOScore(page) {
    let score = 0;
    // Title optimization (20 points)
    if (page.title.length >= 30 && page.title.length <= 60)
        score += 20;
    else if (page.title.length > 0)
        score += 10;
    // Description optimization (20 points)
    if (page.description.length >= 120 && page.description.length <= 160)
        score += 20;
    else if (page.description.length > 50)
        score += 10;
    // Content length (20 points)
    if (page.wordCount >= 300)
        score += 20;
    else if (page.wordCount >= 150)
        score += 10;
    // Internal linking (20 points)
    if (page.internalLinks >= 5)
        score += 20;
    else if (page.internalLinks >= 2)
        score += 10;
    // Heading structure (20 points)
    if (page.headings.length >= 3)
        score += 20;
    else if (page.headings.length >= 1)
        score += 10;
    return score;
}
// Main execution
const baseUrl = process.argv[2] || 'https://rustrocket.io';
console.log(`🔍 Analyzing SEO for ${baseUrl}`);
analyzeSEO(baseUrl).catch(console.error);
