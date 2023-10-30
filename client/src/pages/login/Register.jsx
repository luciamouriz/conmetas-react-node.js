import { Input } from '../../components/inputs/Input'
import { PrimaryButton } from '../../components/buttons/PrimaryButton'
import { SecondaryButton } from '../../components/buttons/SecondaryButton'
import { useState } from 'react'
import { addApi } from '../../data/addApi'
import { FormLogin } from './FormLogin'
import { Link } from 'react-router-dom'
import { dateString, pathUsers, phraseMotivational } from '../../generic'
import { validateEmail, validatePassword } from '../../validations'
import success from "../../assets/success.svg"

export const Register = () => {


    const [inputUser, setInputUser] = useState('');
    const [inputEmail, setInputEmail] = useState('');
    const [inputName, setInputName] = useState('');
    const [inputSurname, setInputSurname] = useState('');
    const [inputPassword, setInputPassword] = useState('');
    const [inputRPassword, setInputRPassword] = useState('');
    const [isChecked, setIsChecked] = useState(false);
    const [validate, setValidate] = useState('');
    const [successRegister, setSuccessRegister] = useState(false);


    const validateInput = () => {
        if (!validateEmail(inputEmail)) {
            setValidate("Email inválido.")
            return false
        } else if (inputName === '') {
            setValidate("*Falta el nombre.")
            return false
        } else if (!validatePassword(inputPassword)) {
            setValidate("La contraseña debe tener al menos 8 caracteres, una letra mayúscula y al menos un número.")
            return false
        } else if (inputPassword !== inputRPassword) {
            setValidate("Las contraseñas no son iguales.")
            return false
        } else if (isChecked === false) {
            setValidate("Tienes que aceptar la Política de Privacidad y Términos de Servicio")
            return false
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
            "date": dateString,
            "ref_links": '',
            "ref_img": '',
            "ref_panel": '',
            "phrase_motivational": phraseMotivational
        };

        validateInput() &&
            addApi(data, pathUsers).then(() => {
                setSuccessRegister(true)
                setInputUser('')
                setInputPassword('')
                setInputSurname('')
                setInputName('')
                setInputEmail('')
                setInputRPassword('')
                setValidate('')
            }).catch((err) => {
                err.response.data.message === "errUser" && setValidate("Ese nombre de usuario ya esta en uso.")
                err.response.data.message === "errEmail" && setValidate("Ese email ya esta en uso.")
            })

    }


    return (
        <FormLogin>
            <div className='register-wrapper'>
                {successRegister &&
                    <div className='success-register'>
                        <img src={success} />
                        <p>El usuario ha sido registrado correctamente. Ya puede <Link to="/">iniciar sesión</Link></p>
                    </div>}
                <div className='user-register'>
                    <label>Usuario <span>*</span></label>
                    <Input value={inputUser} onChange={(e) => setInputUser(e.target.value)} />
                </div>
                <div className='email-register'>
                    <label>Email <span>*</span></label>
                    <Input value={inputEmail} onChange={(e) => setInputEmail(e.target.value)} />
                </div>
                <div className='name-register'>
                    <label>Nombre <span>*</span></label>
                    <Input value={inputName} onChange={(e) => setInputName(e.target.value)} />
                </div>
                <div className='surnames-register'>
                    <label>Apellidos</label>
                    <Input value={inputSurname} onChange={(e) => setInputSurname(e.target.value)} />
                </div>
                <div className='password-register'>
                    <label>Contraseña <span>*</span></label>
                    <Input value={inputPassword} type={"password"} onChange={(e) => setInputPassword(e.target.value)} />
                </div>
                <div className='rpassword-register'>
                    <label>Repite Contraseña <span>*</span></label>
                    <Input value={inputRPassword} type={"password"} onChange={(e) => setInputRPassword(e.target.value)} />
                </div>
                <div className='privacy-register'>
                    <input type="checkbox" id="privacy" className='checkbox' checked={isChecked} onChange={(e) => setIsChecked(!isChecked)} />
                    <label htmlFor='privacy'>Acepto la  <Link to="/politica-privacidad">Política de Privacidad</Link>  y los <Link to="/politica-privacidad">Términos de Servicio</Link></label>
                </div>
                <div className={validate && 'error-login'}>{validate}</div>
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
