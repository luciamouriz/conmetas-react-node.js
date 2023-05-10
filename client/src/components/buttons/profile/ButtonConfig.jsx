import React, { useState } from 'react'
import { ModalConfig } from '../../modals/modal-config/ModalConfig'

export const ButtonConfig = () => {

    const [showComponent, setshowComponent] = useState(false);

    /* Cerramos la ventana Modal*/
    const handleClickClose = () => {
        setshowComponent(false);
    }

    /*Nos aparece la ventana de Modal*/
    const handleClickAdd = event => {
      /*   setshowComponent(true) */
      location.href = "/profile"
    }

    return (
        <>
            <button className='button-config' onClick={handleClickAdd}>Configuración</button>
            <ModalConfig showComponent={showComponent} close={handleClickClose}/>
        </>
    )
}
