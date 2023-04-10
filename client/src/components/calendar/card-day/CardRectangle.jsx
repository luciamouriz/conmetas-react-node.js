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
            
            {/* Metodo que cargara todas las metas a corto y largo plazo, le pasaremos el dia, mes y año, los datos de metas 
            cortas y largas , luego un control de si activamos el boton de editar y eliminar que solo estara activo 
            cuando los dias esten activos, luego otro control para que en el calendario completo se añada la descripcion completa
            de metas */}
            {CardList(day, month, year, data.dataShort, data.dataLong, classname !== "disabled" ? true : false, false)} 
            {classname !== "disabled" ? <ButtonAdd day={day} month={month} year={year} /> : <ButtonAddDisabled />}
        </div>

    )
}
