import React from 'react'
import ReactDOM from 'react-dom/client'
import "./styles/style.scss"
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import ScrollToTop from './components/ScrollToTop'

ReactDOM.createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <ScrollToTop /> {/* Al cambiar de pagina se restaure el scroll en 0,0 */}
        <App />
    </BrowserRouter>
)
