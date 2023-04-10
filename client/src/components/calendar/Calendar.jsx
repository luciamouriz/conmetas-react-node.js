import React, { useEffect, useState } from "react";
import { GetLongGoals } from "../data/GetLongGoals";
import { GetShortGoals } from "../data/GetShortGoals";
import { Card } from "./card-day/Card";
import { CardRectangle } from "./card-day/CardRectangle";
import { ComboFilter } from "../combobox/ComboFilter";
import { CardDay } from "./card-day/CardDay";


export const Calendar = ({ selectMonth, selectYear }) => {

    let today = new Date()
    let dayToday = today.getDate();
    let monthToday = today.getMonth();
    let yearToday = today.getFullYear();
    let days = [];

    const dataLongGoals = GetLongGoals();
    const dataShortGoals = GetShortGoals();
    const week = ["Domingo", "Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado"]
    const [valueFilter, setValueFilter] = useState([])


    //Buscar dia de la semana del dia 1 del mes:
    let firstDayMonth = new Date(selectYear, selectMonth, "1") //buscar primer día del mes
    let firstWeek = firstDayMonth.getDay() //buscar día de la semana del día 1
    firstWeek--; //adaptar al calendario español (empezar por lunes)
    if (firstWeek == -1) { firstWeek = 6; }

    //buscar fecha para primera celda:
    let dayMonthCell = firstDayMonth.getDate()
    let firstCell = dayMonthCell - firstWeek; //restar días que sobran de la semana
    let startDay = firstDayMonth.setDate(firstCell) //empezar= tiempo UNIX 1ª celda
    let dayMonth = new Date() //convertir en fecha
    dayMonth.setTime(startDay); //diames=fecha primera celda.

    for (let i = 0; i < 42; i++) {

        let myDay = dayMonth.getDate()
        let myMonth = dayMonth.getMonth();
        days.push({ month: myMonth, day: myDay });
        //pasar al siguiente día
        myDay = myDay + 1;
        dayMonth.setDate(myDay);

    }


    const dayWeek = (day) => {
        const dayW = new Date(selectYear, selectMonth, day);
        return week[dayW.getDay()];
    }


    const handleChange = event => {
        setValueFilter(event.currentTarget.value)
    }


    return (
        <React.Fragment>
            <div className="calendar-wrapper" id={"wrapper"}>
                {days.map((day) => {
                    //Dias que corresponden al mes. Mes del array con mes seleccionado
                    if (day.month == selectMonth) {
                        //Si el dia del array es menor que el dia de hoy se pintara en OFF, es decir seran OFF los dias anteriores al de hoy
                        //O si el mes es menor que el actual (hoy) 

                        if (day.day < dayToday && selectMonth === monthToday || selectMonth < monthToday && selectYear === yearToday) {
                            return (
                                <CardDay day={day.day} month={selectMonth} year={selectYear} classname={"disabled"} data={{ dataShort: dataShortGoals, dataLong: dataLongGoals }} />
                            )
                        } else {
                            //Dia Actual
                            if (day.day === dayToday && selectMonth === monthToday && selectYear === yearToday) {
                                return (
                                    <CardDay day={day.day} month={selectMonth} year={selectYear} classname={"active"} data={{ dataShort: dataShortGoals, dataLong: dataLongGoals }} />
                                )
                            } else {
                                return (
                                    <CardDay day={day.day} month={selectMonth} year={selectYear} data={{ dataShort: dataShortGoals, dataLong: dataLongGoals }} />
                                )
                            }
                        }

                    } else {
                        //OFF los dias que no entran en el mes
                        return (<div className="card-day-off">
                            <div className="num-day">{day.day}</div>
                        </div>)
                    }

                }
                )}
            </div>
            {selectMonth >= monthToday &&
                <ComboFilter handleChange={handleChange} />}

            {/*     Calendario completo, una vista completa de tus objetivos.
            Si el dia es mayor que el dia de hoy y el mes que hemos seleccionado es igual al mes que corresponde los dias que vamos a añadir
            tendremos nuestro calendario apartir del dia de hoy, si no un calendario de los dias de los meses completo */}
            <div className="calendar-rectangle">
                {days.map((day) => {
                    //Dias que corresponden al mes. Mes del array con mes seleccionado
                    if (day.month == selectMonth) {
                        //Si el dia del array es menor que el dia de hoy se pintara en OFF, es decir seran OFF los dias anteriores al de hoy
                        //O si el mes es menor que el actual (hoy)
                        if (day.day < dayToday && selectMonth === monthToday || selectMonth < monthToday && selectYear === yearToday) {
                            if (valueFilter == 0 || valueFilter == 2) {
                                return (
                                    <CardRectangle day={day.day} month={selectMonth} year={selectYear} data={{ dataShort: dataShortGoals, dataLong: dataLongGoals }} dayweek={dayWeek(day.day)} classname={"disabled"} />
                                )
                            }
                        } else {

                            //Dia Actual
                            if (day.day === dayToday && selectMonth === monthToday && selectYear === yearToday) {
                                if (valueFilter == 0 || valueFilter == 1) {
                                    return (
                                        <CardRectangle day={day.day} month={selectMonth} year={selectYear} data={{ dataShort: dataShortGoals, dataLong: dataLongGoals }} dayweek={dayWeek(day.day)} classname={"activated"} />
                                    )
                                }
                            } else {
                                if (valueFilter == 0 || valueFilter == 1) {
                                    return (
                                        <CardRectangle day={day.day} month={selectMonth} year={selectYear} data={{ dataShort: dataShortGoals, dataLong: dataLongGoals }} dayweek={dayWeek(day.day)} />
                                    )
                                }
                            }
                        }

                    }

                }
                )}
            </div>
        </React.Fragment>
    )
}