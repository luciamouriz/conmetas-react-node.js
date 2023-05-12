import { Link } from "react-router-dom"
import logo from "../../assets/logo.svg"
import notification from "../../assets/notification.svg"
import userPhoto from "../../assets/user.svg"
import { useLocation } from 'react-router-dom'
import { urls } from "../../constants"
import { useState } from "react"
import { ButtonConfig } from "../buttons/profile/ButtonConfig"
import { ButtonSignOff } from "../buttons/profile/ButtonSignOff"

export const Header = () => {

    const user_name = localStorage.getItem('user_name');
    const location = useLocation();
    const [showButtons, setShowButtons] = useState(false)
    
    const handleClick = () => {
        setShowButtons(true)
    }

    return (
        <header>
            <Link to='/'><img src={logo} /></Link>
            {!urls.includes(location.pathname) &&
                <div className="header-buttons">
                    <button>
                        <img src={notification} />
                    </button>
                    <button onClick={handleClick}>
                        <img src={userPhoto} />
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
