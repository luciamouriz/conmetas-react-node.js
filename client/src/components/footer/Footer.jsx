import React from 'react'
import { Link } from 'react-router-dom'

export const Footer = () => {
    return (
        <footer>
            <div className="footer-legal">
                <Link to="/politica-privacidad">Politica de privacidad</Link>
                <Link to="/aviso-legal">Aviso Legal</Link>
                <Link to="/cookies">Politica de cookies</Link>
            </div>
            <div className="footer-copy">&copy; conmetas 2023 | Todos los derechos reservados</div>
        </footer>
    )
}
