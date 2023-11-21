import './card-day.scss';
export const Card = ({ day, classname, children }) => {
    
    return (

        <div className={`card-day ${classname}`}>
            <p className="num-day"><a href={`#${day}`}>{day}</a></p>
            {children}
        </div>

    )
}
