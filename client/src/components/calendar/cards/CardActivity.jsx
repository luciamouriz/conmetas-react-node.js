import { downloadDocument, months, user_id, yearToday } from "../../../generic"
import download from "../../../assets/download.svg"
import link from "../../../assets/link.svg"

export const CardActivity = ({ goal, activity, color }) => {




    return (
        <div className="card-activity">
            {goal &&
                <div className="goal" style={{ backgroundColor: color }} >
                    <p className="date">{`${goal.date.substring(10, 8).replace(/(^|-)0+/g, '\$1')} ${months[Number(goal.date.substring(7, 6)) - 1]} ${yearToday}`}</p>
                    <div className="goal-description">
                        {goal.color ? <p className="card-activity-title">Meta Final</p> : <p className="card-activity-title">Meta Corta</p>}
                        <p>{goal.description}</p>
                    </div>
                    <div className="activity-description">
                        <p className="card-activity-title">Actividad</p>
                        <p className="activity-title">{activity.title}</p>
                        <p>{activity.description}</p>
                        <div className="download">
                            <a href={activity.link}><img src={link} /></a>
                            <button className="filename" onClick={(e) => downloadDocument(activity.filename)}>
                                <img src={download} alt={"Descarga"} />
                            </button>
                            {/* <div className="filename"><img src={download} /></div> */}
                        </div>
                    </div>

                </div>}


        </div>



    )
}
