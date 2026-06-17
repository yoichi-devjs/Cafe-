import https from 'https'
import fs from 'fs'
import { dirname, resolve } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const outDir = resolve(__dirname, '../src/assets/images')

const images = [
  {
    url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1600&q=80',
    file: 'hero.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1400&q=80',
    file: 'about.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1400&q=80',
    file: 'menu.jpg',
  },
]

function ensureDir(path) {
  if (!fs.existsSync(path)) fs.mkdirSync(path, { recursive: true })
}

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest)
    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        return reject(new Error('Failed to download ' + url + ' Status: ' + res.statusCode))
      }
      res.pipe(file)
      file.on('finish', () => file.close(resolve))
    }).on('error', (err) => {
      fs.unlink(dest, () => {})
      reject(err)
    })
  })
}

async function main() {
  ensureDir(outDir)
  for (const img of images) {
    const dest = resolve(outDir, img.file)
    if (fs.existsSync(dest)) {
      console.log('Skipping existing', img.file)
      continue
    }
    console.log('Downloading', img.url)
    try {
      await download(img.url, dest)
      console.log('Saved', img.file)
    } catch (e) {
      console.error('Failed to download', img.url, e.message)
    }
  }
}

main()
