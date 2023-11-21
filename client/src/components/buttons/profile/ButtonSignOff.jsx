import axios from "../../../axios";
import './buttons-profile.scss';

export const ButtonSignOff = ({close}) => {

    const handleSignOff = () => {
        localStorage.clear();
        axios.get('/logout');
        location.href = '/';
        close()
    }

    return (
        <button className='button-sign-off' onClick={handleSignOff}>Cerrar Sesion</button>
    )
}
