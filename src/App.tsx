
import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  AudioLines,
  Check,
  FileAudio,
  FileVideo,
  Headphones,
  Music2,
  Play,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
  Download,
  LoaderCircle,
  AlertCircle,
} from 'lucide-react'
import { convertVideoToMp3 } from './utils/ffmpeg'
import './App.css'

function App() {
  const inputRef = useRef<HTMLInputElement>(null)

  const [file, setFile] = useState<File | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isConverting, setIsConverting] = useState(false)
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState('')
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [activeModal, setActiveModal] = useState<
  'upload' | 'about' | null
>(null)

  // Release the previous audio URL when the result changes or the
  // component is removed.
  useEffect(() => {
    return () => {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl)
      }
    }
  }, [audioUrl])

  useEffect(() => {
  if (!activeModal) return

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      setActiveModal(null)
    }
  }

  const previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'

  window.addEventListener('keydown', handleKeyDown)

  return () => {
    document.body.style.overflow = previousOverflow
    window.removeEventListener('keydown', handleKeyDown)
  }
}, [activeModal])

const goToStudio = () => {
  setActiveModal(null)

  window.setTimeout(() => {
    document.getElementById('studio')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }, 100)
}

  const supportedExtensions = [
    'mp4', 'mov', 'webm', 'mkv', 'avi',
    'mpeg', 'mpg', '3gp', 'm4v', 'ogv',
  ]

  const chooseFile = (selected?: File) => {
    if (!selected || isConverting) return

    const extension = selected.name.split('.').pop()?.toLowerCase() ?? ''
    const isVideo =
      selected.type.startsWith('video/') ||
      supportedExtensions.includes(extension)

    if (!isVideo) {
      setError('Please choose a supported video file.')
      return
    }

    if (selected.size === 0) {
      setError('This file is empty. Please choose another video.')
      return
    }

    setFile(selected)
    setError('')
    setProgress(0)
    setStatus('')
    setAudioUrl(null)
  }

  const formatSize = (bytes: number) =>
    bytes < 1024 * 1024
      ? `${(bytes / 1024).toFixed(1)} KB`
      : `${(bytes / (1024 * 1024)).toFixed(2)} MB`

  const convertFile = async () => {
    if (!file || isConverting) return

    setIsConverting(true)
    setProgress(0)
    setError('')
    setAudioUrl(null)
    setStatus('Loading audio engine...')

    try {
      const audioBlob = await convertVideoToMp3(file, (value) => {
        setProgress(value)
        setStatus('Extracting your audio...')
      })

      if (audioBlob.size === 0) {
        throw new Error('The extracted audio file is empty.')
      }

      const url = URL.createObjectURL(audioBlob)

      setAudioUrl(url)
      setProgress(100)
      setStatus('Your MP3 is ready!')
    } catch (err) {
      console.error('Conversion failed:', err)

      const message =
        err instanceof Error ? err.message : 'An unexpected error occurred.'

      setError(
        `Conversion failed. ${message} Please try another video file.`
      )
      setStatus('')
    } finally {
      setIsConverting(false)
    }
  }

  const removeFile = () => {
    if (isConverting) return

    setFile(null)
    setAudioUrl(null)
    setError('')
    setProgress(0)
    setStatus('')

    if (inputRef.current) {
      inputRef.current.value = ''
    }
  }

  const downloadAudio = () => {
    if (!audioUrl || !file) return

    const originalName = file.name.replace(/\.[^/.]+$/, '')
    const downloadName = `${originalName}.mp3`

    const link = document.createElement('a')
    link.href = audioUrl
    link.download = downloadName
    document.body.appendChild(link)
    link.click()
    link.remove()
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#">
          <span className="brand-symbol"><Music2 size={19} /></span>
          melody<span>mint.</span>
        </a>

        <nav className="navigation">
  <button
    className="modal-nav-link"
    onClick={() => setActiveModal('upload')}
  >
    Studio
  </button>

  <button
    className="modal-nav-link"
    onClick={() => setActiveModal('about')}
  >
    About
  </button>
</nav>

        <div className="topbar-right">
          <span className="online-status"><i /> All systems ready</span>
          <button
  className="nav-cta"
  onClick={() => setActiveModal('upload')}
>
  Open studio <ArrowUpRight size={15} />
</button>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <div className="eyebrow">
              <Sparkles size={13} /> A SMALL STUDIO FOR YOUR SOUND
            </div>

            <h1>
              Keep the sound.
              <br />
              <span>Lose the video.</span>
            </h1>

            <p className="hero-description">
              Your favorite song, a special moment, that one beautiful
              sound. Turn any video into audio worth keeping.
            </p>

            <button
  className="hero-link"
  onClick={() => setActiveModal('upload')}
>
  Make your first melody <ArrowDown size={16} />
</button>

            <div className="hero-note">
              <ShieldCheck size={15} />
              Private by design. Your files stay on your device.
            </div>
          </div>

          <div className="visual-panel">
            <div className="visual-top">
              <span>NOW PLAYING</span>
              <span className="visual-live"><i /> SOUND STUDIO</span>
            </div>

            <div className="record-art">
              <div className="record-ring ring-one" />
              <div className="record-ring ring-two" />
              <div className="record-center"><Music2 size={31} /></div>
              <span className="record-spark spark-a">✳</span>
              <span className="record-spark spark-b">✦</span>
            </div>

            <div className="visual-track">
              <div>
                <strong>Your next favorite sound</strong>
                <span>A little magic in every file</span>
              </div>
              <div className="play-button">
                <Play size={17} fill="currentColor" />
              </div>
            </div>

            <div className="waveform" aria-hidden="true">
              {Array.from({ length: 47 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    height: `${12 + ((i * 17 + i * i * 3) % 42)}px`,
                  }}
                />
              ))}
            </div>

            <div className="wave-labels">
              <span>00:00</span>
              <span>YOUR SOUND, YOUR WAY</span>
            </div>
          </div>
        </section>

        <section className="studio-section" id="studio">
          <div className="section-heading">
            <div>
              <span className="eyebrow-text">THE CREATIVE CORNER · 01</span>
              <h2>Let's make some <span>noise.</span></h2>
            </div>
            <span className="section-index">YOUR AUDIO WORKSPACE ↘</span>
          </div>

          <div className="studio-grid">
            <div
              className={`upload-panel ${isDragging ? 'is-dragging' : ''}`}
              onDragOver={(e) => {
                e.preventDefault()
                if (!isConverting) setIsDragging(true)
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault()
                setIsDragging(false)
                chooseFile(e.dataTransfer.files[0])
              }}
            >
              <div className="upload-panel-top">
                <span className="panel-label">01 / SOURCE FILE</span>
                <span className="panel-format">VIDEO → AUDIO</span>
              </div>

              {!file ? (
                <div className="upload-content">
                  <div className="upload-icon"><Upload size={27} /></div>
                  <h3>Bring your video.</h3>
                  <p>
                    Drop it here, or browse your device to find a sound
                    worth saving.
                  </p>

                  <button
                    className="browse-button"
                    onClick={() => inputRef.current?.click()}
                    disabled={isConverting}
                  >
                    <Upload size={17} /> Choose video
                  </button>

                  <input
                    ref={inputRef}
                    type="file"
                    accept="video/*,.mkv,.avi,.mpeg,.mpg,.3gp,.m4v,.ogv"
                    hidden
                    onChange={(e) => chooseFile(e.target.files?.[0])}
                  />

                  <span className="supported-formats">
                    MP4 · MOV · WEBM · OTHER VIDEO FORMATS
                  </span>
                </div>
              ) : (
                <div className="selected-file">
                  <div className="selected-file-icon">
                    <FileVideo size={29} />
                  </div>

                  <div className="selected-file-info">
                    <strong>{file.name}</strong>
                    <span>{formatSize(file.size)} · Video selected</span>
                    <small>
                      <Check size={13} /> Ready for conversion
                    </small>
                  </div>

                  <button
                    className="remove-file"
                    aria-label="Remove file"
                    onClick={removeFile}
                    disabled={isConverting}
                  >
                    <X size={18} />
                  </button>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '8px',
                    padding: '12px 16px',
                    margin: '0 20px 16px',
                    borderRadius: '10px',
                    background: '#fff0f0',
                    color: '#a52d3a',
                    fontSize: '13px',
                  }}
                >
                  <AlertCircle size={17} />
                  <span>{error}</span>
                </div>
              )}
            </div>

            <aside className="output-panel">
              <div className="output-top">
                <span className="panel-label">02 / YOUR OUTPUT</span>
                <span className="format-tag">MP3</span>
              </div>

              <div className="output-art">
                <div className="output-art-circle">
                  <FileAudio size={34} />
                </div>
                <span className="art-decoration">♪</span>
              </div>

              <h3>Pure audio.</h3>
              <p>
                Just the sound, without the picture. Ready for your
                favorite player.
              </p>

              <div className="output-spec">
                <span>FORMAT</span>
                <strong>MP3 AUDIO · 192 KBPS</strong>
              </div>

              {!audioUrl ? (
                <>
                  <button
  className="convert-button"
  disabled={isConverting}
  onClick={() => {
    if (file) {
      convertFile()
    } else {
      setActiveModal('upload')
    }
  }}
>
                    {isConverting ? (
                      <LoaderCircle
                        size={18}
                        className="conversion-spinner"
                      />
                    ) : (
                      <AudioLines size={18} />
                    )}

                    {isConverting
                      ? 'Creating your MP3...'
                      : file
                        ? 'Convert to MP3'
                        : 'choose for video'}

                    {!isConverting && <ArrowUpRight size={17} />}
                  </button>

                  {isConverting && (
                    <div style={{ marginTop: '14px' }}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '12px',
                          marginBottom: '8px',
                          color: 'inherit',
                        }}
                      >
                        <span>{status}</span>
                        <strong>{progress}%</strong>
                      </div>

                      <div
                        style={{
                          height: '7px',
                          width: '100%',
                          background: 'rgba(0,0,0,0.12)',
                          borderRadius: '20px',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            height: '100%',
                            width: `${progress}%`,
                            background: '#211B2D',
                            borderRadius: '20px',
                            transition: 'width 0.25s ease',
                          }}
                        />
                      </div>
                    </div>
                  )}

                  <span className="output-footnote">
                    NO ACCOUNT · NO SERVER UPLOAD
                  </span>
                </>
              ) : (
                <div style={{ marginTop: '16px' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '7px',
                      color: '#256b4b',
                      fontSize: '13px',
                      fontWeight: 600,
                      marginBottom: '12px',
                    }}
                  >
                    <Check size={16} />
                    Your MP3 is ready!
                  </div>

                  <audio
                    controls
                    src={audioUrl}
                    style={{ width: '100%', marginBottom: '12px' }}
                  >
                    Your browser does not support audio playback.
                  </audio>

                  <button
                    className="convert-button"
                    onClick={downloadAudio}
                  >
                    <Download size={18} />
                    Download MP3
                    <ArrowUpRight size={17} />
                  </button>

                  <button
                    onClick={removeFile}
                    style={{
                      width: '100%',
                      border: 'none',
                      background: 'transparent',
                      padding: '12px',
                      cursor: 'pointer',
                      fontSize: '12px',
                      color: 'inherit',
                    }}
                  >
                    Convert another video
                  </button>
                </div>
              )}
            </aside>
          </div>
        </section>

        <section className="benefits-section" id="about">
          <div className="benefits-heading">
            <span className="eyebrow-text">SMALL TOOL. LOVELY DETAILS.</span>
            <h2>Sound should be <span>simple.</span></h2>
          </div>

          <div className="bento-grid">
            <article className="bento-card bento-large">
              <div className="bento-icon"><ShieldCheck size={21} /></div>
              <span className="bento-number">01</span>
              <h3>Your files. Your privacy.</h3>
              <p>
                We process your files right in your browser. No video
                uploads to our server.
              </p>
              <div className="privacy-visual">
                <span /><span /><span /><span /><span /><span /><span />
              </div>
            </article>

            <article className="bento-card bento-lilac">
              <div className="bento-icon"><AudioLines size={21} /></div>
              <span className="bento-number">02</span>
              <h3>Only the good part.</h3>
              <p>Extract the audio you want to keep.</p>
            </article>

            <article className="bento-card bento-rose">
              <div className="bento-icon"><Headphones size={21} /></div>
              <span className="bento-number">03</span>
              <h3>Take it everywhere.</h3>
              <p>
                Download your audio and enjoy it on your favorite devices.
              </p>
            </article>
          </div>
        </section>
      </main>

{activeModal && (
  <div
    className="modal-backdrop"
    onClick={() => setActiveModal(null)}
  >
    <div
      className={`modal-window ${
        activeModal === 'upload' ? 'modal-large' : 'modal-small'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(event) => event.stopPropagation()}
    >
      <div className="modal-header">
        <div className="modal-brand">
          <span className="brand-symbol">
            <Music2 size={17} />
          </span>
          melody<span>mint.</span>
        </div>

        <button
          className="modal-close"
          aria-label="Close popup"
          onClick={() => setActiveModal(null)}
        >
          <X size={20} />
        </button>
      </div>

      {activeModal === 'upload' ? (
        <div className="modal-body">
          <span className="eyebrow-text">
            YOUR LITTLE AUDIO STUDIO
          </span>

          <h2 id="modal-title">
            Let's create some <span>sound.</span>
          </h2>

          <p className="modal-description">
            Choose a video from your device. We'll help you
            extract the audio and turn it into an MP3.
          </p>

          <div className="modal-upload-area">
            {file ? (
              <>
                <div className="modal-upload-icon">
                  <FileVideo size={30} />
                </div>

                <h3>Video selected!</h3>

                <p className="modal-file-name">
                  {file.name}
                </p>

                <span className="modal-file-size">
                  {formatSize(file.size)}
                </span>

                <div className="modal-actions">
                  <button
                    className="modal-secondary-button"
                    onClick={() => inputRef.current?.click()}
                  >
                    Change video
                  </button>

                  <button
                    className="modal-primary-button"
                    onClick={goToStudio}
                  >
                    Continue to studio
                    <ArrowUpRight size={17} />
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="modal-upload-icon">
                  <Upload size={30} />
                </div>

                <h3>Bring your video.</h3>

                <p>
                  Select a video file from your device to get started.
                </p>

                <button
                  className="modal-primary-button"
                  onClick={() => inputRef.current?.click()}
                >
                  <Upload size={17} />
                  Choose video
                </button>

                <span className="modal-file-size">
                  MP4 · MOV · WEBM · MKV · AVI
                </span>
              </>
            )}
          </div>

          <div className="modal-privacy">
            <ShieldCheck size={16} />
            Your files stay on your device. No server uploads.
          </div>
        </div>
      ) : (
        <div className="modal-body about-modal-body">
          <span className="eyebrow-text">
            A SMALL STUDIO FOR YOUR SOUND
          </span>

          <h2 id="modal-title">
            Meet <span>MelodyMint.</span>
          </h2>

          <p className="modal-description">
            Sometimes you don't need the video.
            You just want to keep the sound.
          </p>

          <div className="about-modal-card">
            <div className="about-modal-icon">
              <ShieldCheck size={22} />
            </div>

            <div>
              <strong>Private by design</strong>
              <p>
                Your video is processed directly in your browser.
                It isn't uploaded to our server.
              </p>
            </div>
          </div>

          <div className="about-modal-card">
            <div className="about-modal-icon">
              <AudioLines size={22} />
            </div>

            <div>
              <strong>Simple audio extraction</strong>
              <p>
                Convert supported video files into MP3 audio
                and download your result.
              </p>
            </div>
          </div>

          <button
            className="modal-primary-button about-start-button"
            onClick={() => setActiveModal('upload')}
          >
            Make your first melody
            <ArrowUpRight size={17} />
          </button>
        </div>
      )}
    </div>
  </div>
)}
      <footer className="site-footer">
        <a className="brand" href="#">
          <span className="brand-symbol"><Music2 size={17} /></span>
          melody<span>mint.</span>
        </a>
        <span>Made with a little love for sound. BY SEJAl</span>
        <span className="footer-credit"> LITTLE AUDIO STUDIO © 2026</span>
      </footer>
    </div>
  )
}

export default App
