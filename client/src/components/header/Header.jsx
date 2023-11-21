
import logo from "../../assets/logo.svg"
import userPhoto from "../../assets/user-default.svg"
import { pathUsers, urlDownload } from "../../generic"
import { useEffect, useState } from "react"
import { ButtonConfig } from "../buttons/profile/ButtonConfig"
import { ButtonSignOff } from "../buttons/profile/ButtonSignOff"
import { getApi } from "../../data/getApi"
import { Aside } from "../aside/Aside"
import { Link } from "react-router-dom"
import { useUser } from "../UserProvider"
import './header.scss';

export const Header = ({ isDesktop }) => {


    const [showButtons, setShowButtons] = useState(false);
    const [showAside, setShowAside] = useState(isDesktop)
    const [image, setImage] = useState('');
    const { userProfile } = useUser();

    const handleClickColor = () => {
        const mainElement = document.querySelector('main');
        if (showAside === true) {
            setShowAside(false)
            mainElement.classList.add('main-full-grid');
        } else {
            setShowAside(true)
            mainElement.classList.remove('main-full-grid');
        }

    }

    useEffect(() => {
        //Obtenemos datos del usuario
        //Añadimos el localStorage.getItem() porque cuando nos logeamos no se actualiza desde generic y asi pasa cuando queremos mostrar cosas en pantalla 
        getApi(localStorage.getItem('user_id'), pathUsers).then((response) => {
            response.data.ref_img && response.data.ref_img !== '' ? setImage(`${urlDownload}${response.data.ref_img}`) : setImage(userPhoto)
        })

    }, []);


    const handleClick = () => {
        showButtons === true ? setShowButtons(false) : setShowButtons(true)
    }

    const handleCloseAside = () => {
        setShowAside(false);
    }
    const handleCloseButtons = () => {
        setShowButtons(false);
    }


    return (
        <>
            <header>
                <button onClick={handleClickColor} className="hamburger-button">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                <Link to={'/myday'}><img className="header-logo" src={logo} alt="logo"/></Link>
                <div className="header-buttons">
                    <button onClick={handleClick} className="header-img-user">
                        <img src={userProfile.length > 0 ? userProfile : image} alt="Foto Perfil"/>
                        <p>@{localStorage.getItem('user_name')}</p>
                    </button>
                    {showButtons && <div className="header-buttons-profile" onMouseLeave={() => setShowButtons(false)} >
                        <ButtonConfig close={handleCloseButtons} />
                        <ButtonSignOff close={handleCloseButtons} />
                    </div>}
                </div>
            </header>
            {showAside && <Aside closeAside={handleCloseAside} isDesktop={isDesktop} />}

        </>
    )
}
