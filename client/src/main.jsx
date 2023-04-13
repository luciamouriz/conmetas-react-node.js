import React from 'react'
import ReactDOM from 'react-dom/client'
import "./styles/style.scss"
import { BrowserRouter } from 'react-router-dom'
import { Login } from './pages/Login'
import App from './App'

ReactDOM.createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <Login />
    </BrowserRouter>
)
