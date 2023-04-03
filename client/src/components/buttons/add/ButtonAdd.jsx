import React, { useState } from "react"
import { ModalAdd } from "../../modals/modal-add/ModalAdd";
import { Modal } from "../../modals/modal-main/Modal";
import { MyProvider } from "../../MyProvider";


export const ButtonAdd = ({ day, month, year, refbg }) => {

  const [showComponent, setshowComponent] = useState(false);

  /* Cerramos la ventana Modal*/
  const handleClickClose = () => {
    refbg.current.style.display = 'none';
    setshowComponent(false);
  }

  /*Nos aparece la ventana de Modal*/
  const handleClickAdd = event => {
    refbg.current.style.display = 'block';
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
