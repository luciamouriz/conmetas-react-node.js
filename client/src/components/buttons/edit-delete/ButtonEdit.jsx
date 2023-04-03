import React, { useState } from "react";
import imgedit from "../../../assets/edit.svg";
import { ModalAddGoals } from "../../modals/modal-add-goals/ModalAddGoals";
import { ModalEditGoals } from "../../modals/modal-edit-goals/ModalEditGoals";
import { Modal } from "../../modals/modal-main/Modal";
import { MyProvider } from "../../MyProvider";


export const ButtonEdit = ({ day, month, year, refbg, idGoal }) => {

    const [showComponent, setshowComponent] = useState(false);

    /* Cerramos Modal*/
    const handleClickClose = () => {
        refbg.current.style.display = 'none';
        setshowComponent(false);
    }

    /*Abrimos Modal*/
    const handleClickAdd = event => {
        refbg.current.style.display = 'block';
        setshowComponent(true)
    }


    return (
        <React.Fragment>
            <button onClick={handleClickAdd} className='button-edit'>
                <img src={imgedit} />
                <span>Editar</span>
            </button>
            <MyProvider day={day} month={month} year={year}>
                <Modal show={showComponent} close={handleClickClose}> {/* close: Cerramos ventana modal */}
                    <ModalEditGoals idGoal={idGoal} closeAccept={handleClickClose} /> {/*Cerramos Modal al dar al boton Aceptar*/}
                </Modal>
            </MyProvider>
        </React.Fragment>
    )
}
