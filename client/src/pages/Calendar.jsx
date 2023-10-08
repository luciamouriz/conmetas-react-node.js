import { useState } from "react"
import { CalendarList } from "../components/calendar/CalendarList"
import { months, monthToday, yearsDate, yearToday } from "../generic";

export const Calendar = ({ isDesktop }) => {

    const [showModalCalendar, setShowModalCalendar] = useState(false);
    const [monthId, setMonthId] = useState(monthToday);
    const [yearValue, setYearValue] = useState(yearToday);

    const handleClickMonth = event => {
        removeActiveClass("buttons-months")
        event.currentTarget.classList.add("active")
        setMonthId(event.currentTarget.id)
        setShowModalCalendar(false)
    }


    const handleClickYear = event => {
        removeActiveClass("buttons-years")
        event.currentTarget.classList.add("active")
        setYearValue(event.currentTarget.id)
    }

    const handleClickUIDate = () => {
        if (showModalCalendar === true) {
            setShowModalCalendar(false)
        } else {
            setShowModalCalendar(true)
        }
    }

    const removeActiveClass = (classname) => {
        const buttonsContainer = document.getElementById(`${classname}`);
        const buttons = buttonsContainer.getElementsByTagName('button');
        for (let i = 0; i < buttons.length; i++) {
            buttons[i].classList.remove('active');

        }
    };

    return (
        <main>
            <div className="calendar" id="up">
                <h3 className="title-h3">CALENDARIO / <button onClick={handleClickUIDate}>{monthId != "" ? `${months[monthId]} ${yearValue}` : `${months[monthToday]} ${yearToday}`}</button></h3>
                {isDesktop ?
                    <div className="name-week">
                        <p>Lunes</p>
                        <p>Martes</p>
                        <p>Miércoles</p>
                        <p>Jueves</p>
                        <p>Viernes</p>
                        <p>Sábado</p>
                        <p>Domingo</p>
                    </div>
                    :
                    <div className="name-week">
                        <p>L</p>
                        <p>M</p>
                        <p>X</p>
                        <p>J</p>
                        <p>V</p>
                        <p>S</p>
                        <p>D</p>
                    </div>}
                {showModalCalendar && <div className="modal-mini-calendar">
                    <div className="button-close" onClick={(e) => setShowModalCalendar(false)}>X</div>
                    <p>Selecciona año</p>
                    <div className="buttons" id="buttons-years">
                        {yearsDate().map((year) => (
                            <button id={year} className={year == yearValue && "active"} onClick={handleClickYear}>{year}</button>
                        ))}
                    </div>
                    <p>Selecciona mes</p>
                    <div className="buttons" id="buttons-months">
                        {months.map((month, index) => (
                            <button id={index} className={month === months[monthId] && "active"} onClick={handleClickMonth}>{month}</button>
                        ))}
                    </div>
                </div>}
                <CalendarList selectMonth={Number(monthId)} selectYear={Number(yearValue)} calendarMobile={isDesktop ? false : true} />
            </div>
        </main>
    )
}

