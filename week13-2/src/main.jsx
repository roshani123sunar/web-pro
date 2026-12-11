import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import './style.css'
// HashRouter: refreshing a page on GitHub Pages will not give a 404
createRoot(document.getElementById('root')).render(<HashRouter><App /></HashRouter>)
