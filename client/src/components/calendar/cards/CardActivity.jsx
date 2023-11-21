import { downloadDocument, months, validateNewDate, yearToday } from "../../../generic"
import download from "../../../assets/download.svg"
import link from "../../../assets/link.svg"
import './card-activity.scss';

export const CardActivity = ({ goal, activity }) => {


    const date = validateNewDate(goal.date)

    return (
        <div className="card-activity">
            {goal &&
                <div className="goal" style={{ backgroundColor: goal.color }} >
                    <p className="date">{`${goal.date.substring(10, 8).replace(/(^|-)0+/g, '\$1')} ${months[date.getMonth()]} ${goal.date.substring(0, 4).replace(/(^|-)0+/g, '\$1')}`}</p>
                    <div className="goal-description">
                        {goal.ref_long_goals ? <p className="card-activity-title">Meta Corta</p> : <p className="card-activity-title">Meta Final</p>}
                        <p>{goal.description}</p>
                    </div>
                    <div className="activity-description">
                        <p className="card-activity-title">Actividad</p>
                        <p className="activity-title">{activity.title}</p>
                        <p>{activity.description}</p>
                        <div className="download">
                            {activity.link && <a href={activity.link}><img src={link} alt="Enlace"/></a>}
                            {activity.ref_file && <button className="filename" onClick={(e) => downloadDocument(activity.ref_file)}>
                                <img src={download} alt={"Descarga"} />
                            </button>}
                        </div>
                    </div>

                </div>}


        </div>



    )
}
