import React, { useContext } from "react";
import iconadd from "../../../assets/iconadd.svg";
import iconedit from "../../../assets/iconedit.svg";
import { MyContext } from "../../MyProvider";
import ReactDOM from 'react-dom';


export const Modal = ({ children, show, close, editOrCreate }) => {

    const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    const { day, month, year } = useContext(MyContext);



    /**
     * Ventana Modal, que aparecera al dar click a añadir una meta en una fecha elegida del caledario
     * Esta ventana tendra un encabezado-icono-fecha-icono de cerrar ventana y el fondo en blanco al que añadiremos
     * otro componente
     */
    return ReactDOM.createPortal(
        <div>
            {show &&
                <div className="bg-block-main">
                    <div className="modal-wrapper">
                        <div className='modal-header'>
                            {editOrCreate === "CREATE" ?
                                <div className="icon-add"><img src={iconadd} alt="Add" /><p>Crear</p></div> :
                                <div className="icon-edit"><img src={iconedit} alt="Add" /><p>Editar</p></div>}
                            <p>{day} {months[month]} {year}</p>
                            <button className="close-modal-add" onClick={close}>X</button>
                        </div>
                        {children}
                    </div>
                </div>
            }
        </div>, document.getElementById('wrapper')
    )
}


const modalRoot = document.createElement('div');
modalRoot.setAttribute('id', 'wrapper');
document.body.appendChild(modalRoot);