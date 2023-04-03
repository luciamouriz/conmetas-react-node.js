import React, { useState } from 'react'
import { ButtonAdd } from '../../buttons/add/ButtonAdd'
import { ButtonSeeMore } from '../../buttons/see-more/ButtonSeeMore'
import finalGoal from "../../../assets/final-goal.svg";
import { ButtonsEditDelete } from '../../buttons/edit-delete/ButtonsEditDelete';

export const Card = ({ day, month, year, classname, data, refbg }) => {

    const [showButtonEdit, setShowButtonEdit] = useState(false)
    const [showIdGoal, setShowIdGoal] = useState(-1)

    const handleShowButtonEditDelete = event => {
        setShowIdGoal({id: event.currentTarget.id, classname: event.currentTarget.className})
        setShowButtonEdit(true)
    }

    const handleCloseButtonEditDelete = event => {
        setShowButtonEdit(false)
    }

    //Controlamos el filtrado de fechas, el objeto Date no añade en los meses el 0 delante, lo añadimos aqui
    const numMonth = (Number(month) + 1).toString().padStart(2, "0");
    const numDay = day.toString().padStart(2, "0");


    return (
        <>
            <div className={classname}>
                <div className="num-day">{day}</div>
                <ButtonAdd day={day} month={month} year={year} refbg={refbg} />
                {showButtonEdit && <ButtonsEditDelete day={day} month={month} year={year} idGoal={showIdGoal} refbg={refbg} mouseLeave={handleCloseButtonEditDelete}/>}
                <div className='data'>
                    {data.dataLong.map((goal2) => (
                        <React.Fragment key={goal2._id}>
                            {year + "-" + numMonth + "-" + numDay === goal2.date &&
                                <div onClick={handleShowButtonEditDelete} className='long-goals' id={goal2._id} style={{ backgroundColor: goal2.color }}>
                                    <div>
                                        <span>Objetivo Final</span>
                                        <p>{goal2.description}</p>
                                    </div>
                                    <img src={finalGoal} alt="final goal" />
                                </div>
                            }
                            {data.dataShort.map((goal1) => (
                                year + "-" + numMonth + "-" + numDay === goal1.date &&
                                    goal2._id == goal1.ref_long_goals &&
                                    <div onClick={handleShowButtonEditDelete} className="short-goals" id={goal1._id} style={{ backgroundColor: goal2.color }}>
                                        {goal1.start_time != "" && goal1.end_time != "" ?
                                            `${goal1.start_time} a ${goal1.end_time}` : goal1.start_time}
                                        <span>{goal1.description.length > 17 ? goal1.description.substring(0, 20) + "..." : goal1.description.substring(0, 20)}</span>
                                    </div>

                            ))}
                        </React.Fragment>
                    ))}
                </div>
                <ButtonSeeMore day={day} />
            </div>
        </>
    )
}
