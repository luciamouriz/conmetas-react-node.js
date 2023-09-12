
import { useState } from "react";
import { Aside } from "./components/aside/Aside";
import { Header } from "./components/header/Header";
import { Routes, Route, useLocation } from 'react-router-dom'
import { MyDay } from "./pages/MyDay";
import { Login } from "./pages/login/Login";
import { Register } from "./pages/login/Register";
import { RecoverPassword } from "./pages/login/RecoverPassword";
import { urls } from "./generic";
import { Calendar } from "./pages/Calendar";
import { Profile } from "./pages/Profile";
import { Goals } from "./pages/Goals";
import { Activities } from "./pages/Activities";
import { Legal } from "./pages/Legal";
import { Footer } from "./components/footer/Footer";

export default function App() {

    const [showAside, setShowAside] = useState(true);
    const location = useLocation();
    const isMobile = window.matchMedia('(min-width: 1200px)').matches;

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

        /*       <div className={`container ${showAside &&
                  !urls.includes(location.pathname) ? 'with-aside' : 'without-aside'}`}> */
        <>

            {!urls.includes(location.pathname) && <Header isMobile={isMobile}/>}
            {/* {!urls.includes(location.pathname) &&
                <Aside close={closeAside} />}  */}
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/register" element={<Register />} />
                <Route path="/password" element={<RecoverPassword />} />
                <Route path="/calendar" element={<Calendar isMobile={isMobile}/>} />
                <Route path="/goals" element={<Goals />} />
                <Route path="/myday" element={<MyDay />} />
                <Route path="/activities" element={<Activities />} />
                <Route path="/politica-privacidad" element={<Legal />} />
            </Routes>
        </>




    )
}
