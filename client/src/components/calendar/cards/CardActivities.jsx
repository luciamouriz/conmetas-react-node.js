import { months, yearToday } from "../../../constants"
import download from "../../../assets/download.svg"
import link from "../../../assets/link.svg"

export const CardActivities = ({ dataActivity, dataGoal }) => {

    const day = dataActivity.date.substring(10, 8).replace(/(^|-)0+/g, '\$1')

    return (
        <div className='card-activity'>
            <div className="goal" >
                <h2>{`${day} ${months[Number(dataActivity.date.substring(7, 6)) - 1]} ${yearToday}`}</h2>
                {dataGoal.map((goal) => (
                   <p style={{ backgroundColor: goal.color }}>{goal._id === dataActivity.ref_goal && goal.description}</p>
                ))}
                
            </div>
            <hr />
            <div className="description">
                <h3>{dataActivity.title}</h3>
                <p>{dataActivity.description}</p>
            </div>
            <div className="download">
                <div className="filename"><img src={download} /></div>
                <a href={dataActivity.link}><img src={link} /></a>

            </div>
        </div>
    )
}
