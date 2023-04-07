import { ButtonAdd } from '../../buttons/add/ButtonAdd';
import { CardList } from './CardList';

export const CardRectangle = ({ day, month, year, data, dayWeek }) => {

    /**
     * Calendario de dias con todos los objetivos que hayas añadido
     */
    return (
        <div id={day} className='card-rectangle'>
            <div className='day'>
                <p>{dayWeek}</p>
                <p className='num-day'>{day}</p>
            </div>
            {CardList(day, month, year, data.dataShort, data.dataLong)}
            <ButtonAdd day={day} month={month} year={year} />
        </div>

    )
}
