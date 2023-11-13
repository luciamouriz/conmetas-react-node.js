import imgLogin from "../../assets/logo-login.svg"
import { Footer } from "../../components/footer/Footer"

export const FormLogin = ({ children }) => {


    return (
        <div className="form-login">
            <div className="logo-login"><img src={imgLogin} /></div>
            <div className='header-login'></div>
            <form>
                {children}
            </form>
            <Footer />
        </div>

    )
}
