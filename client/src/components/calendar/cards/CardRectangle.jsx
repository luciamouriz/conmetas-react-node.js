import { ButtonAdd } from '../../buttons/add/ButtonAdd';
import { CardList } from './CardList';
import { ButtonAddDisabled } from '../../buttons/add/ButtonAddDisabled'
import './card-rectangle.scss';

export const CardRectangle = ({ day, month, year, data, dayweek, classname }) => {

    /**
     * Calendario de dias con todos los objetivos que hayas añadido
     */

    return (

        <div id={day} className={`card-rectangle ${classname}`}>
            <div className='card-rectangle-day'>
                <p className='card-rectangle-week'>{dayweek}</p>
                <h2>{day}</h2>
            </div>

            {/* Metodo que cargara todas las metas a corto y largo plazo, le pasaremos el dia, mes y año, los datos de metas 
            cortas y largas , si es el mini calendario o no y si esta en pantalla PC o movil */}
            {CardList(day, month, year, data, false, false)}
            {classname !== "disabled" ? <ButtonAdd day={day} month={month} year={year} /> : <ButtonAddDisabled />}
        </div>

    )
}
