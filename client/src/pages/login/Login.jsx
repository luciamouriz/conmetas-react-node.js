import { Input } from '../../components/inputs/Input'
import { PrimaryButton } from '../../components/buttons/PrimaryButton'
import { SecondaryButton } from '../../components/buttons/SecondaryButton'
import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { FormLogin } from './FormLogin'
import { pathLogin } from '../../generic'
import { addApi } from '../../data/addApi'

export const Login = () => {



    const [inputUser, setInputUser] = useState('');
    const [inputPassword, setInputPassword] = useState('');
    const [validate, setValidate] = useState('');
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
            if (userID) {
                localStorage.setItem('user_id', userID);
                localStorage.setItem('user_name', userUser);
                navigate("/calendar");
            }


        }).catch(error => {
            setValidate('Credenciales inválidas. Por favor, verifica tu usuario y contraseña.');
        });


    }


    return (
        <FormLogin>
            <div className='login-wrapper'>
                <div className='email-login'>
                    <label>Email/Usuario</label>
                    <Input type={"text"} onChange={(e) => setInputUser(e.target.value)} />
                </div>
                <div className='password-login'>
                    <label>Contraseña</label>
                    <Input type={"password"} onChange={(e) => setInputPassword(e.target.value)} />
                </div>
                <div className={validate && 'error-login'}>{validate}</div>
                <div className='btn-login'>
                    <PrimaryButton name={"Aceptar"} handleClick={handleAcceptClick} />
                    <Link to="/register">
                        <SecondaryButton name={"Registrate"} />
                    </Link>
                </div>
                <p className='recover-password'>¿Has olvidado la contraseña? <Link to="/password">Pincha aquí</Link></p>
            </div>
        </FormLogin>
    )
}
