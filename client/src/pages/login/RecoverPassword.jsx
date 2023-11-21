import React, { useState } from 'react'
import { FormLogin } from './FormLogin'
import { Input } from '../../components/inputs/Input'
import { PrimaryButton } from '../../components/buttons/PrimaryButton'
import { SecondaryButton } from '../../components/buttons/SecondaryButton'
import { Link } from 'react-router-dom'
import { pathRecoverPassword } from '../../generic'
import { addApi } from '../../data/addApi'
import './login.scss';

export const RecoverPassword = () => {

    const [inputEmailOrUser, setInputEmailOrUser] = useState('');
    const [confirmation, setConfirmation] = useState('');

    const handleRecoverPassword = (e) => {
        e.preventDefault()
        const data = {
            "user": inputEmailOrUser,
            "email": inputEmailOrUser
        };

        addApi(data, pathRecoverPassword).then((res) => {
            setConfirmation(res.data.message)
 
        });
    }


    return (
        <FormLogin>
            <div className='recover-password-wrapper'>
                {confirmation && <div className={'confirmation-login'}>{confirmation}</div>}
                <div className='email-recover'>
                    <label htmlFor='email'>Email o nombre de usuario</label>
                    <Input id="email" type={"text"} onChange={(e) => setInputEmailOrUser(e.target.value)} />
                </div>
                <div className='btn-login'>
                    <PrimaryButton name={"Restablecer contraseña"} handleClick={handleRecoverPassword} />
                    <Link to="/">
                        <SecondaryButton name={"Volver a inicio sesión"} />
                    </Link>
                </div>
            </div>
        </FormLogin>
    )
}
