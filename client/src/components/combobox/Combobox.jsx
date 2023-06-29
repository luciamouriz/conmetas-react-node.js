
import arrow from "../../assets/arrow-combo.svg"

export const Combobox = ({ onChange, value, name, data }) => {
    return (
        <select onChange={onChange} value={value} className='combobox' style={{
            WebkitAppearance: 'none',
            MozAppearance: 'none',
            appearance: 'none',
            backgroundImage: `url(${arrow})`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: '96%',
        }}>
            <option value="0">{name}</option>
            {data && data.map((data, index) =>
                <option key={index} value={data._id}>{data.description}</option>
            )}

        </select>
    )
}
