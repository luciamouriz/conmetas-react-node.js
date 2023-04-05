import axios from 'axios';
import React, { useEffect, useState } from 'react'
import ReactDOM from 'react-dom';
import { ButtonAcceptDelete } from '../../buttons/edit-delete/ButtonAcceptDelete';
import { ButtonCancelDelete } from '../../buttons/edit-delete/ButtonCancelDelete';
import { DeleteOneGoal } from '../../data/DeleteOneGoal';
import warning from "../../../assets/warning.png"


export const ModalDelete = ({ idGoal, close, activeOnMouseLeave }) => {


    const [shortGoals, setShortGoals] = useState([]);


    useEffect(() => {
        axios.get('http://localhost:5000/api/short-goals')
            .then(response => setShortGoals(response.data));
    }, []);

    const relatedShortGoals = shortGoals.filter(meta => idGoal.id === meta.ref_long_goals);

    const handleDelete = () => {
        DeleteOneGoal(idGoal.id, idGoal.classname, relatedShortGoals)
        close();//Cerramos modal despues de dar aceptar y borrar
        activeOnMouseLeave() //activamos el mouseleave para quitar los botones
    }

    //Creamos un portal para poder añadirlo al DOM que hemos elegido en este caso wrapper, asi se añadira dentro de wrapper
    return ReactDOM.createPortal(
        <div className="bg-block-delete">
            <div className='modal-delete'>
                <div className='warning-modal-delete'>
                    <img src={warning} />
                    <p>¡ATENCIÓN!</p>
                    <p>Se <b>eliminara todas las metas a corto plazo </b> dependientes de esta meta final. <br />¿Esta seguro de que quiere continuar?</p>
                </div>
                <div className='buttons-modal-delete'>
                    <ButtonAcceptDelete click={handleDelete} />
                    <ButtonCancelDelete close={close} />
                </div>

            </div>
        </div>,
        document.getElementById('wrapper')
    )
}


const modalRoot = document.createElement('div');
modalRoot.setAttribute('id', 'wrapper');
document.body.appendChild(modalRoot);