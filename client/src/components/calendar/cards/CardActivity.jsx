import { downloadDocument, months, user_id, validateNewDate, yearToday } from "../../../generic"
import download from "../../../assets/download.svg"
import link from "../../../assets/link.svg"

export const CardActivity = ({ goal, activity, color }) => {


    const date =  validateNewDate(goal.date)

    return (
        <div className="card-activity">
            {goal &&
                <div className="goal" style={{ backgroundColor: color }} >
                    <p className="date">{`${goal.date.substring(10, 8).replace(/(^|-)0+/g, '\$1')} ${months[date.getMonth()]} ${yearToday}`}</p>
                    <div className="goal-description">
                        {goal.color ? <p className="card-activity-title">Meta Final</p> : <p className="card-activity-title">Meta Corta</p>}
                        <p>{goal.description}</p>
                    </div>
                    <div className="activity-description">
                        <p className="card-activity-title">Actividad</p>
                        <p className="activity-title">{activity.title}</p>
                        <p>{activity.description}</p>
                        <div className="download">
                            {activity.link && <a href={activity.link}><img src={link} /></a>}
                            <button className="filename" onClick={(e) => downloadDocument(activity.ref_file)}>
                                <img src={download} alt={"Descarga"} />
                            </button>
                            {/* <div className="filename"><img src={download} /></div> */}
                        </div>
                    </div>

                </div>}


        </div>



    )
}
