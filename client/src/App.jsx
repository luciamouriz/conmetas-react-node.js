
import { useState } from "react";
import { Aside } from "./components/aside/Aside";
import { Header } from "./components/header/Header";
import { Routes, Route, useLocation } from 'react-router-dom'
import { MyDay } from "./pages/MyDay";
import { Goals } from "./pages/Goals";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { UserProvider } from './components/UserContext';

export default function App() {

    const [showAside, setShowAside] = useState(true);
    const location = useLocation();

    const closeAside = () => {
        if (showAside == true) {
            setShowAside(false)
        } else {
            setShowAside(true)
        }

    }


    return (

        /* 
        * Al cerrar el aside el contenedor se cambiara de formato grid para que ocupe toda la pantalla.
        * Por eso le pasamos la funcion closeAside, para que cuando demos click al boton de cerrar y abrir aside ,se actualize el showAside
        * y a la vez el contenedor grid
        */
        <UserProvider>
            <div className={`container ${showAside && location.pathname !== "/" && location.pathname !== "/register" ? 'with-aside' : 'without-aside'}`}>
                <Header />
                {location.pathname !== "/" && location.pathname !== "/register" && <Aside close={closeAside} />}
                <Routes>
                    <Route path="/" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/calendar" element={<Goals />} />
                    <Route path="/myday" element={<MyDay />} />
                </Routes>
            </div>
        </UserProvider>



    )
}
