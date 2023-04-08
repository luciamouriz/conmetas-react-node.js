import React from 'react'

export const ButtonCancelDelete = ({ close, activeOnMouseLeave }) => {

    //Cuando hagamos click en Cancelar se cerrara el ModalDelete y la caja de botones editar y eliminar
    const closeAll = () => {
        close()
        activeOnMouseLeave()
    }

    return (
        <button onClick={closeAll} className='btn-cancel-delete'>Cancelar</button>
    )
}
