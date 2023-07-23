import imgdelete from "../../../assets/delete.svg";
import { useState } from 'react';
import { ModalDelete } from "../../modals/modal-delete/ModalDelete";
import ReactDOM from 'react-dom';
import { deleteOneGoal } from "../../../data/deleteOneGoal";
import { pathActivities, pathLongGoal } from "../../../generic";

export const ButtonDelete = ({ idGoal, activeOnMouseLeave }) => {


    const [showModal, setShowModal] = useState(false);


    const handleDeleteGoal = () => {
        if (idGoal.url === pathLongGoal) {
            setShowModal(true)
        } else {
            deleteOneGoal(idGoal.id, idGoal.url)

        }
    }

    const handleCloseModal = () => {
        setShowModal(false)
    }

    return (
        <>
            {showModal && ReactDOM.createPortal(
                <ModalDelete idGoal={idGoal} close={handleCloseModal} activeOnMouseLeave={activeOnMouseLeave} />
                , document.getElementById('wrapper'))}
            <button onClick={handleDeleteGoal} className='button-delete'>
                <img src={imgdelete} />
                <span>Borrar</span>
            </button>
        </>

    )
}


