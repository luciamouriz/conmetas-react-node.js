import React from 'react'
import { Header } from '../components/header/Header'
import { Input } from '../components/inputs/Input'
import { PrimaryButton } from '../components/buttons/PrimaryButton'
import { SecondaryButton } from '../components/buttons/SecondaryButton'

export const Login = () => {



    return (
        <>
            <Header />
            <form className='login-wrapper'>
                <label>Email/Usuario</label>
                <Input />
                <label>Contraseña</label>
                <Input />
                <div className='buttons-login'>
                    <PrimaryButton name={"Aceptar"} />
                    <SecondaryButton name={"Registrate"} />
                </div>

            </form>

        </>
    )
}
