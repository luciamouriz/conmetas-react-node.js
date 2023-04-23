import { Input } from '../../components/inputs/Input'
import { PrimaryButton } from '../../components/buttons/PrimaryButton'
import { SecondaryButton } from '../../components/buttons/SecondaryButton'
import imgLogin from "../../assets/register.svg"
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { addApi } from '../../data/addApi'

export const Register = () => {


    const [inputUser, setInputUser] = useState('');
    const [inputEmail, setInputEmail] = useState('');
    const [inputName, setInputName] = useState('');
    const [inputSurname, setInputSurname] = useState('');
    const [inputPassword, setInputPassword] = useState('');


    const handleEmail = (value) => {
        setInputEmail(value);
    }

    const handleUser = (value) => {
        setInputUser(value);
    }

    const handleName = (value) => {
        setInputName(value);
    }

    const handleSurname = (value) => {
        setInputSurname(value);
    }

    const handlePassword = (value) => {
        setInputPassword(value);
    }

    const handleAcceptClick = () => {
        const data = {

            "user": inputUser,
            "email": inputEmail,
            "name": inputName,
            "surname": inputSurname,
            "password": inputPassword

        };

        addApi(data,"users");
    }


    return (
        <div className='grid-login'>
            <img src={imgLogin} className='img-login' />
            <form className='register-wrapper'>
                <p className='title-login'>Crea tu cuenta</p>
                <div className='user-register'>
                    <label>Usuario</label>
                    <Input type={"text"} onChange={handleUser} />
                </div>
                <div className='email-register'>
                    <label>Email</label>
                    <Input type={"text"} onChange={handleEmail} />
                </div>
                <div className='name-register'>
                    <label>Nombre</label>
                    <Input type={"text"} onChange={handleName} />
                </div>
                <div className='surnames-register'>
                    <label>Apellidos</label>
                    <Input type={"text"} onChange={handleSurname} />
                </div>
                <div className='password-register'>
                    <label>Contraseña</label>
                    <Input type={"password"} onChange={handlePassword} />
                </div>
                <div className='rpassword-register'>
                    <label>Repite Contraseña</label>
                    <Input type={"password"} />
                </div>
                <div className='privacy-register'>
                    <input type="checkbox" id="privacy" className='checkbox' />
                    <label htmlFor='privacy'>Acepto la  Política de Privacidad  y los  Términos de Servicio</label>
                </div>
                <div className='buttons-login'>
                    <PrimaryButton name={"Aceptar"} handleClick={handleAcceptClick} />
                    <Link to="/">
                        <SecondaryButton name={"Inicia sesión"} />
                    </Link>
                </div>


            </form>
            <div className='cube'></div>
        </div>
    )
}
