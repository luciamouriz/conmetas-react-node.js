import { Input } from '../../components/inputs/Input'
import { PrimaryButton } from '../../components/buttons/PrimaryButton'
import { SecondaryButton } from '../../components/buttons/SecondaryButton'
import { useState } from 'react'
import { addApi } from '../../data/addApi'
import { FormLogin } from './FormLogin'
import { Link } from 'react-router-dom'
import { dateString, pathUsers } from '../../generic'
import { validateEmail, validatePassword } from '../../validations'

export const Register = () => {


    const [inputUser, setInputUser] = useState('');
    const [inputEmail, setInputEmail] = useState('');
    const [inputName, setInputName] = useState('');
    const [inputSurname, setInputSurname] = useState('');
    const [inputPassword, setInputPassword] = useState('');
    const [inputRPassword, setInputRPassword] = useState('');
    const [validate, setValidate] = useState('');



    const validateInput = () => {
        if (!validateEmail(inputEmail)) {
            setValidate("Email inválido")
            return false
        } else if (inputName === '') {
            setValidate("Falta un nombre")
            return false
        } else if (!validatePassword(inputPassword)) {
            setValidate("La contraseña debe tener al menos 8 caracteres, una letra mayúscula y al menos un número")
            return false
        } else if (inputPassword !== inputRPassword) {
            setValidate("Las contraseñas no son las mismas")
        }

        return true
    }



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

        validateInput() &&
            addApi(data, pathUsers).catch((err) => {
                err.response.data.message === "errUser" && setValidate("Usuario no disponible")
                err.response.data.message === "errEmail" && setValidate("Email no disponible")
            })

    }


    return (
        <FormLogin>
            <div className='register-wrapper'>
                <div className='user-register'>
                    <label>Usuario <span>*</span></label>
                    <Input onChange={(e) => setInputUser(e.target.value)} />
                </div>
                <div className='email-register'>
                    <label>Email <span>*</span></label>
                    <Input onChange={(e) => setInputEmail(e.target.value)} />
                </div>
                <div className='name-register'>
                    <label>Nombre <span>*</span></label>
                    <Input onChange={(e) => setInputName(e.target.value)} />
                </div>
                <div className='surnames-register'>
                    <label>Apellidos</label>
                    <Input onChange={(e) => setInputSurname(e.target.value)} />
                </div>
                <div className='password-register'>
                    <label>Contraseña <span>*</span></label>
                    <Input type={"password"} onChange={(e) => setInputPassword(e.target.value)} />
                </div>
                <div className='rpassword-register'>
                    <label>Repite Contraseña <span>*</span></label>
                    <Input type={"password"} onChange={(e) => setInputRPassword(e.target.value)} />
                </div>
                <div className='privacy-register'>
                    <input type="checkbox" id="privacy" className='checkbox' />
                    <label htmlFor='privacy'>Acepto la  <Link to="/politica-privacidad">Política de Privacidad</Link>  y los <Link to="/politica-privacidad">Términos de Servicio</Link></label>
                </div>
                <div className='validate'>{validate}</div>
                <div className='btn-login'>
                    <PrimaryButton name={"Aceptar"} handleClick={handleAcceptClick} />
                    <Link to="/">
                        <SecondaryButton name={"<- Volver a Inicio de sesion"} />
                    </Link>
                </div>
            </div>
        </FormLogin>
    )
}
