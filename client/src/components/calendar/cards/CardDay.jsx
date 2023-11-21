import { ButtonAdd } from '../../buttons/add/ButtonAdd'
import { ButtonAddDisabled } from '../../buttons/add/ButtonAddDisabled'
import { Card } from './Card';
import { CardList } from './CardList';
import './card-day.scss';

export const CardDay = ({ day, month, year, classname, data, calendarMobile }) => {
    
    return (

        <>
            {calendarMobile ?
                <div className='mobile-day'><a href={`#${day}`}>{day}</a>
                    {CardList(day, month, year, data, classname !== "disabled" ? true : false, calendarMobile)}
                </div>

                :
                <Card day={day} classname={classname}>
                    {classname === "disabled" ? <ButtonAddDisabled /> : <ButtonAdd day={day} month={month} year={year} calendarMobile={calendarMobile}/>}

                    {/* Metodo que cargara todas las metas a corto y largo plazo, le pasaremos el dia, mes y año, los datos de metas 
            cortas y largas , si es el mini calendario o no y si esta en pantalla PC o movil */}
                    {CardList(day, month, year, data, true, calendarMobile)}
                    {/*  <ButtonSeeMore day={day} /> */}
                </Card>
            }
        </>
    )
}
