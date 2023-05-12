
export const Card = ({ day, classname, children }) => {

    return (

        <div className={`card-day ${classname}`}>
            <div className="num-day">{day}</div>
            {children}
        </div>

    )
}
