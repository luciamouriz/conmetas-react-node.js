import React, { useState } from 'react'
import download from "../../../assets/download.svg";
import link from "../../../assets/link.svg";
import { dayToday, downloadDocument, monthToday } from "../../../generic";
import { ButtonEditGoal } from '../../buttons/edit-delete/ButtonEditGoal';
import { ButtonDeleteGoal } from '../../buttons/edit-delete/ButtonDeleteGoal';

export const CardList = (day, month, year, data, miniCalendar, calendarMobile) => {




    const filteredActivitiesShort = data.dataActivities.filter((activity) => {
        return data.dataShortGoals.some((goal) => activity.ref_goal === goal._id);
    });
    const filteredActivitiesLong = data.dataActivities.filter((activity) => {
        return data.dataLongGoals.some((goal) => activity.ref_goal === goal._id);
    });

    const styleGoals = (goal2) => {
        if (day < dayToday && month == monthToday || month < monthToday) {
            return 'var(--gray-dark)'
        } else {
            return goal2.color
        }

    }

    return (
        <div className={calendarMobile ? "mobile-data" : "data"} >
            {data.dataLongGoals.map((goal2) => {
                /* const activityTrue = filteredActivitiesLong.find((activity) => goal2._id === activity.ref_goal); */
                //Controlamos el filtrado de fechas, el objeto Date no añade en los meses el 0 delante, lo añadimos aqui
                const numMonth = (Number(month) + 1).toString().padStart(2, "0");
                const numDay = day.toString().padStart(2, "0");

                return (
                    year + "-" + numMonth + "-" + numDay === goal2.date &&
                        calendarMobile ? <a href={`#${day}`} className="mobile-dot" style={{ backgroundColor: styleGoals(goal2) }}></a> : year + "-" + numMonth + "-" + numDay === goal2.date ?
                        <>
                            <div className='btn-edit-delete-goal'>
                                <ButtonEditGoal day={day} month={month} year={year} idGoal={{ id: goal2._id, url: 'long-goals' }} />
                                <ButtonDeleteGoal idGoal={{ id: goal2._id, url: 'long-goals' }} />
                            </div>
                            <a href={`#${day}`} className='long-goals' style={{ backgroundColor: styleGoals(goal2) }}>
                                <div className='goal-description'>
                                    <p><span>Meta Final - </span>{miniCalendar ? goal2.description.substring(0, 20) + "..." : goal2.description}</p>
                                </div>
                                <div className='activities'>
                                    {miniCalendar &&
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
                            </a>
                        </>
                        : data.dataShortGoals.map((goal1) => {

                            return (
                                year + "-" + numMonth + "-" + numDay === goal1.date && goal2._id === goal1.ref_long_goals && calendarMobile
                                    ? <a href={`#${day}`} className="mobile-dot" style={{ backgroundColor: styleGoals(goal2) }}></a> :
                                    year + "-" + numMonth + "-" + numDay === goal1.date && goal2._id === goal1.ref_long_goals &&
                                    <a href={`#${day}`} className="short-goals" style={{ backgroundColor: styleGoals(goal2) }}>
                                        {goal1.start_time != "" && goal1.end_time != "" ?
                                            `${goal1.start_time} a ${goal1.end_time}` : goal1.start_time}
                                        <div className='goal-description'>
                                            <span>{miniCalendar ? goal1.description.substring(0, 15) + "..." : goal1.description}</span>
                                            <div className='btn-edit-delete-goal'>
                                                <ButtonEditGoal day={day} month={month} year={year} idGoal={{ id: goal1._id, url: 'short-goals' }} />
                                                <ButtonDeleteGoal idGoal={{ id: goal1._id, url: 'short-goals' }} />
                                            </div>
                                        </div>
                                        <div className='activities'>
                                            {miniCalendar &&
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
                                    </a>

                            )
                        })

                )
            })}
        </div>

    )
}
