import React, { useContext, useEffect, useState } from "react";
import iconadd from "../../assets/add.svg";
import { MyContext } from "../MyProvider";
export const Modal = ({ children, show, close }) => {

    const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    const { day, month, year } = useContext(MyContext);

    

    /**
     * Ventana Modal, que aparecera al dar click a añadir una meta en una fecha elegida del caledario
     * Esta ventana tendra un encabezado-icono-fecha-icono de cerrar ventana y el fondo en blanco al que añadiremos
     * otro componente
     */
    return (
        <React.Fragment>
            {show &&
                <>
                    <div onClick={close} className="bg-block"></div>
                    <div className="modal-wrapper">
                        <div className='modal-header'>
                            <div className="icon-add"><img src={iconadd} alt="Add" /><p>Crear</p></div>
                            <p>{day} {months[month]} {year}</p>
                            <button className="close-modal-add" onClick={close}>X</button>
                        </div>
                        {children}
                    </div>
                </>}
        </React.Fragment>
    )
}
