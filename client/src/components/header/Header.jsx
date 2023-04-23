import { Link } from "react-router-dom"
import logo from "../../assets/logo.svg"
import notification from "../../assets/notification.svg"
import userPhoto from "../../assets/user.svg"
import { useLocation } from 'react-router-dom'
export const Header = () => {

    const user_name = localStorage.getItem('user_name');
    const location = useLocation();

    return (
        <header>
            <Link to='/'><img src={logo} /></Link>
            {location.pathname !== "/" && location.pathname !== "/register" &&
                <div className="header-buttons">
                    <button>
                        <img src={notification} />
                    </button>
                    <Link to='/'>
                        <button>
                            <img src={userPhoto} />
                            <p>{user_name}</p>
                        </button>
                    </Link>
                </div>}
        </header>
    )
}
