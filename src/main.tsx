import './vaTrinhDuyet.ts'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import './styles/trangchu.css'
import './styles/didong.css'
import { applyPreferences } from './app/models/preferences.ts'
import App from './app/App.tsx'
import { ChanLoi } from './app/views/components/ChanLoi.tsx'

// Áp theme đã lưu trước khi vẽ giao diện để tránh nháy màu.
applyPreferences()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ChanLoi>
      <App />
    </ChanLoi>
  </StrictMode>,
)
