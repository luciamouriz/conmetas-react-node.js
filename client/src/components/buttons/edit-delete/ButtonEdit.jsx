import React, { useState } from "react";
import imgedit from "../../../assets/edit.svg";
import { EditGoals } from "../../modals/edit-goals-activities/EditGoals";
import { Modal } from "../../modals/modal-main/Modal";
import { MyProvider } from "../../MyProvider";
import { FormGoals } from "../../modals/goals-activities/FormGoals";


export const ButtonEdit = ({ day, month, year, idGoal, activeOnMouseLeave}) => {

    const [showComponent, setshowComponent] = useState(false);

    /* Cerramos Modal*/
    const handleClickClose = () => {
        setshowComponent(false);
        activeOnMouseLeave() //Cerramos botones editar y eliminar
    }

    /*Abrimos Modal*/
    const handleClickAdd = event => {
        setshowComponent(true)
    }


    return (
        <React.Fragment>
            <button onClick={handleClickAdd} className='button-edit'>
                <img src={imgedit} />
                <span>Editar</span>
            </button>
            <MyProvider day={day} month={month} year={year}>
                <Modal show={showComponent} close={handleClickClose} editOrCreate={"EDIT"}> {/* close: Cerramos ventana modal */}
                    <FormGoals idGoal={idGoal} edit={true} closeAccept={handleClickClose} /> {/*Cerramos Modal al dar al boton Aceptar*/}
                </Modal>
            </MyProvider>
        </React.Fragment>
    )
}
