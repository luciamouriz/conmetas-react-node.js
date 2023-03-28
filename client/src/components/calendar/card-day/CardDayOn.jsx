
import { useState } from "react";
import { ButtonAdd } from "../../buttons/add/ButtonAdd";
import { ButtonsEditDelete } from "../../buttons/edit-delete/ButtonsEditDelete";
import { ButtonSeeMore } from "../../buttons/see-more/ButtonSeeMore";

export const CardDayOn = ({ day, month, year,  goals }) => {

  /* const [showComponent, setShowComponent] = useState(false);

  const handleshowEditDeleteGoals = event => {
    setShowComponent(false)
  } */

  return (

    <div className="card-day-on">
      <div className="num-day">{day}</div>
      <ButtonAdd day={day} month={month} year={year} />
      {/*  <div onClick={() => setShowComponent(true)} onMouseLeave={handleshowEditDeleteGoals} className="data"> */}
      <div className="data">
        
        {goals(day)}
      </div>
      <ButtonSeeMore day={day} />
    </div>



  )
}
