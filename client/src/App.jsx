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
import { ProtectedRoute } from "./components/ProtectedRoute";

export default function App() {

    const location = useLocation();
    const isDesktop = window.matchMedia('(min-width: 1200px)').matches;
    let user = localStorage.getItem('user_id')
    
    return (

        <>

            {!urls.includes(location.pathname) && <Header isDesktop={isDesktop} />}
            {/* {!urls.includes(location.pathname) &&
                <Aside close={closeAside} />}  */}
            <Routes>
                <Route index path="/" element={<Login />} />
        {/*         <Route index path="/landing" element={<Login />} /> */}
                <Route element={<ProtectedRoute isAllowed={user} />}>
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/password" element={<RecoverPassword />} />
                    <Route path="/calendar" element={<Calendar isDesktop={isDesktop} />} />
                    <Route path="/goals" element={<Goals />} />
                    <Route path="/myday" element={<MyDay isDesktop={isDesktop} />} />
                    <Route path="/activities" element={<Activities />} />
                </Route>

            </Routes>
            {/* <Footer/> */}
        </>




    )
}
