
import { FFmpeg } from '@ffmpeg/ffmpeg'
import { fetchFile, toBlobURL } from '@ffmpeg/util'

const ffmpeg = new FFmpeg()
ffmpeg.on('log', ({ message }) => {
  console.log('[FFmpeg]', message)
})
let loadPromise: Promise<void> | null = null

let progressCallback: ((progress: number) => void) | null = null

ffmpeg.on('progress', ({ progress }) => {
  progressCallback?.(Math.min(100, Math.round(progress * 100)))
})

async function loadFFmpeg(): Promise<void> {
  if (ffmpeg.loaded) return

  if (!loadPromise) {
    loadPromise = (async () => {
      const baseURL = '/ffmpeg'

      await ffmpeg.load({
        coreURL: await toBlobURL(
          `${baseURL}/ffmpeg-core.js`,
          'text/javascript'
        ),
        wasmURL: await toBlobURL(
          `${baseURL}/ffmpeg-core.wasm`,
          'application/wasm'
        ),
      })
    })()
  }

  try {
    await loadPromise
  } catch (error) {
    loadPromise = null
    throw error
  }
}

export async function convertVideoToMp3(
  file: File,
  onProgress?: (progress: number) => void
): Promise<Blob> {
  const extension = file.name.split('.').pop()?.toLowerCase() || 'mp4'

  const inputName = `input.${extension}`
  const outputName = 'output.mp3'

  progressCallback = onProgress ?? null

  try {
    await loadFFmpeg()

    await ffmpeg.writeFile(inputName, await fetchFile(file))

    await ffmpeg.exec([
  '-y',
  '-i', inputName,
  '-map', '0:a:0',
  '-vn',
  '-af', 'volumedetect',
  '-c:a', 'libmp3lame',
  '-b:a', '192k',
  '-ar', '44100',
  '-ac', '2',
  outputName,
])
console.log('[TEST] Checking generated MP3 audio...')

await ffmpeg.exec([
  '-i', outputName,
  '-af', 'volumedetect',
  '-f', 'null',
  '-',
])
    const data = await ffmpeg.readFile(outputName)

    if (typeof data === 'string') {
      throw new Error('FFmpeg returned invalid audio data.')
    }

    const audioData = data.buffer.slice(
      data.byteOffset,
      data.byteOffset + data.byteLength
    ) as ArrayBuffer

    return new Blob([audioData], { type: 'audio/mpeg' })
  } finally {
    progressCallback = null

    await ffmpeg.deleteFile(inputName).catch(() => {})
    await ffmpeg.deleteFile(outputName).catch(() => {})
  }
}
