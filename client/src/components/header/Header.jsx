import { Link } from "react-router-dom"
import logo from "../../assets/logo.svg"
import notification from "../../assets/notification.svg"
import user from "../../assets/user.svg"

export const Header = () => {
    return (
        <header>
            <Link to='/'><img src={logo} /></Link>
            <div className="header-buttons">
                <button>
                    <img src={notification} />
                </button>
                <Link to='/'>
                    <button>
                        <img src={user} />
                    </button>
                </Link>
            </div>
        </header>
    )
}
