import warning from "../../../assets/warning.svg"
import { SecondaryButton } from '../../buttons/SecondaryButton'
import { TertiaryButton } from '../../buttons/TertiaryButton';
import './modal-warning.scss';

export const ModalWarning = ({ handleDelete, close, children }) => {

    //Creamos un portal para poder añadirlo al DOM que hemos elegido en este caso wrapper, asi se añadira dentro de wrapper
    return (
        <div className="bg-block-main">
            <div className='modal-warning'>
                <div className='warning'>
                    <img src={warning} alt="Warning"/>
                    <p>¡ATENCIÓN!</p>
                </div>
                <div className='warning-text'>{children}</div>
                <div className='btn-modal-warning'>
                    <TertiaryButton name={"Aceptar"} handleClick={handleDelete} />
                    <SecondaryButton name={"Cancelar"} handleClick={close} />
                </div>
            </div>
        </div>
    )
}

