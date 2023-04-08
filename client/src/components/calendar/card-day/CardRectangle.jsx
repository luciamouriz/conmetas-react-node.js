import { ButtonAdd } from '../../buttons/add/ButtonAdd';
import { CardList } from './CardList';
import { ButtonAddDisabled } from '../../buttons/add/ButtonAddDisabled'
export const CardRectangle = ({ day, month, year, data, dayWeek, activeColor }) => {

    /**
     * Calendario de dias con todos los objetivos que hayas añadido
     */
    return (

        <div id={day} className={activeColor ? 'card-rectangle' : 'card-rectangle disabled-color'}>
            <div className='day'>
                <p>{dayWeek}</p>
                <p className='num-day'>{day}</p>
            </div>
            {CardList(day, month, year, data.dataShort, data.dataLong)} {/* Esto va a salir en color ARREGLAR */}
            {activeColor ? <ButtonAdd day={day} month={month} year={year} /> : <ButtonAddDisabled />}
        </div>

    )
}
