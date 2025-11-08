const sharp = require('sharp')
const fs = require('fs')
const path = require('path')

async function convertToWebp() {
  const publicDir = path.join(__dirname, '..', 'public')
  const images = ['og-image.jpg', 'telegram-trading-bot-interface-dark-theme.jpg']

  for (const image of images) {
    const inputPath = path.join(publicDir, image)
    const outputPath = path.join(publicDir, image.replace('.jpg', '.webp'))

    if (fs.existsSync(inputPath)) {
      try {
        await sharp(inputPath)
          .webp({ quality: 85 })
          .toFile(outputPath)
        console.log(`✅ Converted ${image} to WebP`)
      } catch (error) {
        console.error(`❌ Error converting ${image}:`, error.message)
      }
    } else {
      console.log(`⚠️  ${image} not found`)
    }
  }
}

convertToWebp()
