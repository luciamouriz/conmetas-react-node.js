import imgdelete from "../../../assets/delete.svg";
import { useState } from 'react';
import { ModalDelete } from "../../modals/modal-delete/ModalDelete";
import ReactDOM from 'react-dom';

export const ButtonDeleteGoal = ({ idGoal }) => {


    const [showModal, setShowModal] = useState(false);


    const handleDeleteGoal = () => {
        setShowModal(true)
    }

    const handleCloseModal = () => {
        setShowModal(false)
    }

    return (
        <>
            {showModal && ReactDOM.createPortal(
                <ModalDelete idGoal={idGoal} close={handleCloseModal}>
                    {idGoal.url === 'long-goals' && <p className="warning-p">¿Estas seguro de que desea eliminar esta meta a largo plazo? <br/>  Se <b>eliminaran todas las metas a corto plazo </b> dependientes de esta meta final y sus <b>actividades</b>.</p>}
                    {idGoal.url === 'short-goals' && <p>¿Estas seguro de que desea eliminar esta meta a corto plazo? <br/> Se eliminaran tambien las <b>actividades</b> que estuvieran vinculadas a esta.</p>}
                </ModalDelete>
                , document.getElementById('wrapper'))}
            <button onClick={handleDeleteGoal} className='btn-delete-goal'>
                <img src={imgdelete} />
            </button>
        </>

    )
}


