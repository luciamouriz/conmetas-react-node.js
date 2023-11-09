import axios from "../../../axios";

export const ButtonSignOff = () => {

    const handleSignOff = () => {
        localStorage.clear();
        axios.get('/logout');
        location.href = '/';
    }

    return (
        <button className='button-sign-off' onClick={handleSignOff}>Cerrar Sesion</button>
    )
}
