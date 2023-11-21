import imgLogin from "../../assets/logo-login.svg"
import { Footer } from "../../components/footer/Footer"
import './login.scss';

export const FormLogin = ({ children }) => {


    return (
        <div className="form-login">
            <div className="logo-login">
                <img src={imgLogin} alt="logo"/>
                <p className='slogan'>¡Construye tu futuro, cumpliendo tus Metas! <br/> Porque <span>con metas</span> e ilusion todo se puede.</p>
            </div>
            <div className='header-login'></div>
            {/*  <p>Transforma tus sueños en metas, y tus metas en realidad: ¡Gestiona tu futuro con nuestra aplicación de objetivos a largo y corto plazo!</p> */}

            <form>
                {children}
            </form>
            <Footer />
        </div>

    )
}
