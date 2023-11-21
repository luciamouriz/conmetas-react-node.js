import React, { useState } from "react";
import imgedit from "../../../assets/edit.svg";
import { Modal } from "../../modals/modal-main/Modal";
import { MyProvider } from "../../MyProvider";
import { FormGoals } from "../../modals/modal-goals-activities/FormGoals";
import './button-edit-delete-goal.scss';

export const ButtonEditGoal = ({ day, month, year, idGoal}) => {

    const [showComponent, setshowComponent] = useState(false);

    /* Cerramos Modal*/
    const handleClickClose = () => {
        setshowComponent(false);
    }

    /*Abrimos Modal*/
    const handleClickAdd = event => {
        setshowComponent(true)
    }


    return (
        <React.Fragment>
            <button onClick={handleClickAdd} className='btn-edit-goal'>
                <img src={imgedit} alt="Editar"/>
            </button>
            <MyProvider day={day} month={month} year={year}>
                <Modal show={showComponent} close={handleClickClose} editOrCreate={"EDIT"}> {/* close: Cerramos ventana modal */}
                    <FormGoals idGoal={idGoal} edit={true} closeAccept={handleClickClose} /> {/*Cerramos Modal al dar al boton Aceptar*/}
                </Modal>
            </MyProvider>
        </React.Fragment>
    )
}
