import { Card } from "./Card";
import { ButtonAdd } from "../../buttons/add/ButtonAdd";
import { ButtonAddDisabled } from "../../buttons/add/ButtonAddDisabled";


/*
 * days es un array (clave, valor) que tendra como clave el mes y el valor el dia
 */
export const CardDayList = ({ days, selectMonth, selectYear }) => {

  let today = new Date()
  let dayToday = today.getDate();
  let monthToday = today.getMonth();

  
  return (
    <>
      <div className="calendar-wrapper">
        {days.map((day) => {
          //ON los dias que corresponden al mes. Mes del array con mes seleccionado
          if (day.month == selectMonth) {
            //Si el dia del array es menor que el dia de hoy se pintara en OFF, es decir seran OFF los dias anteriores al de hoy
            //O si el mes es menor que el actual (hoy) 
            if (day.day < dayToday && selectMonth == monthToday || selectMonth < monthToday) {
              return (
                <Card day={day.day} selectMonth={selectMonth} selectYear={selectYear} classname={"card-day-off"}>
                  <div className="num-day">{day.day}</div>
                  <ButtonAddDisabled/>
                </Card>  
              )
            } else {
              //Dia Actual
              if (day.day == dayToday && selectMonth == monthToday) {
               return (
                  <Card day={day.day} selectMonth={selectMonth} selectYear={selectYear} classname={"card-day-on active"}>
                    <div className="num-day">{day.day}</div>
                    <ButtonAdd day={day.day} month={selectMonth} year={selectYear} />
                  </Card>  
                )
              } else {
                return (
                  <Card day={day.day} selectMonth={selectMonth} selectYear={selectYear} classname={"card-day-on"}>
                    <div className="num-day">{day.day}</div>
                    <ButtonAdd day={day.day} month={selectMonth} year={selectYear} />
                  </Card>  
                )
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
        {/* <CardDayRectangle days={days} selectMonth={selectMonth} selectYear={selectYear} goals={getDataGoals} /> */}
      </div>
    </>

  )
}
