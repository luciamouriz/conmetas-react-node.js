
import arrow from "../../assets/arrow-combo.svg"
import './combos.scss';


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
            {data.map((data, index) => (
                <option option key={index} value={data._id} > {data.description}</option>
            ))}

        </select >


    )
}
