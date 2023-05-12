import { months, yearToday } from "../../../constants"

export const CardActivities = ({ dataActivity }) => {

    const day = dataActivity.date.substring(10, 8).replace(/(^|-)0+/g, '\$1')


    return (
        <div className='myday-activity'>
            <h2>{`${day} ${months[Number(dataActivity.date.substring(7, 6)) - 1]} ${yearToday}`}</h2>
            <hr />
            <div className="description">
                <h3>{dataActivity.title}</h3>
                <p>{dataActivity.description}</p>
            </div>
            <hr />
            <div className="download">
                <a href={dataActivity.link}>Link</a>
                <p>{dataActivity.filename}</p>
            </div>
        </div>
    )
}
