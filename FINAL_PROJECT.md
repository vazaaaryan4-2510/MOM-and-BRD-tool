# Final Project - Meeting Intelligence Frontend

Premium Light Luxury MOM & BRD Generator. Gold/Cream/Deep Plum theme. React + Vite.

## Files

```
final_project/
+-- index.html
+-- package.json
+-- vite.config.js
+-- public/
|   +-- biz-logo.webp
|   +-- favicon.svg
+-- src/
    +-- main.jsx
    +-- index.css
    +-- App.jsx
    +-- App.css
```

## 1. index.html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>MOM & BRD - Meeting Intelligence</title>
    <meta name="description" content="Upload meeting recordings, automatically generate Minutes of Meeting and Business Requirements Documents using AI.">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
    <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎙️</text></svg>">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

## 2. package.json

```json
{
  "name": "final-project",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.2.6",
    "react-dom": "^19.2.6"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^6.0.1",
    "vite": "^8.0.12"
  }
}
```

## 3. vite.config.js

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  build: { outDir: 'dist', emptyOutDir: true },
})
```

## 4. src/main.jsx

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

## 5. src/index.css (CSS Variables / Theme)

```css
:root {
  --gold:         #c9952e;
  --gold-light:   #e8d5a3;
  --gold-pale:    #f5edd6;
  --gold-dark:    #a67c1e;
  --gold-glow:    rgba(201, 149, 46, 0.25);
  --gold-shine:   linear-gradient(135deg, #e8d5a3 0%, #c9952e 40%, #d4a853 70%, #e8d5a3 100%);
  --bg-cream:     #fcf9f4;
  --bg-warm:      #fdfaf5;
  --bg-white:     #ffffff;
  --bg-card:      #ffffff;
  --bg-soft:      #f8f4ec;
  --bg-subtle:    #f3eee4;
  --line:         rgba(0, 0, 0, 0.06);
  --line-med:     rgba(0, 0, 0, 0.10);
  --line-gold:    rgba(201, 149, 46, 0.25);
  --shadow-card:  0 2px 20px rgba(0, 0, 0, 0.06), 0 1px 4px rgba(0, 0, 0, 0.04);
  --shadow-float: 0 8px 40px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04);
  --shadow-gold:  0 4px 24px rgba(201, 149, 46, 0.20);
  --shadow-deep:  0 12px 60px rgba(0, 0, 0, 0.10);
  --t-primary:    #1a103c;
  --t-body:       #3d3652;
  --t-muted:      #8b84a0;
  --t-dim:        #b5aec6;
  --t-white:      #ffffff;
  --rose:         #e11d48;
  --rose-light:   #fde8ef;
  --amber:        #f59e0b;
  --emerald:      #10b981;
  --sapphire:     #3b82f6;
  --plum:         #2d1b69;
  --plum-dark:    #1a103c;
  --green:        #10b981;
  --red:          #e11d48;
  --blue:         #3b82f6;
  --r-sm:  6px;
  --r-md:  12px;
  --r-lg:  18px;
  --r-xl:  24px;
  --r-full: 9999px;
  --f-serif:  'Playfair Display', Georgia, serif;
  --f-sans:   'Inter', system-ui, -apple-system, sans-serif;
  --f-mono:   'JetBrains Mono', 'Cascadia Code', 'Consolas', monospace;
}

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{font-size:16px;scroll-behavior:smooth}
body{
  font-family: var(--f-sans);
  background: var(--bg-cream);
  color: var(--t-body);
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  position: relative;
  overflow-x: hidden;
}
::selection{ background: rgba(201, 149, 46, 0.20); color: var(--plum-dark); }
::-webkit-scrollbar{width:5px;height:5px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:var(--gold-pale);border-radius:4px}
::-webkit-scrollbar-thumb:hover{background:var(--gold-light)}
#root{min-height:100vh}
```

## 6. src/App.css (Component Styles)

CSS is at: C:\Users\admin\final_project\src\App.css

Key classes:
- `.app` - container, full viewport height, max-width 760px
- `.header` - centered title with ornament diamonds
- `.upload-card` - flex container for drag-drop zone
- `.upload-zone` - large dashed-border drop area
- `.btn` / `.btn-primary` / `.btn-outline` - button variants with gold gradients
- `.doc-viewer` - scrollable document viewer with gold accents
- `.toast-wrap` / `.toast` - toast notifications
- `.watermark` - fixed-position logo

## 7. src/App.jsx (Main Component)

```jsx
import { useState, useEffect, useRef, useCallback } from 'react'
import './App.css'

const API = '/api'

function App() {
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [uploadTotal, setUploadTotal] = useState(0)
  const [processing, setProcessing] = useState(false)
  const [jobId, setJobId] = useState(null)
  const [step, setStep] = useState(0)
  const [progress, setProgress] = useState(0)
  const [statusText, setStatusText] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState('mom')
  const [toasts, setToasts] = useState([])
  const [dragging, setDragging] = useState(false)

  const pollRef = useRef(null)
  const fileInputRef = useRef(null)
  const toastIdRef = useRef(0)

  const addToast = useCallback((msg, type = 'info') => {
    const id = ++toastIdRef.current
    setToasts(prev => [...prev, { id, msg, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000)
  }, [])

  const formatBytes = (bytes) => {
    if (!bytes || bytes === 0) return '0 B'
    const k = 1024, sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
  }

  const handleFile = (f) => {
    const ext = f.name.split('.').pop().toLowerCase()
    if (!['mp4', 'mov', 'avi', 'mkv'].includes(ext)) {
      setError('Unsupported format. Use MP4, MOV, AVI, or MKV.')
      addToast('Unsupported file format', 'error')
      return
    }
    if (f.size > 2 * 1024 * 1024 * 1024) {
      setError('File too large. Maximum is 2 GB.')
      return
    }
    setFile(f)
    setError('')
    addToast('Selected: ' + f.name, 'info')
  }

  const handleDrop = (e) => { e.preventDefault(); setDragging(false); if (e.dataTransfer.files.length) handleFile(e.dataTransfer.files[0]) }
  const handleDragOver = (e) => { e.preventDefault(); setDragging(true) }
  const handleDragLeave = () => setDragging(false)
  const clearFile = () => { setFile(null); setError(''); if (fileInputRef.current) fileInputRef.current.value = '' }

  const startProcessing = () => {
    if (!file) return
    setUploading(true); setError(''); setUploadProgress(0)
    setResult(null); setProcessing(false); setStep(0); setProgress(0)
    setStatusText('Uploading...')
    const formData = new FormData()
    formData.append('video', file)
    const xhr = new XMLHttpRequest()
    xhr.upload.addEventListener('progress', (e) => {
      if (e.lengthComputable) { setUploadProgress(e.loaded); setUploadTotal(e.total) }
    })
    xhr.addEventListener('load', () => {
      setUploading(false)
      try {
        const data = JSON.parse(xhr.responseText)
        if (data.error) { setError(data.error); return }
        setJobId(data.job_id); setProcessing(true)
        addToast('Processing started...', 'info')
        setProgress(0); setStep(0); pollStatus(data.job_id)
      } catch { setError('Server returned an invalid response.') }
    })
    xhr.addEventListener('error', () => { setUploading(false); setError('Upload failed - connection dropped.'); addToast('Upload failed', 'error') })
    xhr.open('POST', API + '/upload')
    xhr.send(formData)
  }

  const pollStatus = (id) => {
    const poll = () => {
      fetch(API + '/status/' + id)
        .then(r => r.json())
        .then(data => {
          if (data.error) { setError(data.error); return }
          setStep(data.step || 0); setProgress(data.progress || 0)
          setStatusText(data.status_text || 'Processing...')
          if (data.status === 'done') fetchResult(id)
          else if (data.status === 'error') { setError(data.error || 'Processing failed'); setProcessing(false); addToast('Processing failed', 'error') }
          else pollRef.current = setTimeout(poll, 1200)
        })
        .catch(err => { setError('Status check failed: ' + err.message); setProcessing(false) })
    }
    poll()
  }

  const fetchResult = (id) => {
    fetch(API + '/result/' + id)
      .then(r => r.json())
      .then(data => { setResult(data); setProcessing(false); setProgress(100); setStatusText('Complete!'); addToast('Processing complete!', 'success') })
      .catch(err => { setError('Failed to load results: ' + err.message); setProcessing(false) })
  }

  useEffect(() => { return () => { if (pollRef.current) clearTimeout(pollRef.current) } }, [])

  const download = (type) => { if (!jobId) return; const a = document.createElement('a'); a.href = API + '/download/' + jobId + '/' + type; a.click() }
  const copyTab = () => { const el = document.getElementById('tab-' + activeTab); if (!el) return; navigator.clipboard.writeText(el.textContent || '').then(() => addToast('Copied!','info')).catch(() => addToast('Failed','error')) }

  const renderMarkdown = (text) => {
    if (!text) return '<p style="color:var(--t-muted)">No content.</p>'
    let s = String(text).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    s = s.replace(/^#### (.+)$/gm,'<h4>$1</h4>').replace(/^### (.+)$/gm,'<h3>$1</h3>').replace(/^## (.+)$/gm,'<h2>$1</h2>').replace(/^# (.+)$/gm,'<h2>$1</h2>')
    s = s.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/`([^`]+)`/g,'<code>$1</code>').replace(/^---+$/gm,'<hr>')
    s = s.replace(/^\|(.+)\|$/gm, m => { const c = m.split('|').filter(x => x.trim()); if (c.every(x => /^[-: ]+$/.test(x.trim()))) return ''; return '<tr>' + c.map(x => '<td>' + x.trim() + '</td>').join('') + '</tr>' })
    s = s.replace(/((?:<tr>.*?<\/tr>\s*)+)/g,'<table>$1</table>')
    s = s.replace(/^- (.+)$/gm,'<li>$1</li>').replace(/((?:<li>.*?<\/li>\s*)+)/g,'<ul>$1</ul>').replace(/^\d+\.\s+(.+)$/gm,'<li>$1</li>')
    s = s.replace(/\n\n+/g,'</p><p>'); s = '<p>' + s + '</p>'; s = s.replace(/<p>\s*<\/p>/g,'').replace(/<p>\s*(<[huot])/g,'$1').replace(/(<\/[hut].*?>)\s*<\/p>/g,'$1')
    return s
  }

  const steps = ['Audio', 'Transcribe', 'MOM', 'BRD', 'Save']
  const uploadPct = uploadTotal > 0 ? Math.round((uploadProgress / uploadTotal) * 100) : 0

  return (
    <div className="app-wrapper">
    <div className="app">
      <header className="header">
        <div className="header-ornament">
          <div className="orn-diamond"></div>
          <div className="orn-line"></div>
          <div className="orn-diamond orn-sm"></div>
          <div className="orn-line"></div>
          <div className="orn-diamond"></div>
        </div>
        <h1>Meeting <em>Intelligence</em></h1>
        <p className="header-tagline">Where conversations become documentation</p>
        <div className="header-divider"><span className="hd-gem">◆</span></div>
      </header>

      <div className="upload-card">
        <p className="upload-subtitle">Upload your meeting recording and let AI transform it into structured documents - instantly.</p>
        <div className={'upload-zone ' + (dragging ? 'dragover' : '') + (file ? ' has-file' : '')}
          onClick={() => fileInputRef.current?.click()}
          onDrop={handleDrop} onDragOver={handleDragOver} onDragLeave={handleDragLeave}>
          {!file ? (
            <>
              <span className="upload-zone-icon">🎬</span>
              <h3>Drop your video here</h3>
              <p>or click to browse - MP4, MOV, AVI, MKV - up to 2 GB</p>
            </>
          ) : (
            <div className="file-preview">
              <span className="file-icon">📁</span>
              <span className="file-name">{file.name}</span>
              <span className="file-size">{formatBytes(file.size)}</span>
              {!uploading && !processing && (
                <button className="btn btn-ghost btn-sm" onClick={e => { e.stopPropagation(); clearFile() }}>X</button>
              )}
            </div>
          )}
          <input ref={fileInputRef} type="file" accept=".mp4,.mov,.avi,.mkv" style={{ display: 'none' }} onChange={e => { if (e.target.files.length) handleFile(e.target.files[0]) }} />
        </div>
        <div className={'upload-progress-mini ' + (uploading ? 'show' : '')}>
          <div className="mini-bar"><div className="mini-bar-fill" style={{ width: uploadPct + '%' }}></div></div>
          <p className="mini-text">{formatBytes(uploadProgress)} / {formatBytes(uploadTotal)} ({uploadPct}%)</p>
        </div>
        <p className="process-hint">Supported formats: MP4, MOV, AVI, MKV - up to 2 GB. Your video stays private and is processed securely.</p>
        <div className="btn-group center" style={{ marginTop: '10px' }}>
          <button className="btn btn-primary-action" onClick={startProcessing} disabled={!file || uploading || processing}>
            {uploading ? <><span className="spinner"></span> Uploading {uploadPct}%</>
              : processing ? <><span className="spinner"></span> Processing...</>
              : <span>Process Meeting</span>}
          </button>
        </div>
        {error && <div className="error-box show">Warning: {error}</div>}
      </div>

      <div className={'progress-card ' + (processing ? 'show' : '')}>
        <div className="card-header"><span className="card-icon">⚙️</span> Processing <span className="progress-filename">- {file?.name}</span></div>
        <div className="progress-bar-outer"><div className="progress-bar-inner" style={{ width: progress + '%' }}></div></div>
        <div className="progress-steps">
          {steps.map((s, i) => { const idx = i + 1; let cls = 'progress-step'; if (step > idx) cls += ' done'; else if (step === idx) cls += ' active'; return <span key={i} className={cls}>{s}</span> })}
        </div>
        <p className="status-text">{statusText}</p>
      </div>

      {result && (
        <div className="results-card">
          <div className="results-header">
            <span style={{ fontFamily: 'var(--f-serif)', fontSize: '13px', fontWeight: 600, color: 'var(--plum-dark)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span className="card-icon">📋</span> Results <span className="results-filename">- {result?.filename}</span>
            </span>
            <div className="btn-group">
              <button className="btn btn-primary btn-sm" onClick={() => download('mom')}>MOM (.docx)</button>
              <button className="btn btn-outline btn-sm" onClick={() => download('brd')}>BRD (.docx)</button>
              <button className="btn btn-outline btn-sm" onClick={() => download('transcript')}>Transcript (.txt)</button>
              <button className="btn btn-ghost btn-sm" onClick={copyTab}>Copy</button>
              <button className="btn btn-ghost btn-sm" onClick={() => { setResult(null); setProgress(0); setStep(0); setStatusText('') }}>New</button>
            </div>
          </div>
          <div className="tabs">
            {[{ k: 'mom', l: 'Minutes of Meeting', ic: '📝' }, { k: 'brd', l: 'Business Requirements', ic: '📊' }, { k: 'transcript', l: 'Transcript', ic: '📄' }].map(t => (
              <button key={t.k} className={'tab-btn ' + (activeTab === t.k ? 'active' : '')} onClick={() => setActiveTab(t.k)}><span className="tab-icon">{t.ic}</span>{t.l}</button>
            ))}
          </div>
          <div id="tab-mom" className={'tab-content doc-viewer ' + (activeTab === 'mom' ? 'active' : '')} dangerouslySetInnerHTML={{ __html: renderMarkdown(result?.mom) }} />
          <div id="tab-brd" className={'tab-content doc-viewer ' + (activeTab === 'brd' ? 'active' : '')} dangerouslySetInnerHTML={{ __html: renderMarkdown(result?.brd) }} />
          <div id="tab-transcript" className={'tab-content transcript-view doc-viewer ' + (activeTab === 'transcript' ? 'active' : '')}>{result?.transcript || ''}</div>
        </div>
      )}

      <div className="toast-wrap">{toasts.map(t => <div key={t.id} className={'toast ' + t.type}>{t.type === 'success' ? '✓' : t.type === 'error' ? 'X' : ''} {t.m}</div>)}</div>
      <div className="watermark"><img src="/biz-logo.webp" alt="Biztechnosys" /></div>
    </div>
    </div>
  )
}

export default App
```

## How to Run

```bash
cd C:\Users\admin\final_project
npm install
npx vite dev      # development server on port 5173
npx vite build    # production build to dist/
```

## API Endpoints Expected (Backend)

| Endpoint | Method | Description |
|----------|--------|-------------|
| /api/upload | POST | Upload video file (multipart/form-data) |
| /api/status/:jobId | GET | Poll processing status |
| /api/result/:jobId | GET | Fetch final results |
| /api/download/:jobId/:type | GET | Download file (mom/brd/transcript) |

## Theme Colors

| Token | Value | Usage |
|-------|-------|-------|
| Gold | #c9952e | Primary accent, buttons, highlights |
| Cream | #fcf9f4 | Page background |
| Deep Plum | #1a103c | Headings, bold text |
| White | #ffffff | Card backgrounds |
| Rose | #e11d48 | Error states, hover accents |
| Emerald | #10b981 | Success / done states |

## Notes

- Frontend sends XHR upload with progress events
- Polls /api/status every 1.2 seconds until complete
- Renders MOM/BRD as markdown in tabs
- Downloads through direct links to backend
