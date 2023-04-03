import React from 'react'
import ReactDOM from 'react-dom';
import { ButtonAcceptDelete } from '../../buttons/edit-delete/ButtonAcceptDelete';
import { ButtonCancelDelete } from '../../buttons/edit-delete/ButtonCancelDelete';
import { DeleteOneGoal } from '../../data/DeleteOneGoal';
export const ModalDelete = ({ idGoal, shortGoals, close }) => {

    const handleDelete = () => {
        DeleteOneGoal(idGoal.id, idGoal.classname, shortGoals)
        close();
    }

    return ReactDOM.createPortal(
        <div className='modal-delete'>
            <p>Se eliminara todas las metas a corto plazo dependientes de esta meta final, ¿Esta seguro de que quiere continuar?</p>
            <ButtonAcceptDelete click={handleDelete}/>
            <ButtonCancelDelete close={close}/>
        </div>,
        document.getElementById('wrapper')
    )
}
