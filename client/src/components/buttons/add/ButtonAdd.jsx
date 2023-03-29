import React, { useState } from "react"
import { ModalAdd } from "../../modal-add/ModalAdd";
import { Modal } from "../../modal/Modal";
import { MyProvider } from "../../MyProvider";


export const ButtonAdd = ({ day, month, year }) => {

  const [showComponent, setshowComponent] = useState(false);

  /* Cerramos la ventana Modal*/
  const handleClickClose = () => {
    setshowComponent(false);
  }

  /*Nos aparece la ventana de Modal*/
  const handleClickAdd = event => {
    setshowComponent(true)
  }


  return (
    <React.Fragment>
      <button className="button-add" onClick={handleClickAdd}>+</button>
      <MyProvider day={day} month={month} year={year}>
        <Modal show={showComponent} close={handleClickClose}> {/* close: Cerramos ventana modal */}
          <ModalAdd closeAccept={handleClickClose} /> {/* closeAccept: Cerramos ventana modal despues de aceptar */}
        </Modal>
      </MyProvider>
    </React.Fragment>
  )
}
