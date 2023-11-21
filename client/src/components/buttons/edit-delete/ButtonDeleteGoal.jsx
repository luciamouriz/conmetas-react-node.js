import imgdelete from "../../../assets/delete.svg";
import { ModalWarning } from "../../modals/modal-warning/ModalWarning";
import ReactDOM from 'react-dom';
import { pathActivities, pathShortGoal, pathUpload } from '../../../generic';
import { deleteApi } from '../../../data/deleteApi';
import { getApi } from '../../../data/getApi';
import axios from '../../../axios';
import React, { useEffect, useState } from 'react'
import { deleteOneGoal } from '../../../data/deleteOneGoal';
import './button-edit-delete-goal.scss';

export const ButtonDeleteGoal = ({ idGoal }) => {


    const [showModal, setShowModal] = useState(false);
    const [shortGoals, setShortGoals] = useState([]);


    const handleCloseModal = () => {
        setShowModal(false)
    }

    useEffect(() => {
        axios.get(pathShortGoal)
            .then(response => setShortGoals(response.data));
    }, []);

    const relatedShortGoals = shortGoals.filter(meta => idGoal.id === meta.ref_long_goals);

    const handleDelete = () => {
        deleteOneGoal(idGoal.id, idGoal.url, relatedShortGoals)
        getApi(idGoal.id, pathActivities).then((response) => {
            response.data.map((activity) => {
                console.log(activity)
                deleteApi(pathActivities, activity._id)
                activity.ref_file && deleteApi(pathUpload, activity.ref_file)
            })

        })

        setShowModal(false);//Cerramos modal despues de dar aceptar y borrar
    }

    return (
        <>
            {showModal && ReactDOM.createPortal(
                <ModalWarning handleDelete={handleDelete} close={handleCloseModal}>
                    {idGoal.url === 'long-goals' && <p className="warning-p">¿Estas seguro de que desea eliminar esta meta a largo plazo? <br /><br />  Se <b>eliminaran todas las metas a corto plazo </b> dependientes de esta meta final y sus <b>actividades</b>.</p>}
                    {idGoal.url === 'short-goals' && <p>¿Estas seguro de que desea eliminar esta meta a corto plazo? <br /><br /> Se eliminaran tambien las <b>actividades</b> que estuvieran vinculadas a esta.</p>}
                </ModalWarning>
                , document.getElementById('wrapper'))}
            <button onClick={(e) => setShowModal(true)} className='btn-delete-goal'>
                <img src={imgdelete} alt="Borrar"/>
            </button>
        </>

    )
}


