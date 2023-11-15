import { Link } from "react-router-dom"

export const ButtonConfig = ({ close }) => {

    return (
        <Link className='button-config' to="/profile" onClick={close}>Configuración</Link>
    )
}
