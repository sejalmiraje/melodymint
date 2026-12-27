
import { useRef, useState } from 'react'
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
} from 'lucide-react'
import './App.css'

function App() {
  const inputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  const chooseFile = (selected?: File) => {
    if (!selected) return
    if (!selected.type.startsWith('video/')) {
      alert('Please choose a valid video file.')
      return
    }
    setFile(selected)
  }

  const formatSize = (bytes: number) =>
    bytes < 1024 * 1024
      ? `${(bytes / 1024).toFixed(1)} KB`
      : `${(bytes / (1024 * 1024)).toFixed(2)} MB`

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#">
          <span className="brand-symbol"><Music2 size={19} /></span>
          melody<span>mint.</span>
        </a>

        <nav className="navigation">
          <a href="#studio">Studio</a>
          <a href="#about">About</a>
        </nav>

        <div className="topbar-right">
          <span className="online-status"><i /> All systems ready</span>
          <a href="#studio" className="nav-cta">Open studio <ArrowUpRight size={15} /></a>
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

            <a href="#studio" className="hero-link">
              Make your first melody <ArrowDown size={16} />
            </a>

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
              <div className="play-button"><Play size={17} fill="currentColor" /></div>
            </div>

            <div className="waveform" aria-hidden="true">
              {Array.from({ length: 47 }, (_, i) => (
                <i key={i} style={{ height: `${12 + ((i * 17 + i * i * 3) % 42)}px` }} />
              ))}
            </div>
            <div className="wave-labels"><span>00:00</span><span>YOUR SOUND, YOUR WAY</span></div>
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
                setIsDragging(true)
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
                  <p>Drop it here, or browse your device to find a sound worth saving.</p>

                  <button className="browse-button" onClick={() => inputRef.current?.click()}>
                    <Upload size={17} /> Choose video
                  </button>

                  <input
                    ref={inputRef}
                    type="file"
                    accept="video/*"
                    hidden
                    onChange={(e) => chooseFile(e.target.files?.[0])}
                  />
                  <span className="supported-formats">MP4 · MOV · WEBM · OTHER VIDEO FORMATS</span>
                </div>
              ) : (
                <div className="selected-file">
                  <div className="selected-file-icon"><FileVideo size={29} /></div>
                  <div className="selected-file-info">
                    <strong>{file.name}</strong>
                    <span>{formatSize(file.size)} · Video selected</span>
                    <small><Check size={13} /> Ready for conversion</small>
                  </div>
                  <button
                    className="remove-file"
                    aria-label="Remove file"
                    onClick={() => {
                      setFile(null)
                      if (inputRef.current) inputRef.current.value = ''
                    }}
                  >
                    <X size={18} />
                  </button>
                </div>
              )}
            </div>

            <aside className="output-panel">
              <div className="output-top">
                <span className="panel-label">02 / YOUR OUTPUT</span>
                <span className="format-tag">MP3</span>
              </div>

              <div className="output-art">
                <div className="output-art-circle"><FileAudio size={34} /></div>
                <span className="art-decoration">♪</span>
              </div>

              <h3>Pure audio.</h3>
              <p>Just the sound, without the picture. Ready for your favorite player.</p>

              <div className="output-spec">
                <span>FORMAT</span><strong>MP3 AUDIO</strong>
              </div>

              <button className="convert-button" disabled={!file}>
                <AudioLines size={18} />
                {file ? 'Convert to MP3' : 'Waiting for video'}
                <ArrowUpRight size={17} />
              </button>
              <span className="output-footnote">NO ACCOUNT · NO SERVER UPLOAD</span>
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
              <p>We process your files right in your browser. No video uploads to our server.</p>
              <div className="privacy-visual"><span /><span /><span /><span /><span /><span /><span /></div>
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
              <p>Download your audio and enjoy it on your favorite devices.</p>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#"><span className="brand-symbol"><Music2 size={17} /></span> melody<span>mint.</span></a>
        <span>Made with a little love for sound.</span>
        <span className="footer-credit">YOUR LITTLE AUDIO STUDIO © 2026</span>
      </footer>
    </div>
  )
}

export default App
