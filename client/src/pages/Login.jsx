
import { Input } from '../components/inputs/Input'
import { PrimaryButton } from '../components/buttons/PrimaryButton'
import { SecondaryButton } from '../components/buttons/SecondaryButton'
import imgLogin from "../assets/register.svg"
import { Link, useNavigate } from 'react-router-dom'
import { GetUser } from '../components/data/GetUser'
import { useEffect, useState } from 'react'

export const Login = () => {

    const [inputUser, setInputUser] = useState('');
    const [inputPassword, setInputPassword] = useState('');

    const [dataUser, setDataUser] = useState('')
    const [dataPassword, setDataPassword] = useState('')
    const [clickAccept, setClickAccept] = useState(false)
    const navigate = useNavigate();

    useEffect(() => {
        
        inputUser && clickAccept && GetUser(inputUser).then(response => {
            setDataUser(response.data.user)
            setDataPassword(response.data.password)
        })/* .catch(error => {
            console.log("Error con " + error.data.user)
        }); */

    }, [inputUser]);

    const handlePassword = (value) => {
        setInputPassword(value);
    }

    const handleUser = (value) => {
        setInputUser(value);
    }


    const handleAcceptClick = (e) => {
        e.preventDefault()
        setClickAccept(true)
        if (dataUser && dataPassword == inputPassword) {
            navigate("/myday");
        }
    }



    return (
        <div className='grid-login'>
            <img src={imgLogin} className='img-login' />
            <form className='login-wrapper'>
                <p className='title-register'>Inicia sesión</p>
                <div className='email-login'>
                    <label>Email/Usuario</label>
                    <Input type={"text"} onChange={handleUser} />
                </div>
                <div className='password-login'>
                    <label>Contraseña</label>
                    <Input type={"password"} onChange={handlePassword} />
                </div>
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
