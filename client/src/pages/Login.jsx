
import { Input } from '../components/inputs/Input'
import { PrimaryButton } from '../components/buttons/PrimaryButton'
import { SecondaryButton } from '../components/buttons/SecondaryButton'
import imgLogin from "../assets/register.svg"
import { Link } from 'react-router-dom'

export const Login = () => {



    return (
        <div className='grid-login'>
            <img src={imgLogin} className='img-login' />
            <form className='login-wrapper'>
                <p className='title-register'>Inicia sesión</p>
                <div className='email-login'>
                    <label>Email/Usuario</label>
                    <Input type={"text"} />
                </div>
                <div className='password-login'>
                    <label>Contraseña</label>
                    <Input type={"password"} />
                </div>
                <div className='buttons-login'>
                    <Link to="/myday">
                        <PrimaryButton name={"Aceptar"} />
                    </Link>
                    <Link to="/register">
                        <SecondaryButton name={"Registrate"} />
                    </Link>
                </div>
                <p>¿Has olvidado la contraseña? <a href="">Pincha aquí</a></p>
            </form>
            <div className='cube'></div>
        </div>
    )
}
