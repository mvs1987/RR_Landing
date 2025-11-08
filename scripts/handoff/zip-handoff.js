#!/usr/bin/env ts-node
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const { promisify } = require('util');
const execAsync = promisify(exec);
async function createZipPackage() {
    const projectRoot = path.join(process.cwd());
    const handoffDir = path.join(projectRoot, 'handoff');
    const zipDir = path.join(handoffDir, 'ZIP');
    // Ensure ZIP directory exists
    if (!fs.existsSync(zipDir)) {
        fs.mkdirSync(zipDir, { recursive: true });
    }
    const zipPath = path.join(zipDir, 'rust-rocket-handoff.zip');
    console.log('📦 Creating handoff package...');
    try {
        // Check if handoff directory exists and has content
        if (!fs.existsSync(handoffDir)) {
            console.error('❌ Handoff directory not found');
            process.exit(1);
        }
        const handoffContents = fs.readdirSync(handoffDir);
        if (handoffContents.length === 0) {
            console.error('❌ Handoff directory is empty. Run extractions first.');
            process.exit(1);
        }
        // Create ZIP excluding the ZIP directory itself
        const command = `cd "${projectRoot}" && zip -r "${zipPath}" handoff/ -x "handoff/ZIP/*"`;
        console.log('  → Creating ZIP archive...');
        await execAsync(command);
        // Verify ZIP was created
        if (fs.existsSync(zipPath)) {
            const stats = fs.statSync(zipPath);
            const sizeMB = (stats.size / 1024 / 1024).toFixed(2);
            console.log(`✅ Handoff package created successfully`);
            console.log(`📊 Package size: ${sizeMB} MB`);
            console.log(`📁 Location: ${zipPath}`);
            // List contents of handoff directory
            console.log('\n📋 Package contents:');
            const files = fs.readdirSync(handoffDir)
                .filter(f => f !== 'ZIP') // Exclude ZIP directory
                .sort();
            files.forEach(file => {
                const filePath = path.join(handoffDir, file);
                const stats = fs.statSync(filePath);
                const size = stats.isDirectory() ? '[DIR]' : `${(stats.size / 1024).toFixed(1)} KB`;
                console.log(`  ${file} (${size})`);
            });
        }
        else {
            console.error('❌ Failed to create ZIP package');
            process.exit(1);
        }
    }
    catch (error) {
        console.error('❌ Error creating ZIP package:', error);
        process.exit(1);
    }
}
console.log('📦 Packaging handoff documentation...');
createZipPackage().catch(console.error);
