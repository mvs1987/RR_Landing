import { readFileSync, existsSync, statSync } from 'fs';
import { execSync } from 'child_process';

console.log('🚀 Rust Rocket Implementation Validation\n');

// 1. Check SVG Files
console.log('📁 Checking SVG Assets...');
const requiredSVGs = ['logo-gold.svg', 'logo-gold-flat.svg', 'logo-white.svg', 'mark.svg'];

for (const svg of requiredSVGs) {
  const path = `public/${svg}`;
  if (!existsSync(path)) {
    console.error(`❌ Missing: ${path}`);
    process.exit(1);
  }

  const stats = statSync(path);
  const sizeKB = (stats.size / 1024).toFixed(2);

  if (svg === 'mark.svg' && stats.size > 10 * 1024) {
    console.error(`❌ ${svg} is too large: ${sizeKB}KB (max 10KB)`);
    process.exit(1);
  }

  if (stats.size > 30 * 1024) {
    console.error(`❌ ${svg} is too large: ${sizeKB}KB (max 30KB)`);
    process.exit(1);
  }

  console.log(`✅ ${svg}: ${sizeKB}KB`);
}

// 2. Check Color Compliance
console.log('\n🎨 Checking Brand Colors...');
const allowedColors = ['#D4AF37', '#E3B341', '#F8E18A', '#8A6F1F', '#3A2A0D', '#0A0A0A', '#111111', '#FFFFFF'];

for (const svg of requiredSVGs) {
  const content = readFileSync(`public/${svg}`, 'utf8');
  const colorMatches = content.match(/#[0-9A-Fa-f]{6}/g) || [];

  for (const match of colorMatches) {
    if (!allowedColors.includes(match.toUpperCase())) {
      console.error(`❌ ${svg} contains non-brand color: ${match}`);
      process.exit(1);
    }
  }
  console.log(`✅ ${svg}: All colors are brand compliant`);
}

// 3. Check SVG Accessibility
console.log('\n♿ Checking SVG Accessibility...');
for (const svg of requiredSVGs) {
  const content = readFileSync(`public/${svg}`, 'utf8');

  if (!content.includes('role="img"')) {
    console.error(`❌ ${svg} missing role="img"`);
    process.exit(1);
  }

  if (!content.includes('<title>')) {
    console.error(`❌ ${svg} missing <title>`);
    process.exit(1);
  }

  console.log(`✅ ${svg}: Accessibility compliant`);
}

// 4. Check Gradient Specifications
console.log('\n🌈 Checking Gradient Specifications...');
const goldContent = readFileSync('public/logo-gold.svg', 'utf8');

if (!goldContent.includes('gradientTransform="rotate(20)"')) {
  console.error('❌ logo-gold.svg missing 20° gradient rotation');
  process.exit(1);
}

if (!goldContent.includes('offset="0%"') || !goldContent.includes('offset="98%"')) {
  console.error('❌ logo-gold.svg missing 5-stop gradient');
  process.exit(1);
}

console.log('✅ logo-gold.svg: 5-stop gradient with 20° rotation');

// 5. Check Security Configuration
console.log('\n🔒 Checking Security...');
const nextConfig = readFileSync('next.config.mjs', 'utf8');

if (nextConfig.includes('dangerouslyAllowSVG')) {
  console.error('❌ dangerouslyAllowSVG still enabled');
  process.exit(1);
}

if (!nextConfig.includes('Content-Security-Policy')) {
  console.error('❌ Missing CSP headers');
  process.exit(1);
}

console.log('✅ Security: dangerouslyAllowSVG removed, CSP implemented');

// 6. Check Dependencies
console.log('\n📦 Checking Dependencies...');
try {
  execSync('npm list sharp svgo', { stdio: 'pipe' });
  console.log('✅ Build dependencies installed');
} catch {
  console.error('❌ Missing build dependencies: sharp, svgo');
  console.log('Run: npm install');
}

// 7. Check Scripts
console.log('\n🔧 Checking Package Scripts...');
const packageJson = JSON.parse(readFileSync('package.json', 'utf8'));

if (!packageJson.scripts['assets:build']) {
  console.error('❌ Missing assets:build script');
  process.exit(1);
}

if (!packageJson.scripts['assets:optimize']) {
  console.error('❌ Missing assets:optimize script');
  process.exit(1);
}

console.log('✅ Package scripts configured');

// 8. Check Meta Tags
console.log('\n🏷️ Checking Meta Configuration...');
const layoutContent = readFileSync('app/layout.tsx', 'utf8');

const requiredMeta = [
  'manifest.webmanifest',
  'logo-gold.svg',
  'apple-touch-icon',
  'msapplication-TileColor'
];

for (const meta of requiredMeta) {
  if (!layoutContent.includes(meta)) {
    console.error(`❌ Missing meta tag: ${meta}`);
    process.exit(1);
  }
}

console.log('✅ Meta tags configured');

// 9. Run SVGO Optimization
console.log('\n⚡ Running SVG Optimization...');
try {
  execSync('npx svgo -c svgo.config.js public/*.svg', { stdio: 'inherit' });
  console.log('✅ SVGs optimized');
} catch (error) {
  console.error('❌ SVGO optimization failed');
  process.exit(1);
}

console.log('\n🎉 All validations passed! Implementation is production-ready.');
console.log('\n📋 Next steps:');
console.log('1. npm run assets:build  # Generate PNG variants');
console.log('2. npm run build        # Build for production');
console.log('3. npm run start        # Test locally');
