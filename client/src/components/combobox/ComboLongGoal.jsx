import { useRef } from "react";
import arrow from "../../assets/arrow-combo.svg"
import { getLongGoals } from '../../data/getLongGoals'


export const ComboLongGoal = ({ day, month, onChange, value }) => {

    let data = getLongGoals();
    const comboRef = useRef(null)


    const handleChange = event => {
        onChange(comboRef.current.value)
    }

    const handleClick = event => {

        if (comboRef.current.value === "0") {
            comboRef.current.classList.add('combobox-error')
        } else {
            comboRef.current.classList.remove('combobox-error')
        }
    }

    return (
        <select ref={comboRef} onClick={handleClick} onChange={handleChange} value={value} className='combobox' style={{
            WebkitAppearance: 'none',
            MozAppearance: 'none',
            appearance: 'none',
            backgroundImage: `url(${arrow})`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: '96%',
        }}>
            <option value="0">-Seleccionar Objetivo a largo plazo -</option>
            {data.map((data, index) =>
                day < data.date.toString().substring(8, 10) && month < data.date.toString().substring(6, 7) &&
                <option key={index} value={data._id}>{data.description}</option>
            )}

        </select>
    )
}
