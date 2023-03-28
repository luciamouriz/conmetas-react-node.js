import React, { useState } from 'react'
import { ButtonSeeMore } from '../../buttons/see-more/ButtonSeeMore';
import { GetLongGoals } from '../../data/GetLongGoals';
import { GetShortGoals } from '../../data/GetShortGoals';
import finalGoal from "../../../assets/final-goal.svg";
import { ButtonsEditDelete } from '../../buttons/edit-delete/ButtonsEditDelete';

export const Card = ({ children, day, selectMonth, selectYear, classname }) => {

    /**
     * Datos que obtenemos del GET con AXIOS
     * Metas a corto y largo plazo
     */
    const dataLongGoals = GetLongGoals();
    const dataShortGoals = GetShortGoals();
    const [showButtonEdit, setShowButtonEdit] = useState(-1);


    const handleShowButtonEditDelete = (event) => {
        setShowButtonEdit(event.currentTarget.id)
    }

    const handleCloseButtonEditDelete = () => {
        setShowButtonEdit(-1)
    }


    //Controlamos el filtrado de fechas, el objeto Date no añade en los meses el 0 delante, lo añadimos aqui
    const numMonth = (Number(selectMonth) + 1).toString().padStart(2, "0");
    const numDay = day.toString().padStart(2, "0");


    return (
        <div className={classname} >
            {children}
            {showButtonEdit != -1 && <ButtonsEditDelete day={day} month={selectMonth} year={selectYear} idGoal={showButtonEdit} onMouseOut={handleCloseButtonEditDelete} />}
            <div className="data">
                {dataLongGoals.map((goal2) => {
                    return (
                        <>

                            {selectYear + "-" + numMonth + "-" + numDay === goal2.date &&
                                <div onClick={handleShowButtonEditDelete} className='color-long-goals' id={goal2._id} style={{ backgroundColor: goal2.color }}>
                                    <div>
                                        <span>Objetivo Final</span>
                                        <p>{goal2.description}</p>
                                    </div>
                                    <img src={finalGoal} alt="final goal" />
                                </div>
                            }


                            {dataShortGoals.map((goal1) => {
                                if (selectYear + "-" + numMonth + "-" + numDay === goal1.date) {
                                    if (goal2._id == goal1.ref_long_goals) {
                                        return (
                                            <div onClick={handleShowButtonEditDelete} className="color-short-goals" id={goal1._id} style={{ backgroundColor: goal2.color }}>
                                                {goal1.start_time != "" && goal1.end_time != "" ?
                                                    `${goal1.start_time} a ${goal1.end_time}` : goal1.start_time}
                                                <span>{goal1.description.length > 17 ? goal1.description.substring(0, 20) + "..." : goal1.description.substring(0, 20)}</span>
                                            </div>

                                        )
                                    }
                                }
                            })}

                        </>
                    )
                })
                }

            </div>
            <ButtonSeeMore day={day} />
        </div>

    )
}
