import React, { useContext } from "react";
import iconadd from "../../../assets/iconadd.svg";
import iconedit from "../../../assets/iconedit.svg";
import { MyContext } from "../../MyProvider";
import ReactDOM from 'react-dom';
import { months } from "../../../generic";
import { ButtonClose } from "../../buttons/ButtonClose";
import './modal.scss';

export const Modal = ({ children, show, close, editOrCreate, calendarMobile }) => {

    const { day, month, year } = useContext(MyContext);


    /**
     * Ventana Modal, que aparecera al dar click a añadir una meta en una fecha elegida del caledario
     * Esta ventana tendra un encabezado-icono-fecha-icono de cerrar ventana y el fondo en blanco al que añadiremos
     * otro componente
     */
    return (
        <>
            {show &&
                ReactDOM.createPortal(<div className="bg-block-main">
                    <div className="modal-wrapper">
                        <div className='header'>
                            {editOrCreate === "CREATE" ?
                                <div className="icon-add"><img src={iconadd} alt="Crear" /><p>Crear</p></div> :
                                <div className="icon-edit"><img src={iconedit} alt="Editar" /><p>Editar</p></div>}
                            {calendarMobile === undefined ? <p>{day} {months[month].substring(0, 3)} {year}</p> : <p>{day} {months[month]} {year}</p>}
                            <ButtonClose handleClick={close} />
                        </div>
                        {children}
                    </div>
                </div>, document.getElementById("wrapper"))
            }
        </>
    )
}


