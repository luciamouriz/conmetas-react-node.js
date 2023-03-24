
import { useEffect, useState } from "react";
import { Aside } from "./components/aside/Aside";
import { Header } from "./components/header/Header";
import { Routes, Route } from 'react-router-dom'
import { Home } from "./pages/Home";
import { Calendar } from "./pages/Calendar";
import { io } from 'socket.io-client';
const socket = io('http://localhost:5000');

export default function App() {

    /* useEffect(() => {
        socket.on('messageResponse', () => {
            console.log('MENSAJE RECIBIDO');
        });
    }, []); */


    const [showAside, setShowAside] = useState(true);


    const closeAside = () => {
        if (showAside == true) {
            setShowAside(false)
        } else {
            setShowAside(true)
        }

    }

     const handleClick = () => {

        /* socket.emit('message', 'Hola, servidor!', (response) => {
            console.log(response);
        }); */
    } 
    return (
        /**
         * Al cerrar el aside el contenedor se cambiara de formato grid para que ocupe toda la pantalla.
         * Por eso le pasamos la funcion closeAside, para que cuando demos click al boton de cerrar y abrir aside ,se actualize el showAside 
         * y a la vez el contenedor grid
         */

        <div className={`container ${showAside ? 'with-aside' : 'without-aside'}`}>
            <button onClick={handleClick}>CACA</button>
            <Header />
            <Aside close={closeAside} />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/calendar" element={<Calendar />} />
            </Routes>
        </div>

    )
}
