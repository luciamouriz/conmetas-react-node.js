import { useRef, useState } from "react"
import { CalendarList } from "../components/calendar/CalendarList"
import { months, monthToday, yearsDate, yearToday } from "../generic";

export const Calendar = () => {

    const [showUIDate, setShowUIDate] = useState(false);
    const [monthId, setMonthId] = useState(monthToday);
    const [yearValue, setYearValue] = useState(yearToday);


    const handleClickMonth = event => {
        removeActiveClass("buttons-months")
        event.currentTarget.classList.add("active")
        setMonthId(event.currentTarget.id)
        setShowUIDate(false)
    }


    const handleClickYear = event => {
        removeActiveClass("buttons-years")
        event.currentTarget.classList.add("active")
        setYearValue(event.currentTarget.id)
    }

    const handleClickUIDate = () => {
        setShowUIDate(true)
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
            <div className="uidate-wrapper" id="up">
                <p className="title-calendar">CALENDARIO / <button onClick={handleClickUIDate}>{monthId != "" ? `${months[monthId]} ${yearValue}` : `${months[monthToday]} ${yearToday}`}</button></p>
                <div className="week-calendar">
                    <p>Lunes</p>
                    <p>Martes</p>
                    <p>Miércoles</p>
                    <p>Jueves</p>
                    <p>Viernes</p>
                    <p>Sábado</p>
                    <p>Domingo</p>
                </div>
                {showUIDate && <div className="modal-date">
                    <div className="button-close" onClick={(e) => setShowUIDate(false)}>X</div>
                    <p>Selecciona año</p>
                    <div className="buttons-months" id="buttons-years">
                        {yearsDate().map((year) => (
                            <button id={year} className={year == yearValue && "active"} onClick={handleClickYear}>{year}</button>
                        ))}
                    </div>
                    <p>Selecciona mes</p>
                    <div className="buttons-months" id="buttons-months">
                        {months.map((month, index) => (
                            <button id={index} className={month === months[monthId] && "active"} onClick={handleClickMonth}>{month}</button>
                        ))}
                    </div>
                </div>}

                <CalendarList selectMonth={Number(monthId)} selectYear={Number(yearValue)} />
            </div>
        </main>
    )
}

