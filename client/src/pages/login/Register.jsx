import { Input } from '../../components/inputs/Input'
import { PrimaryButton } from '../../components/buttons/PrimaryButton'
import { SecondaryButton } from '../../components/buttons/SecondaryButton'
import { useState } from 'react'
import { addApi } from '../../data/addApi'
import { UILogin } from './UILogin'
import { Link } from 'react-router-dom'
import { dateString, pathUsers } from '../../generic'

export const Register = () => {


    const [inputUser, setInputUser] = useState('');
    const [inputEmail, setInputEmail] = useState('');
    const [inputName, setInputName] = useState('');
    const [inputSurname, setInputSurname] = useState('');
    const [inputPassword, setInputPassword] = useState('');


    const handleAcceptClick = (e) => {
        e.preventDefault()
        const data = {

            "user": inputUser,
            "email": inputEmail,
            "name": inputName,
            "surname": inputSurname,
            "password": inputPassword,
            "date": dateString
        };
        
        addApi(data, pathUsers);
    }


    return (
        <UILogin title="Crear una cuenta">
            <div className='user-register'>
                <label>Usuario</label>
                <Input onChange={(e) => setInputUser(e.target.value)} />
            </div>
            <div className='email-register'>
                <label>Email</label>
                <Input onChange={(e) => setInputEmail(e.target.value)} />
            </div>
            <div className='name-register'>
                <label>Nombre</label>
                <Input onChange={(e) => setInputName(e.target.value)} />
            </div>
            <div className='surnames-register'>
                <label>Apellidos</label>
                <Input onChange={(e) => setInputSurname(e.target.value)} />
            </div>
            <div className='password-register'>
                <label>Contraseña</label>
                <Input type={"password"} onChange={(e) => setInputPassword(e.target.value)} />
            </div>
            <div className='rpassword-register'>
                <label>Repite Contraseña</label>
                <Input type={"password"} />
            </div>
            <div className='privacy-register'>
                <input type="checkbox" id="privacy" className='checkbox' />
                <label htmlFor='privacy'>Acepto la  Política de Privacidad  y los   <br /> Términos de Servicio</label>
            </div>
            <div className='buttons-login'>
                <PrimaryButton name={"Aceptar"} handleClick={handleAcceptClick} />
                <Link to="/">
                    <SecondaryButton name={"Inicia sesión"} />
                </Link>
            </div>
        </UILogin>
    )
}
