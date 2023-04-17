
import { Input } from '../components/inputs/Input'
import { PrimaryButton } from '../components/buttons/PrimaryButton'
import { SecondaryButton } from '../components/buttons/SecondaryButton'
import imgLogin from "../assets/register.svg"
import { Link, useNavigate } from 'react-router-dom'
import { getApi } from '../data/getApi'
import { useState } from 'react'
import { useContext } from 'react';
import { UserContext } from '../components/UserContext';

export const Login = () => {

    const [inputUser, setInputUser] = useState('');
    const [inputPassword, setInputPassword] = useState('');
    const [validation, setValidation] = useState('');
    const navigate = useNavigate();
    const { setUserName, setUserID } = useContext(UserContext);


    const handlePassword = (value) => {
        setInputPassword(value);
        value == '' && setValidation('')
    }

    const handleUser = (value) => {
        setInputUser(value);
        value == '' && setValidation('')
    }


    const handleAcceptClick = (e) => {
        e.preventDefault();
        inputUser && getApi(inputUser, "users").then(response => {
            const user = response.data.user;
            const password = response.data.password;
            if (user && password == inputPassword) {
                setUserName(user);
                setUserID(response.data._id);
                navigate("/myday");
            } else {
                setValidation("Contraseña incorrecta")
            }

        }).catch(error => {
            //Si no existe ese usuario
            setValidation("> El usuario o contraseña son incorrectos")
        });

    }


    return (
        <div className='grid-login'>
            <img src={imgLogin} className='img-login' />
            <form className='login-wrapper'>
                <p className='title-login'>Inicia sesión</p>
                <div className='email-login'>
                    <label>Email/Usuario</label>
                    <Input type={"text"} onChange={handleUser} />
                </div>
                <div className='password-login'>
                    <label>Contraseña</label>
                    <Input type={"password"} onChange={handlePassword} />
                </div>
                <div className='error-login'>{validation}</div>
                <div className='buttons-login'>
                    <PrimaryButton name={"Aceptar"} handleClick={handleAcceptClick} />
                    <Link to="/register">
                        <SecondaryButton name={"Registrate"} />
                    </Link>
                </div>
                <p>¿Has olvidado la contraseña? <a href="">Pincha aquí</a></p>
            </form >
            <div className='cube'></div>
        </div >
    )
}
