import axios from '../../../axios';
import React, { useEffect, useState } from 'react'
import { ButtonAcceptDelete } from '../../buttons/edit-delete/ButtonAcceptDelete';
import { ButtonCancelDelete } from '../../buttons/edit-delete/ButtonCancelDelete';
import { deleteOneGoal } from '../../../data/deleteOneGoal';
import warning from "../../../assets/warning.png"
import { pathActivities, pathActivitiesRef_Goal, pathShortGoal } from '../../../generic';
import { deleteApi } from '../../../data/deleteApi';


export const ModalDelete = ({ idGoal, close, activeOnMouseLeave }) => {


    const [shortGoals, setShortGoals] = useState([]);


    useEffect(() => {
        axios.get(pathShortGoal)
            .then(response => setShortGoals(response.data));
    }, []);

    const relatedShortGoals = shortGoals.filter(meta => idGoal.id === meta.ref_long_goals);

    const handleDelete = () => {
        deleteOneGoal(idGoal.id, idGoal.url, relatedShortGoals)
        deleteApi(pathActivitiesRef_Goal, idGoal.id)
        close();//Cerramos modal despues de dar aceptar y borrar
        activeOnMouseLeave() //activamos el mouseleave para quitar los botones
    }

    //Creamos un portal para poder añadirlo al DOM que hemos elegido en este caso wrapper, asi se añadira dentro de wrapper
    return (
        <div className="bg-block-delete">
            <div className='modal-delete'>
                <div className='warning-modal-delete'>
                    <img src={warning} />
                    <p>¡ATENCIÓN!</p>
                    <p>Se <b>eliminara todas las metas a corto plazo </b> dependientes de esta meta final. <br />¿Esta seguro de que quiere continuar?</p>
                </div>
                <div className='buttons-modal-delete'>
                    <ButtonAcceptDelete click={handleDelete} />
                    <ButtonCancelDelete close={close} activeOnMouseLeave={activeOnMouseLeave} />
                </div>
            </div>
        </div>
    )
}

