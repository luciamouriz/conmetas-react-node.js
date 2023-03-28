import { GetLongGoals } from "../../data/GetLongGoals";
import { GetShortGoals } from "../../data/GetShortGoals";
import { CardDayActive } from "./CardDayActive";
import { CardDayDisabled } from "./CardDayDisabled";
import { CardDayOn } from "./CardDayOn";
import { CardDayRectangle } from "./CardDayRectangle";
import finalGoal from "../../../assets/final-goal.svg";
import { useState } from "react";
import { ButtonsEditDelete } from "../../buttons/edit-delete/ButtonsEditDelete";


/*
 * days es un array (clave, valor) que tendra como clave el mes y el valor el dia
 */
export const CardDayList = ({ days, selectMonth, selectYear }) => {

  let today = new Date()
  let dayToday = today.getDate();
  let monthToday = today.getMonth();

  /**
   * Datos que obtenemos del GET con AXIOS
   * Metas a corto y largo plazo
   */
  const dataLongGoals = GetLongGoals();
  const dataShortGoals = GetShortGoals();
 
  /**
   * Metodo que mostrara todas las metas a corto y largo plazo
   */
  const getDataGoals = (day) => {
    //Controlamos el filtrado de fechas, el objeto Date no añade en los meses el 0 delante, lo añadimos aqui
    const numMonth = (Number(selectMonth) + 1).toString().padStart(2, "0");
    const numDay = day.toString().padStart(2, "0");


    const goals = dataLongGoals.map((goal2, index) => {
      return (
        <>

          {selectYear + "-" + numMonth + "-" + numDay === goal2.date &&
            <>
              <div className="color-long-goals" style={{ backgroundColor: goal2.color }}>
              {/*   {showButtonEdit && <ButtonsEditDelete day={day} month={selectMonth} year={selectYear} />} */}
                <p>
                  <span>Objetivo Final</span>
                  <p>{goal2.description}</p>
                </p>
                <img src={finalGoal} alt="final goal" />
              </div>
            </>
          }


          {dataShortGoals.map((goal1) => {
            if (selectYear + "-" + numMonth + "-" + numDay === goal1.date) {
              if (goal2._id == goal1.ref_long_goals) {
                return (
                  <>
                    <p className="color-short-goals" style={{ backgroundColor: goal2.color }}>{
                      goal1.start_time != "" && goal1.end_time != "" ?
                        `${goal1.start_time} a ${goal1.end_time}` : goal1.start_time}
                      <span>{goal1.description.length > 17 ? goal1.description.substring(0, 20) + "..." : goal1.description.substring(0, 20)}</span></p>
                  </>
                )
              }
            }
          })}

        </>
      )
    }
    )

    return goals

  };


  return (
    <>
      <div className="calendar-wrapper">
        {days.map((day) => {
          //ON los dias que corresponden al mes. Mes del array con mes seleccionado
          if (day.month == selectMonth) {
            //Si el dia del array es menor que el dia de hoy se pintara en OFF, es decir seran OFF los dias anteriores al de hoy
            //O si el mes es menor que el actual (hoy) 
            if (day.day < dayToday && selectMonth == monthToday || selectMonth < monthToday) {
              return (<CardDayDisabled day={day.day} goals={getDataGoals} />)
            } else {
              //Dia Actual
              if (day.day == dayToday && selectMonth == monthToday) {
                return (<CardDayActive day={day.day} month={selectMonth} year={selectYear} goals={getDataGoals} />)
              } else {
                return (<CardDayOn day={day.day} month={selectMonth} year={selectYear} goals={getDataGoals} />)
              }
            }

          } else {
            //OFF los dias que no entran en el mes
            return (<div className="card-day-off-a">
              <div className="num-day">{day.day}</div>
            </div>)
          }

        }
        )}
      </div>

      <div className="calendar-rectangle">
        <CardDayRectangle days={days} selectMonth={selectMonth} selectYear={selectYear} goals={getDataGoals} />
      </div>
    </>

  )
}
