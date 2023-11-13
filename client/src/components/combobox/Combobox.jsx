
import arrow from "../../assets/arrow-combo.svg"
import { dayToday, monthToday, validateNewDate, yearToday } from "../../generic";

export const Combobox = ({ id, onChange, value, name, data }) => {

    return (
        <select id={id} onChange={onChange} value={value} className='combobox' style={{
            WebkitAppearance: 'none',
            MozAppearance: 'none',
            appearance: 'none',
            backgroundImage: `url(${arrow})`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: '96%',
        }}>
            <option value={0}>{name}</option>
            {data.map((data, index) => {
                const date = validateNewDate(data.date);//Convertimos la fecha en DATE para sacar dia y mes
                return (
                    dayToday < date.getDate().toString() && monthToday <= date.getMonth() &&/*  yearToday <= date.getFullYear() && */
                    <option option key = { index } value = { data._id } > { data.description }</option>
    )
})}

        </select >


    )
}
