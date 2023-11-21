import { Input } from '../../components/inputs/Input'
import { PrimaryButton } from '../../components/buttons/PrimaryButton'
import { SecondaryButton } from '../../components/buttons/SecondaryButton'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { FormLogin } from './FormLogin'
import { pathLogin, pathResendConfirmationEmail } from '../../generic'
import { addApi } from '../../data/addApi'
import eye from "../../assets/eye.svg"
import emailError from "../../assets/email-error.svg"
import emailResend from "../../assets/email-resend.svg"
import './login.scss';

export const Login = () => {

    const [inputUser, setInputUser] = useState('');
    const [inputPassword, setInputPassword] = useState('');
    const [validate, setValidate] = useState('');
    const [confirmation, setConfirmation] = useState('');
    const [showPassword, setShowPassword] = useState("password");
    const navigate = useNavigate();



    const handleShowPassword = () => {
        showPassword === 'password' ? setShowPassword("text") : setShowPassword("password")
    }

    const handleAcceptClick = (e) => {
        e.preventDefault()
        const data = {
            "user": inputUser,
            "email": inputUser,
            "password": inputPassword
        };


        //recibimos del servidor el id y el usuario, tambien comprueba que la contraseña sea correcta
        addApi(data, pathLogin).then((response) => {
            const userID = response.data.id;
            const userUser = response.data.user;

            if (userID) {
                localStorage.setItem('user_id', userID);
                localStorage.setItem('user_name', userUser);
                navigate("/myday");
            }




        }).catch(error => {

            const validationMessage = (
                <div className='verify-email'>
                    <img src={emailError} alt="Icono email" />
                    <p>Correo electrónico no verificado.</p>
                    <p>¿No recibiste el correo de confirmación? </p>
                    <button className="btn-resend-email" onClick={handleResendEmail}>Reenviar el correo de confirmación.</button>
                </div>
            );
            setConfirmation('')
            setValidate(error.response.data.resendLink === true ? validationMessage : error.response.data.message);

        });

    }

    const handleResendEmail = (e) => {
        e.preventDefault()
        const data = {
            "user": inputUser,
            "email": inputUser
        };

        addApi(data, pathResendConfirmationEmail).then((res) => {
            setConfirmation(res.data.message)
            setValidate('')
        });
    }


    return (
        <FormLogin>
            <div className='login-wrapper'>
                {confirmation && <div className={'confirmation-login'}>
                    <img src={emailResend} alt="Icono reenviar email" />
                    <p>{confirmation}</p>
                </div>}
                <div className='email-login'>
                    <label htmlFor='email'>Email / Usuario</label>
                    <Input id="email" type={"text"} onChange={(e) => setInputUser(e.target.value)} />
                </div>
                <div className='password-login'>
                    <label htmlFor='password'>Contraseña</label>
                    <Input id="password" type={showPassword} onChange={(e) => setInputPassword(e.target.value)} />
                    <div className={showPassword === 'password' ? 'eye-password' : 'closed-eye-password'} onClick={handleShowPassword}><img src={eye} alt="Ver contraseña" /></div>
                </div>
                {validate && <div className={'error-login'}>{validate}</div>}
                <div className='btn-login'>
                    <PrimaryButton name={"Aceptar"} handleClick={handleAcceptClick} />
                    <Link to="/register">
                        <SecondaryButton name={"Registrate"} />
                    </Link>
                </div>
                <p className='recover-password'>¿Has olvidado la contraseña? <Link to="/recover-password">Pincha aquí</Link></p>
            </div>
        </FormLogin>
    )
}
