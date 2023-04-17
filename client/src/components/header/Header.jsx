import { Link } from "react-router-dom"
import logo from "../../assets/logo.svg"
import notification from "../../assets/notification.svg"
import userPhoto from "../../assets/user.svg"
import { useContext } from "react"
import { UserContext } from "../UserContext"

export const Header = () => {

    const { user } = useContext(UserContext);

    return (
        <header>
            <Link to='/'><img src={logo} /></Link>
            <div className="header-buttons">
                <button>
                    <img src={notification} />
                </button>
                <Link to='/'>
                    <button>
                        <img src={userPhoto} />
                        <p>{user}</p>
                    </button>
                </Link>
            </div>
        </header>
    )
}
