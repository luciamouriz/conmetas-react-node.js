import React, { useState } from 'react'
import download from "../../../assets/download.svg";
import link from "../../../assets/link.svg";
import { ButtonsEditDelete } from '../../buttons/edit-delete/ButtonsEditDelete';
import { dayToday, downloadDocument, monthToday, urlDownload } from "../../../generic";
import { ButtonEditGoal } from '../../buttons/edit-delete/ButtonEditGoal';
import { ButtonDeleteGoal } from '../../buttons/edit-delete/ButtonDeleteGoal';

export const CardList = (day, month, year, data, activeButton, miniCalendar, calendarMobile) => {
    /**
     * Logica de todas las tarjetas de los dias del calendario
     */
    const [showButtonEdit, setShowButtonEdit] = useState(false)
    const [showIdGoal, setShowIdGoal] = useState(-1)



    const handleShowButtonEditDelete = event => {
        setShowIdGoal({ id: event.currentTarget.id, url: event.currentTarget.className })
        setShowButtonEdit(true)
    }

    const activeOnMouseLeave = () => {
        setShowButtonEdit(false)
    }

    const styleGoals = (goal2) => {
        if (day < dayToday && month == monthToday || month < monthToday) {
            return 'var(--gray-dark)'
        } else {
            return goal2.color
        }

    }

    const filteredActivitiesShort = data.dataActivities.filter((activity) => {
        return data.dataShortGoals.some((goal) => activity.ref_goal === goal._id);
    });
    const filteredActivitiesLong = data.dataActivities.filter((activity) => {
        return data.dataLongGoals.some((goal) => activity.ref_goal === goal._id);
    });



    return (
        <div className={calendarMobile ? "mobile-data" : "data"} /* onMouseLeave={activeOnMouseLeave} */>
            {/*  {showButtonEdit && activeButton && <ButtonsEditDelete day={day} month={month} year={year} idGoal={showIdGoal} activeOnMouseLeave={activeOnMouseLeave} />} */}
            {data.dataLongGoals.map((goal2) => {
                const activityTrue = filteredActivitiesLong.find((activity) => goal2._id === activity.ref_goal);
                //Controlamos el filtrado de fechas, el objeto Date no añade en los meses el 0 delante, lo añadimos aqui
                const numMonth = (Number(month) + 1).toString().padStart(2, "0");
                const numDay = day.toString().padStart(2, "0");

                return (
                    year + "-" + numMonth + "-" + numDay === goal2.date &&
                        calendarMobile ? <a href={`#${day}`} className="mobile-dot" style={{ backgroundColor: styleGoals(goal2) }}></a> : year + "-" + numMonth + "-" + numDay === goal2.date ?
                        <div onClick={handleShowButtonEditDelete} className='long-goals' id={goal2._id} style={{ backgroundColor: styleGoals(goal2) }}>
                            <div className='goal-description'>
                                <p><span>Meta Final - </span>{miniCalendar ? goal2.description.substring(0, 11) + "..." : goal2.description}</p>
                                <div className='btn-edit-delete-goal'>
                                    <ButtonEditGoal day={day} month={month} year={year} idGoal={showIdGoal} /* activeOnMouseLeave={activeOnMouseLeave} */ />
                                    <ButtonDeleteGoal idGoal={showIdGoal}/*  activeOnMouseLeave={activeOnMouseLeave} */ />
                                </div>
                            </div>
                            <div className='activities'>
                                {miniCalendar ?
                                    <div className={`activity`}>
                                        {activityTrue && activityTrue.ref_file && <img src={download} alt={"Descarga"} />}
                                        {activityTrue && activityTrue.link && <img src={link} alt={"Enlace"} />}
                                    </div> :
                                    filteredActivitiesLong.map((activity) => (
                                        goal2._id === activity.ref_goal &&
                                        <div className='activity'>
                                            <button onClick={(e) => downloadDocument(activity.ref_file)}>
                                                <img src={download} alt={"Descarga"} />
                                            </button>
                                            {activity.link && <a href={activity.link} target="_blank">
                                                <img src={link} alt={"Enlace"} />
                                            </a>}
                                            <p>{activity.title}</p>
                                        </div>
                                    ))

                                }
                            </div>


                        </div>

                        : data.dataShortGoals.map((goal1) => {
                            const activityTrue = filteredActivitiesShort.find((activity) => goal1._id === activity.ref_goal);

                            return (
                                year + "-" + numMonth + "-" + numDay === goal1.date && goal2._id === goal1.ref_long_goals && calendarMobile
                                    ? <a href={`#${day}`} className="mobile-dot" style={{ backgroundColor: styleGoals(goal2) }}></a> :
                                    year + "-" + numMonth + "-" + numDay === goal1.date && goal2._id === goal1.ref_long_goals &&
                                    <div onClick={handleShowButtonEditDelete} className="short-goals" id={goal1._id} style={{ backgroundColor: styleGoals(goal2) }}>
                                        {goal1.start_time != "" && goal1.end_time != "" ?
                                            `${goal1.start_time} a ${goal1.end_time}` : goal1.start_time}
                                        <div className='goal-description'>
                                            <span>{miniCalendar ? goal1.description.substring(0, 15) + "..." : goal1.description}</span>
                                            <div className='btn-edit-delete-goal'>
                                                <ButtonEditGoal day={day} month={month} year={year} idGoal={showIdGoal} /* activeOnMouseLeave={activeOnMouseLeave} */ />
                                                <ButtonDeleteGoal idGoal={showIdGoal}/*  activeOnMouseLeave={activeOnMouseLeave} */ />
                                            </div>
                                        </div>
                                        <div className='activities'>
                                            {miniCalendar ?
                                                <div className={`activity`}>
                                                    {activityTrue && activityTrue.ref_file && <img src={download} alt={"Descarga"} />}
                                                    {activityTrue && activityTrue.link && <img src={link} alt={"Enlace"} />}
                                                </div> :
                                                filteredActivitiesShort.map((activity) => (
                                                    goal1._id === activity.ref_goal &&
                                                    <div className='activity'>
                                                        <button onClick={(e) => downloadDocument(activity.ref_file)}>
                                                            <img src={download} alt={"Descarga"} />
                                                        </button>
                                                        {activity.link && <a href={activity.link} target="_blank">
                                                            <img src={link} alt={"Enlace"} />
                                                        </a>}
                                                        <p>{activity.title}</p>
                                                    </div>
                                                ))

                                            }

                                        </div>
                                    </div>


                            )
                        })


                )
            })}
        </div>

    )
}
