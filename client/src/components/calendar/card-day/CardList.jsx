import React, { useState } from 'react'
import finalGoal from "../../../assets/final-goal.svg";
import { ButtonsEditDelete } from '../../buttons/edit-delete/ButtonsEditDelete';
import { dayToday, monthToday, urlDownload } from "../../../constants";
import { getApi } from '../../../data/getApi';
import { saveAs } from 'file-saver';

export const CardList = (day, month, year, data, activeButton, description) => {

    /**
     * Logica de todas las tarjetas de los dias del calendario
     */
    const [showButtonEdit, setShowButtonEdit] = useState(false)
    const [showIdGoal, setShowIdGoal] = useState(-1)

    //Controlamos el filtrado de fechas, el objeto Date no añade en los meses el 0 delante, lo añadimos aqui
    const numMonth = (Number(month) + 1).toString().padStart(2, "0");
    const numDay = day.toString().padStart(2, "0");

    const handleShowButtonEditDelete = event => {
        setShowIdGoal({ id: event.currentTarget.id, classname: event.currentTarget.className })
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

    const downloadDocument = (filename) => {
        const downloadUrl = `http://localhost:5000/file/download/${filename}`;

        // Crear un enlace temporal y simular un clic para iniciar la descarga
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = filename; // Nombre del archivo que se descargará
        link.click();
    }


    return (
        <div className='data' onMouseLeave={activeOnMouseLeave}>
            {showButtonEdit && activeButton && <ButtonsEditDelete day={day} month={month} year={year} idGoal={showIdGoal} activeOnMouseLeave={activeOnMouseLeave} />}
            {data.dataLongGoals.map((goal2) => (
                <React.Fragment key={goal2._id}>
                    {year + "-" + numMonth + "-" + numDay === goal2.date &&
                        <div onClick={handleShowButtonEditDelete} className='long-goals' id={goal2._id} style={{ backgroundColor: styleGoals(goal2) }}>
                            <div>
                                <span>Objetivo Final</span>
                                <p>{description && goal2.description.length > 11 ? `${goal2.description.substring(0, 11)}...` : goal2.description}</p>
                            </div>
                            <img src={finalGoal} alt="final goal" />
                            {data.dataActivities.map((activity, index) => (
                                goal2._id === activity.ref_goal &&
                                <div key={index}>
                                    <div>{activity.description}</div>
                                    <button onClick={(e) => downloadDocument(activity.filename)}>Descargar</button>
                                </div>
                            ))}
                        </div>
                    }
                    {data.dataShortGoals.map((goal1) => (
                        year + "-" + numMonth + "-" + numDay === goal1.date &&
                        goal2._id == goal1.ref_long_goals &&

                        <div onClick={handleShowButtonEditDelete} className="short-goals" id={goal1._id} style={{ backgroundColor: styleGoals(goal2) }}>
                            {goal1.start_time != "" && goal1.end_time != "" ?
                                `${goal1.start_time} a ${goal1.end_time}` : goal1.start_time}
                            <span>{description && goal1.description.length > 17 ? goal1.description.substring(0, 17) + "..." : goal1.description}</span>
                            {data.dataActivities.map((activity, index) => (
                                goal1._id === activity.ref_goal &&
                                <div key={index}>
                                    <div>{activity.description}</div>
                                    <button onClick={(e) => downloadDocument(activity.filename)}>Descargar</button>
                                </div>
                            ))}
                        </div>

                    ))}
                </React.Fragment>
            ))}
        </div>

    )
}
