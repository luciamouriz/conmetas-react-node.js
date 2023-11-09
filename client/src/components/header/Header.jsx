
import logo from "../../assets/logo.svg"
import userPhoto from "../../assets/user.svg"
import { useLocation } from 'react-router-dom'
import { pathUsers, urlDownload } from "../../generic"
import { useEffect, useState } from "react"
import { ButtonConfig } from "../buttons/profile/ButtonConfig"
import { ButtonSignOff } from "../buttons/profile/ButtonSignOff"
import { getApi } from "../../data/getApi"
import { Aside } from "../aside/Aside"

export const Header = ({ isDesktop }) => {

    const location = useLocation();
    const [showButtons, setShowButtons] = useState(false);
    const [showAside, setShowAside] = useState(isDesktop)
    const [image, setImage] = useState('');
    const [visible, setVisible] = useState(true);
    const [classColor, setClassColor] = useState();


    const handleClickColor = () => {
        /*  close(); */ //Actualizamos en App.jsx el contenedor-Grid principal
        /*Cambiamos la clase del boton que cierra y abre el aside*/
        /* if (classColor == "close") {
            setVisible(true)
            setClassColor("")
        } else {
            setVisible(false)
            setClassColor("close");
        } */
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


    }, [localStorage.getItem('user_id')]);


    const handleClick = () => {
        showButtons === true ? setShowButtons(false) : setShowButtons(true)
    }
    const handleCloseAside = () => {
        setShowAside(false);
      /*   activeOnMouseLeave() //Cerramos botones editar y eliminar */
    }
    return (
        <>
            <header>
                <button onClick={handleClickColor} className="hamburger-button">
                    <span className={`${classColor}`}></span>
                    <span className={`${classColor}`}></span>
                    <span className={`${classColor}`}></span>
                </button>
                <img className="header-logo" src={logo} />
                <div className="header-buttons">
                    <button onClick={handleClick} className="header-img-user">
                        <img src={image} />
                        <p>@{localStorage.getItem('user_name')}</p>
                    </button>
                    {showButtons && <div className="header-buttons-profile" onMouseLeave={() => setShowButtons(false)} >
                        <ButtonConfig />
                        <ButtonSignOff />
                    </div>}
                </div>
            </header>
            {showAside && <Aside closeAside={handleCloseAside} isDesktop={isDesktop}/>}

        </>
    )
}
