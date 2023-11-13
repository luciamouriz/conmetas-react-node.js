import arrow from "../../assets/arrow-combo.svg"
import { getLongGoals } from '../../data/getLongGoals'
import { getShortGoals } from "../../data/getShortGoals";
import { validateNewDate, yearToday } from "../../generic";


export const ComboGoal = ({ id, day, month, year, onChange, value, name, longGoal }) => {

    let data = longGoal ? getLongGoals() : getShortGoals();

    return (
        <select id={id} onChange={onChange} value={value} className='combobox' style={{
            WebkitAppearance: 'none',
            MozAppearance: 'none',
            appearance: 'none',
            backgroundImage: `url(${arrow})`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: '96%',
        }}>

            {/* Sacamos solo las metas largas con fecha mayor a meta corta.  */}
            <option value={0}>{name}</option>
            {data.map((data, index) => {
                const date = validateNewDate(data.date);//Convertimos la fecha en DATE para sacar dia y mes
                return (
                    day < date.getDate().toString() && month <= date.getMonth() && year <= date.getFullYear() &&
                    <option key={index} value={data._id}>{data.description}</option>
                )
            })}

        </select>
    )
}
