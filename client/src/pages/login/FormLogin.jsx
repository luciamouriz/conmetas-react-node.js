
import imgLogin from "../../assets/logo-login.svg"

export const FormLogin = ({ children }) => {


    return (
        <div className="form-login">
            <div className="logo-login"><img src={imgLogin} /></div>
            <div className='header-login'></div>
            <form >
                {children}
            </form >
        </div>

    )
}
