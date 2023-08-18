import { downloadDocument, months,  user_id, yearToday } from "../../../generic"
import download from "../../../assets/download.svg"
import link from "../../../assets/link.svg"

export const CardActivities = ({ dataActivities, dataShortGoals, dataLongGoals }) => {

    console.log(dataActivities)
    //Filtrado de los objetivos

    const filteredShortGoals = dataShortGoals.filter((goal) => {
        return dataActivities.some((activity) => activity.ref_goal === goal._id && goal.ref_user === user_id);
    });

    const filteredLongGoals = dataLongGoals.filter((goal) => {
        return dataActivities.some((activity) => activity.ref_goal === goal._id && goal.ref_user === user_id);
    });

    const goalsMix = filteredShortGoals.concat(filteredLongGoals)

    const filteredActivities = dataActivities.filter((activity) => {
        return goalsMix.some((goal) => activity.ref_goal === goal._id && goal.ref_user === user_id);
    });



    /**
     * En el return encontramos la primera coincidencia de 1 actividad por meta para que salgan todas las actividades de esa meta
     * Entonces al encontrar la primera se devuelve y asi, solo 1 por 1.
     */

    return (
        <div className="all-activities">
            {filteredActivities.sort((a, b) => new Date(b.date) - new Date(a.date)).map((activity) => {
                const goal = goalsMix.find((goal) => goal._id === activity.ref_goal);
                //Añadir color de los objetivos largos a los cortos
                let color;
                dataLongGoals.map((goal2) => {
                    if (goal2._id === goal.ref_long_goals) {
                        color = goal2.color
                    } else {
                        color = goal.color
                    }
                })
                return (
                    <div className="card-activity">
                        {goal && (
                            <div className="goal" style={{ backgroundColor: color }} >
                                {goal.color ? <p>Objetivo final</p> : <p>Objetivo Corto</p>}
                                <h3>{`${goal.date.substring(10, 8).replace(/(^|-)0+/g, '\$1')} ${months[Number(goal.date.substring(7, 6)) - 1]} ${yearToday}`}</h3>
                                <p>{goal.description}</p>
                            </div>
                        )}
                        <hr />
                        <div className="description">
                            <h3>{activity.title}</h3>
                            <p>{activity.description}</p>
                        </div>
                        <div className="download">
                            <button className="filename" onClick={(e) => downloadDocument(activity.filename)}>
                                <img src={download} alt={"Descarga"} />
                            </button>
                            {/* <div className="filename"><img src={download} /></div> */}
                            <a href={activity.link}><img src={link} /></a>
                        </div>
                    </div>
                );
            })}
        </div>

    )
}
