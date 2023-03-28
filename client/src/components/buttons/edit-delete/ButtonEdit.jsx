import { useContext, useState } from "react";
import imgedit from "../../../assets/edit.svg";
import { ModalAdd } from "../../modal-add/ModalAdd";
import { Modal } from "../../modal/Modal";
import { MyContext, MyProvider } from "../../MyProvider";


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
        <>
            <button onClick={handleClickAdd} className='button-edit'>
                <img src={imgedit} />
                <span>Editar</span>
            </button>
            {showComponent &&
                <MyProvider day={day} month={month} year={year}>
                    <Modal classChildren={"add-wrapper"} close={handleClickClose}> {/* close: Cerramos ventana modal */}
                        <ModalAdd closeAccept={handleClickClose} /> {/* closeAccept: Cerramos ventana modal despues de aceptar */}
                    </Modal>
                </MyProvider>
            }
        </>
    )
}
