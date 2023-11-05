import { Input } from '../../components/inputs/Input'
import { PrimaryButton } from '../../components/buttons/PrimaryButton'
import { SecondaryButton } from '../../components/buttons/SecondaryButton'
import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { FormLogin } from './FormLogin'
import { pathLogin, pathResendConfirmationEmail } from '../../generic'
import { addApi } from '../../data/addApi'
import Cookies from 'js-cookie';
import { Footer } from '../../components/footer/Footer'

export const Login = () => {



    const [inputUser, setInputUser] = useState('');
    const [inputPassword, setInputPassword] = useState('');
    const [validate, setValidate] = useState('');
    const [confirmation, setConfirmation] = useState('');

    const navigate = useNavigate();


    useEffect(() => {
        if (localStorage.getItem('user_id')) location.href = "/calendar"
    }, []);


    /* const handlePassword = () => {
        setInputPassword(value);
        value == '' && setValidation('')
    }

    const handleUser = () => {
        setInputUser(value);
        value == '' && setValidation('')
    } */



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
            const token = response.data.token;
            if (userID) {
                localStorage.setItem('user_id', userID);
                localStorage.setItem('user_name', userUser);
                localStorage.setItem('token', token);
                navigate("/myday");
            }
            
        


        }).catch(error => {

            const validationMessage = (
                <>
                    <p>Correo electrónico no verificado.</p>
                    <button className="btn-resend-email" onClick={handleResendEmail}>Haz clic aquí para reenviar el correo de confirmación si no te a llegado.</button>
                </>
            );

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
                {confirmation && <div className={'confirmation-login'}>{confirmation}</div>}
                <div className='email-login'>
                    <label>Email/Usuario</label>
                    <Input type={"text"} onChange={(e) => setInputUser(e.target.value)} />
                </div>
                <div className='password-login'>
                    <label>Contraseña</label>
                    <Input type={"password"} onChange={(e) => setInputPassword(e.target.value)} />
                </div>
                {validate && <div className={'error-login'}>{validate}</div>}
                <div className='btn-login'>
                    <PrimaryButton name={"Aceptar"} handleClick={handleAcceptClick} />
                    <Link to="/register">
                        <SecondaryButton name={"Registrate"} />
                    </Link>
                </div>
                <p className='recover-password'>¿Has olvidado la contraseña? <Link to="/password">Pincha aquí</Link></p>
                <Footer />
            </div>

        </FormLogin>
    )
}
