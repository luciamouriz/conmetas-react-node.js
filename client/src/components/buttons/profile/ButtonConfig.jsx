import { Link } from "react-router-dom"
import './buttons-profile.scss';

export const ButtonConfig = ({ close }) => {

    return (
        <Link className='button-config' to="/profile" onClick={close}>Configuración</Link>
    )
}
