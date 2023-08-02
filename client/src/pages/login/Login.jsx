import { Input } from '../../components/inputs/Input'
import { PrimaryButton } from '../../components/buttons/PrimaryButton'
import { SecondaryButton } from '../../components/buttons/SecondaryButton'
import { Link, useNavigate } from 'react-router-dom'
import { getApi } from '../../data/getApi'
import { useEffect, useState } from 'react'
import { UILogin } from './UILogin'
import { pathLogin, pathUserEmail, pathUsers, pathUsersUser } from '../../generic'
import { addApi } from '../../data/addApi'

export const Login = () => {



    const [inputUser, setInputUser] = useState('');
    const [inputPassword, setInputPassword] = useState('');
    const [validation, setValidation] = useState('');
    const navigate = useNavigate();


    useEffect(() => {
        if (localStorage.getItem('user_id')) location.href = "/calendar"
    }, []);


    /* const handlePassword = () => {
        setInputPassword(value);
        value == '' && setValidation('')
    }

    const handleUser = () => {
        setInputUser(value);
        value == '' && setValidation('')
    } */



    const handleAcceptClick = (e) => {
        e.preventDefault()
        const data = {

            "user": inputUser,
            "password": inputPassword
        };

        addApi(data, pathLogin).then((response) => {
            const userID = response.data.id
            if (userID) {
                localStorage.setItem('user_id', userID);
                localStorage.setItem('user_name', inputUser);
                navigate("/calendar");
            }


        }).catch(error => {
            setValidation('Credenciales inválidas. Por favor, verifica tu usuario y contraseña.');
        });
        /* inputUser && getApi(inputUser, pathUsersUser).then((response) => {
            const user = response.data[0].user;
            const password = response.data[0].password;
            
            if (user && password == inputPassword) {
                localStorage.setItem('user_id', response.data[0]._id);
                localStorage.setItem('user_name', user);
                navigate("/calendar");
            } else {
                setValidation("Contraseña incorrecta")
            }

        }).catch(error => {
            inputUser && getApi(inputUser, pathUserEmail).then((response) => {
                const email = response.data[0].email;
                const password = response.data[0].password;

                if (email && password == inputPassword) {
                    localStorage.setItem('user_id', response.data[0]._id);
                    localStorage.setItem('user_name', response.data[0].user);
                    navigate("/calendar");
                } else {
                    setValidation("Contraseña incorrecta")
                }

            }).catch(error2 => {
                //Si no existe ese usuario
                setValidation("> El usuario o contraseña son incorrectos")

            });

        }); */

    }


    return (
        <UILogin title="Inicio de sesión">
            <div className='email-login'>
                <label>Email/Usuario</label>
                <Input type={"text"} onChange={(e) => setInputUser(e.target.value)} />
            </div>
            <div className='password-login'>
                <label>Contraseña</label>
                <Input type={"password"} onChange={(e) => setInputPassword(e.target.value)} />
            </div>
            <div className='error-login'>{validation}</div>
            <div className='buttons-login'>
                <PrimaryButton name={"Aceptar"} handleClick={handleAcceptClick} />
                <Link to="/register">
                    <SecondaryButton name={"Registrate"} />
                </Link>
            </div>
            <p>¿Has olvidado la contraseña? <Link to="/password">Pincha aquí</Link></p>
        </UILogin>
    )
}
