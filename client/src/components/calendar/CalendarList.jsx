import React, { useEffect, useState } from "react";
import { CardRectangle } from "./cards/CardRectangle";
import { ComboFilter } from "../combobox/ComboFilter";
import { CardDay } from "./cards/CardDay";
import { dayToday, monthToday, yearToday, week, weekMobile } from "../../generic";
import { getLongGoals } from "../../data/getLongGoals";
import { getShortGoals } from "../../data/getShortGoals";
import { getActivities } from "../../data/getActivities";
import './calendar-list.scss';

export const CalendarList = ({ selectMonth, selectYear, calendarMobile }) => {


    const dataLongGoals = getLongGoals();
    const dataShortGoals = getShortGoals();
    const dataActivities = getActivities();
    const [valueFilter, setValueFilter] = useState(2);
    const [showArrow, setShowArrow] = useState(false);
    let days = [];
    

    useEffect(() => {

        const handleScroll = () => {
            // Verifica si el scroll está más abajo de cierta posición (por ejemplo, 300px desde la parte superior)
            if (window.scrollY > 1500) {
                setShowArrow(true);
            } else {
                setShowArrow(false);
            }
        };

        // Agrega un listener para el evento de scroll cuando el componente se monta
        window.addEventListener('scroll', handleScroll);

        // Limpia el listener cuando el componente se desmonta
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };


    }, []);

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
        return calendarMobile ? weekMobile[dayW.getDay()] : week[dayW.getDay()];
    }


    const handleChange = event => {
        setValueFilter(event.currentTarget.value)
    }
  

    return (
        <React.Fragment>
            <div className={calendarMobile ? "calendar-mobile" : "calendar-mini"} id={"wrapper"}>
                {days.map((day) => {
                    //Dias que corresponden al mes. Mes del array con mes seleccionado
                    if (day.month === selectMonth) {
                        //Si el dia del array es menor que el dia de hoy se pintara en OFF, es decir seran OFF los dias anteriores al de hoy
                        //O si el mes es menor que el actual (hoy) 

                        if (day.day < dayToday && selectMonth === monthToday && selectYear === yearToday || selectMonth < monthToday && selectYear === yearToday) {
                            return (

                                <CardDay calendarMobile={calendarMobile} day={day.day} month={selectMonth} year={selectYear} classname={"disabled"} data={{ dataShortGoals: dataShortGoals, dataLongGoals: dataLongGoals, dataActivities: dataActivities }} />
                            )
                        } else {
                            //Dia Actual
                            if (day.day === dayToday && selectMonth === monthToday && selectYear === yearToday) {
                                return (
                                    <CardDay calendarMobile={calendarMobile} day={day.day} month={selectMonth} year={selectYear} classname={"active"} data={{ dataShortGoals: dataShortGoals, dataLongGoals: dataLongGoals, dataActivities: dataActivities }} />
                                )
                            } else {
                                return (
                                    <CardDay calendarMobile={calendarMobile} day={day.day} month={selectMonth} year={selectYear} data={{ dataShortGoals: dataShortGoals, dataLongGoals: dataLongGoals, dataActivities: dataActivities }} />
                                )
                            }
                        }

                    } else {

                        if (calendarMobile) {
                            return (<div className="mobile-day-off">{day.day}</div>)
                        } else {
                            //OFF los dias que no entran en el mes
                            return (<div className="card-day-off">
                                <div className="num-day">{day.day}</div>
                            </div>)
                        }
                    }

                }
                )}
            </div>
            {selectMonth === monthToday && selectYear === yearToday && <ComboFilter value={valueFilter} handleChange={handleChange} />}
            {/*     Calendario completo, una vista completa de tus objetivos.
            Si el dia es mayor que el dia de hoy y el mes que hemos seleccionado es igual al mes que corresponde los dias que vamos a añadir
            tendremos nuestro calendario apartir del dia de hoy, si no un calendario de los dias de los meses completo */}
            <div className="calendar-rectangle">
                {days.map((day) => {
                    //Dias que corresponden al mes. Mes del array con mes seleccionado
                    if (day.month === selectMonth) {
                        //Los meses atras del mes de actual se pintaran en gris
                        if (selectMonth < monthToday && selectYear === yearToday) {
                            return (
                                <CardRectangle day={day.day} month={selectMonth} year={selectYear} data={{ dataShortGoals: dataShortGoals, dataLongGoals: dataLongGoals, dataActivities: dataActivities }} dayweek={dayWeek(day.day)} classname={"disabled"} />
                            )
                        }
                        //Si el dia del array es menor que el dia de hoy se pintara en gris, es decir seran OFF los dias anteriores al de hoy
                        //O si el mes es menor que el actual (hoy)
                        if (day.day < dayToday && selectMonth === monthToday && selectYear === yearToday) {
                            if (valueFilter == 2 || valueFilter == 1) {
                                return (
                                    <CardRectangle day={day.day} month={selectMonth} year={selectYear} data={{ dataShortGoals: dataShortGoals, dataLongGoals: dataLongGoals, dataActivities: dataActivities }} dayweek={dayWeek(day.day)} classname={"disabled"} />
                                )
                            }

                        } else {

                            //Dia Actual
                            if (day.day === dayToday && selectMonth === monthToday && selectYear === yearToday) {
                                if (valueFilter == 2 || valueFilter == 0) {
                                    return (
                                        <CardRectangle day={day.day} month={selectMonth} year={selectYear} data={{ dataShortGoals: dataShortGoals, dataLongGoals: dataLongGoals, dataActivities: dataActivities }} dayweek={dayWeek(day.day)} classname={"activated"} />
                                    )
                                }
                            } else {
                                if (valueFilter == 2 || valueFilter == 0) {
                                    return (
                                        <CardRectangle day={day.day} month={selectMonth} year={selectYear} data={{ dataShortGoals: dataShortGoals, dataLongGoals: dataLongGoals, dataActivities: dataActivities }} dayweek={dayWeek(day.day)} />
                                    )
                                }
                            }
                        }

                    }

                }
                )}
            </div>
            {showArrow && <div className="calendar-arrow">
                <a href="#up">&#94;</a>
            </div>}
        </React.Fragment>
    )
}