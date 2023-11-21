import React, { useState } from "react"
import { Modal } from "../../modals/modal-main/Modal";
import { MyProvider } from "../../MyProvider";
import { FormGoals } from "../../modals/modal-goals-activities/FormGoals";
import './button-add.scss';

export const ButtonAdd = ({ day, month, year, calendarMobile }) => {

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
      <button className="btn-add" onClick={handleClickAdd}>&#x002B;</button>
      <MyProvider day={day} month={month} year={year}>
        <Modal show={showComponent} close={handleClickClose} editOrCreate={"CREATE"} calendarMobile={calendarMobile}> {/* close: Cerramos ventana modal */}
          <FormGoals edit={false} closeAccept={handleClickClose} /> {/* closeAccept: Cerramos ventana modal despues de aceptar */}
        </Modal>
      </MyProvider>
    </React.Fragment>
  )
}
