import React, { useState } from "react";
import imgedit from "../../../assets/edit.svg";
import { ModalAddGoals } from "../../modal-add-goals/ModalAddGoals";
import { Modal } from "../../modal/Modal";
import { MyProvider } from "../../MyProvider";


export const ButtonEdit = ({ day, month, year }) => {

    const [showComponent, setshowComponent] = useState(false);

    /* Cerramos la ventana ModalCreate*/
    const handleClickClose = () => {
        setshowComponent(false);
    }

    /*Nos aparece la ventana de ModalCreate*/
    const handleClickAdd = event => {
        setshowComponent(true)
    }


    return (
        <React.Fragment>
            <button onClick={handleClickAdd} className='button-edit'>
                <img src={imgedit} />
                <span>Editar</span>
            </button>
            {showComponent &&
                <MyProvider day={day} month={month} year={year}>
                    <Modal close={handleClickClose}> {/* close: Cerramos ventana modal */}
                        <ModalAddGoals closeAccept={handleClickClose} />
                    </Modal>
                </MyProvider>
            }
        </React.Fragment>
    )
}
