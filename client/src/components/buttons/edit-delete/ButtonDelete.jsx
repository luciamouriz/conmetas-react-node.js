import imgdelete from "../../../assets/delete.svg";
import { DeleteOneGoal } from "../../data/DeleteOneGoal";
import axios from 'axios';
import { useEffect, useState } from 'react';
import { ModalDelete } from "../../modals/modal-delete/ModalDelete";

export const ButtonDelete = ({ idGoal }) => {

    const [shortGoals, setShortGoals] = useState([]);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        axios.get('http://localhost:5000/api/short-goals')
            .then(response => setShortGoals(response.data));
    }, []);

    const relatedShortGoals = shortGoals.filter(meta => idGoal.id === meta.ref_long_goals);

    const handleDeleteGoal = () => {
        if (idGoal.classname === "long-goals") {
            setShowModal(true)
        } else {
            DeleteOneGoal(idGoal.id, idGoal.classname, relatedShortGoals)
        }
    }

    const handleCloseModal = () => {
        setShowModal(false)
    }


    return (
        <div onMouseLeave={(e) => e.preventDefault}>
            {showModal && <ModalDelete idGoal={idGoal} shortGoals={relatedShortGoals} close={handleCloseModal} />}
            <button onClick={handleDeleteGoal} className='button-delete'>
                <img src={imgdelete} />
                <span>Borrar</span>
            </button>
        </div>

    )
}

const modalRoot = document.createElement('div');
modalRoot.setAttribute('id', 'wrapper');
document.body.appendChild(modalRoot);