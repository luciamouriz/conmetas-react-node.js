import { Link } from "react-router-dom"
import logo from "../../assets/logo.svg"
import notification from "../../assets/notification.svg"
import userPhoto from "../../assets/user.svg"
import { useLocation } from 'react-router-dom'
import { pathUsers, urlDownload, urls } from "../../constants"
import { useEffect, useState } from "react"
import { ButtonConfig } from "../buttons/profile/ButtonConfig"
import { ButtonSignOff } from "../buttons/profile/ButtonSignOff"
import { getApi } from "../../data/getApi"

export const Header = () => {

    const user_name = localStorage.getItem('user_name');
    const location = useLocation();
    const [showButtons, setShowButtons] = useState(false)
    const [image, setImage] = useState('');
    const user_id = localStorage.getItem('user_id');


    useEffect(() => {
        //Obtenemos datos del usuario
        getApi(user_id, pathUsers).then((response) => {
          setImage(`${urlDownload}${response.data.ref_img}`)
        
        })
    
      }, []);
    const handleClick = () => {
        setShowButtons(true)
    }

    return (
        <header>
            <Link to='/'><img src={logo} /></Link>
            {!urls.includes(location.pathname) &&
                <div className="buttons-header">
                    <button>
                        <img src={notification} />
                    </button>
                    <button onClick={handleClick} className="user-header">
                        <img src={image} />
                        <p>{user_name}</p>
                    </button>
                    {showButtons && <div className="buttons-profile" onMouseLeave={() => setShowButtons(false)} >
                        <ButtonConfig />
                        <ButtonSignOff />
                    </div>}
                </div>}
        </header>
    )
}
