import { ButtonAdd } from '../../buttons/add/ButtonAdd'
import { ButtonAddDisabled } from '../../buttons/add/ButtonAddDisabled'
import { ButtonSeeMore } from '../../buttons/see-more/ButtonSeeMore'
import { Card } from './Card';
import { CardList } from './CardList';

export const CardDay = ({ day, month, year, classname, data }) => {

    return (

        <Card day={day} classname={classname}>
            {classname === "disabled" ? <ButtonAddDisabled /> : <ButtonAdd day={day} month={month} year={year} />}

            {/* Metodo que cargara todas las metas a corto y largo plazo, le pasaremos el dia, mes y año, los datos de metas 
            cortas y largas , luego un control de si activamos el boton de editar y eliminar que solo estara activo 
            cuando los dias esten activos, luego otro control para que en el calendario completo se añada la descripcion completa
            de metas */}
            {CardList(day, month, year, data.dataShort, data.dataLong, classname !== "disabled" ? true : false, true)}
            <ButtonSeeMore day={day} />
        </Card>

    )
}
