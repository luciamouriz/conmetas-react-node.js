import { ButtonAdd } from '../../buttons/add/ButtonAdd'
import { ButtonSeeMore } from '../../buttons/see-more/ButtonSeeMore'
import { CardList } from './CardList';

export const Card = ({ day, month, year, classname, data }) => {

    return (

        <div className={classname}>
            <div className="num-day">{day}</div>
            <ButtonAdd day={day} month={month} year={year} />
            {CardList(day, month, year, data.dataShort, data.dataLong)}
            <ButtonSeeMore day={day} />
        </div>

    )
}
