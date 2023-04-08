import { ButtonAdd } from '../../buttons/add/ButtonAdd';
import { CardList } from './CardList';
import { ButtonAddDisabled } from '../../buttons/add/ButtonAddDisabled'
export const CardRectangle = ({ day, month, year, data, dayweek, classname }) => {

    /**
     * Calendario de dias con todos los objetivos que hayas añadido
     */

    return (

        <div id={day} className={`card-rectangle ${classname}`}>
            <div className='day'>
                <p>{dayweek}</p>
                <p className='num-day'>{day}</p>
            </div>
            {CardList(day, month, year, data.dataShort, data.dataLong, classname !== "disabled" ? true : false)} 
            {classname !== "disabled" ? <ButtonAdd day={day} month={month} year={year} /> : <ButtonAddDisabled />}
        </div>

    )
}
