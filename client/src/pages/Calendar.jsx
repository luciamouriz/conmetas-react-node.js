import { useState } from "react"
import { CalendarList } from "../components/calendar/CalendarList"
import { months, monthToday, yearsDate, yearToday } from "../generic";
import Slider from "react-slick";
import './calendar.scss';

export const Calendar = ({ isDesktop }) => {

    const [showModalCalendar, setShowModalCalendar] = useState(false);
    const [monthId, setMonthId] = useState(monthToday);
    const [yearValue, setYearValue] = useState(yearToday);
    const [showBg, setShowBg] = useState(false);
    const [selectYear, setSelectYear] = useState(0);

    let settings = {
        dots: false,
        infinite: false,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        accessibility: true,
        draggable: true,
        touchMove: true,
        swipeToSlide: true,
        initialSlide: selectYear
    };


    const handleClickMonth = event => {
        removeActiveClass("btn-months")
        event.currentTarget.classList.add("active")
        setMonthId(event.currentTarget.id)
        setShowModalCalendar(false)
        setShowBg(false)
    }


    const handleClickYear = event => {
        /* removeActiveClass("btn-years")
        event.currentTarget.classList.add("active") */
        setYearValue(event.currentTarget.innerText)
        setSelectYear(event.currentTarget.id)
    }

    const handleClickUIDate = () => {
        if (showModalCalendar === true) {
            setShowModalCalendar(false)
            setShowBg(false)
        } else {
            setShowModalCalendar(true)
            setShowBg(true)
        }
    }

    const removeActiveClass = (classname) => {
        const buttonsContainer = document.getElementById(`${classname}`);
        const buttons = buttonsContainer.getElementsByTagName('button');
        for (let i = 0; i < buttons.length; i++) {
            buttons[i].classList.remove('active');

        }
    };



    const handleHideBackgroundAndModal = () => {
        setShowBg(false)
        setShowModalCalendar(false)
    }



    return (
        <main>
            {showBg && <div onClick={handleHideBackgroundAndModal} className="bg-block-main"></div>}
            <div className="calendar" id="up">
                <h3 className="title-h3">CALENDARIO / <button onClick={handleClickUIDate}>{monthId != "" ? `${months[monthId]} ${yearValue}` : `${months[monthToday]} ${yearToday}`}</button></h3>
                {showModalCalendar && <div className="modal-mini-calendar">
                    {/*    <div className="btn-close" onClick={(e) => setShowModalCalendar(false)}>X</div> */}
                    <div className="buttons" id="btn-years">
                        <Slider {...settings}>
                            {yearsDate().map((year, index) => (
                                <p id={index} className={year == yearValue && "active"} onClick={handleClickYear}>{year}</p>
                            ))}
                        </Slider>
                    </div>
                    <div className="buttons" id="btn-months">
                        {months.map((month, index) => (
                            <button id={index} className={month === months[monthId] && "active"} onClick={handleClickMonth}>{month}</button>
                        ))}
                    </div>
                </div>}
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

                <CalendarList selectMonth={Number(monthId)} selectYear={Number(yearValue)} calendarMobile={isDesktop ? false : true} />
            </div>
        </main>
    )
}

