import React, { useState } from 'react'
import { FormLogin } from './FormLogin'
import { Input } from '../../components/inputs/Input'
import { PrimaryButton } from '../../components/buttons/PrimaryButton'
import { SecondaryButton } from '../../components/buttons/SecondaryButton'
import { Link } from 'react-router-dom'

export const RecoverPassword = () => {

    const [inputPassword, setInputPassword] = useState('');

    const handlePassword = (value) => {
        setInputPassword(value);
    }


    return (
        <FormLogin>
            <div className='recover-password-wrapper'>
                <div className='email-password'>
                    <label>Email o nombre de usuario</label>
                    <Input type={"text"} onChange={handlePassword} />
                </div>
                <div className='buttons-password'>
                    <PrimaryButton name={"Restablecer contraseña"} />
                    <Link to="/">
                        <SecondaryButton name={"Volver"} />
                    </Link>
                </div>
            </div>
        </FormLogin>
    )
}
