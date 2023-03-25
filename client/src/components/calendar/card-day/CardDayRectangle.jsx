import { ButtonAdd } from '../../buttons/add/ButtonAdd';

export const CardDayRectangle = ({ days, selectMonth, selectYear, goals }) => {


    let today = new Date()
    let dayToday = today.getDate();
    let monthToday = today.getMonth();


    const week = ["Domingo", "Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado"]

    const dayWeek = (day, month) => {
        const dayW = new Date(selectYear, month, day);
        return week[dayW.getDay()];
    }


    return (
        <>
            {days.map((day) => (

                <>
                    {day.day >= dayToday && selectMonth == day.month &&
                        <div id={day.day} className='card-rectangle'>
                            <div className='day'>
                                <p>{dayWeek(day.day, day.month)}</p>
                                <p className='num-day'>{day.day}</p>
                            </div>
                            <div className='data'>
                                {goals(day.day)}
                            </div>
                            <ButtonAdd day={day.day} month={selectMonth} year={selectYear} />
                        </div>
                    }
                     
                    {selectMonth != monthToday && selectMonth == day.month &&
                        <div id={day.day} className='card-rectangle'>
                            <div className='day'>
                                <p>{dayWeek(day.day, day.month)}</p>
                                <p className='num-day'>{day.day}</p>
                            </div>
                            <div className='data'>
                                {goals(day.day)}
                            </div>
                            <ButtonAdd day={day.day} month={selectMonth} year={selectYear} />
                        </div>



                    }
                </>
            ))
            }



        </>
    )
}
