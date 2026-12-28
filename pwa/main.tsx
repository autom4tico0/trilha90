// Reuse the app without saving an authenticated server response for navigation.
import { createRoot } from 'react-dom/client'
import { AppearanceProvider } from '../app/theme'
import Home from '../app/page'
import '../app/globals.css'
import '../app/theme.css'
import '../app/pwa.css'
import '../app/study.css'

createRoot(document.getElementById('root')!).render(<AppearanceProvider><Home /></AppearanceProvider>)
