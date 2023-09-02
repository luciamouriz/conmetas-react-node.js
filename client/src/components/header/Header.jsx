import { Link } from "react-router-dom"
import logo from "../../assets/logo.svg"
import notification from "../../assets/notification.svg"
import userPhoto from "../../assets/user.svg"
import { useLocation } from 'react-router-dom'
import { pathUsers, urlDownload, urls } from "../../generic"
import { useEffect, useState } from "react"
import { ButtonConfig } from "../buttons/profile/ButtonConfig"
import { ButtonSignOff } from "../buttons/profile/ButtonSignOff"
import { getApi } from "../../data/getApi"

export const Header = () => {

    const location = useLocation();
    const [showButtons, setShowButtons] = useState(false)
    const [image, setImage] = useState('');


    useEffect(() => {
        //Obtenemos datos del usuario
        //Añadimos el localStorage.getItem() porque cuando nos logeamos no se actualiza desde generic y asi pasa cuando queremos mostrar cosas en pantalla 
         getApi(localStorage.getItem('user_id'), pathUsers).then((response) => {
          response.data.ref_img ? setImage(`${urlDownload}${response.data.ref_img}`) :  setImage(userPhoto)
        })
        
 
    }, [localStorage.getItem('user_id')]);


    const handleClick = () => {
        setShowButtons(true)
    }

    return (
        <header>
            <Link to='/'><img className="logo" src={logo} /></Link>
            {!urls.includes(location.pathname) &&
                <div className="buttons-header">
                    <button>
                        <img src={notification} />
                    </button>
                    <button onClick={handleClick} className="user-header">
                        <img src={image} />
                        <p>{localStorage.getItem('user_name')}</p>
                    </button>
                    {showButtons && <div className="buttons-profile" /* onMouseLeave={() => setShowButtons(false)} */ >
                        <ButtonConfig />
                        <ButtonSignOff />
                    </div>}
                </div>}
        </header>
    )
}
