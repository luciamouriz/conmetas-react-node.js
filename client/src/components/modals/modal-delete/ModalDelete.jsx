import axios from '../../../axios';
import React, { useEffect, useState } from 'react'
import { ButtonAcceptDelete } from '../../buttons/edit-delete/ButtonAcceptDelete';
import { ButtonCancelDelete } from '../../buttons/edit-delete/ButtonCancelDelete';
import { deleteOneGoal } from '../../../data/deleteOneGoal';
import warning from "../../../assets/warning.png"
import { pathActivities, pathShortGoal, pathUpload } from '../../../generic';
import { deleteApi } from '../../../data/deleteApi';
import { getApi } from '../../../data/getApi';


export const ModalDelete = ({ idGoal, close, children }) => {


    const [shortGoals, setShortGoals] = useState([]);


    useEffect(() => {
        axios.get(pathShortGoal)
            .then(response => setShortGoals(response.data));
    }, []);

    const relatedShortGoals = shortGoals.filter(meta => idGoal.id === meta.ref_long_goals);

    const handleDelete = () => {
        deleteOneGoal(idGoal.id, idGoal.url, relatedShortGoals)
        getApi(idGoal.id, pathActivities).then((response) => {
            console.log(response.data)
            response.data.map((activity) => {
                console.log(activity)
                deleteApi(pathActivities, activity._id)
                deleteApi(pathUpload, activity.ref_file)
            })

        })
        close();//Cerramos modal despues de dar aceptar y borrar
       
    }

    //Creamos un portal para poder añadirlo al DOM que hemos elegido en este caso wrapper, asi se añadira dentro de wrapper
    return (
        <div className="bg-block-main">
            <div className='modal-delete'>
                <div className='warning-modal-delete'>
                    <img src={warning} />
                    <p>¡ATENCIÓN!</p>
                    {children}
                </div>
                <div className='buttons-modal-delete'>
                    <ButtonAcceptDelete click={handleDelete} />
                    <ButtonCancelDelete close={close} />
                </div>
            </div>
        </div>
    )
}

