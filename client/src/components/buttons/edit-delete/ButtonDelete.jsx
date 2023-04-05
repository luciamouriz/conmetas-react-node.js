import imgdelete from "../../../assets/delete.svg";
import { DeleteOneGoal } from "../../data/DeleteOneGoal";
import { useState } from 'react';
import { ModalDelete } from "../../modals/modal-delete/ModalDelete";

export const ButtonDelete = ({ idGoal, activeOnMouseLeave }) => {


    const [showModal, setShowModal] = useState(false);


    const handleDeleteGoal = () => {
        if (idGoal.classname === "long-goals") {
            setShowModal(true)
        } else {
            DeleteOneGoal(idGoal.id, idGoal.classname)
        }
    }

    const handleCloseModal = () => {
        setShowModal(false)
    }

    return (
        <>
            {showModal && <ModalDelete idGoal={idGoal} close={handleCloseModal} activeOnMouseLeave={activeOnMouseLeave} />}
            <button onClick={handleDeleteGoal} className='button-delete'>
                <img src={imgdelete} />
                <span>Borrar</span>
            </button>
        </>

    )
}

