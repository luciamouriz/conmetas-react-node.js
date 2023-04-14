import React, { useState } from 'react'
import { Header } from '../components/header/Header'
import { Input } from '../components/inputs/Input'
import { PrimaryButton } from '../components/buttons/PrimaryButton'
import { SecondaryButton } from '../components/buttons/SecondaryButton'
import imgLogin from "../assets/login.svg"
import { Link, Route, Routes, useNavigate  } from 'react-router-dom'
import { MyDay } from './MyDay'
import { Goals } from './Goals'

export const Login = () => {

 
    const [redirect, setRedirect] = useState(false);

    const navigate = useNavigate();

    const handleAcceptClick = () => {
      navigate(1);
    }
  
    const handleRegisterClick = () => {

    }
    return (
        <>
        
            <form className='login-wrapper'>
                <div className='email-login'>
                    <label>Email/Usuario</label>
                    <Input type={"text"} />
                </div>
                <div className='password-login'>
                    <label>Contraseña</label>
                    <Input type={"password"} />
                </div>
                <div className='buttons-login'>
                    <Link to="/calendar">
                        <PrimaryButton name={"Aceptar"} handleClick={handleAcceptClick} />
                    </Link>
                    <SecondaryButton name={"Registrate"} handleClick={handleRegisterClick} />
                </div>
                <p>¿Has olvidado la contraseña? <a href="">Pincha aquí</a></p>
                <img src={imgLogin} className='img-login' />
            </form>

        </>
    )
}
