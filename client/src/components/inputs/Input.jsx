
import PropTypes from 'prop-types';
export const Input = ({ onChange, value, classname, type, placeholder, maxlength, style}) => {


    /* const handleChange = event => {
        onChange(event.target.value)
    } */

    return (
        <input
            className={classname === undefined ? "input" : `input ${classname}`}
            placeholder={placeholder}
            accept="image/*"
            value={value}
            type={type === undefined ? "text" : type}
            onChange={onChange}
            maxLength={maxlength}
            style={style}
           /*  readOnly={text.length >= maxLength} */
        />

    )


}

Input.propTypes = {
    onChange: PropTypes.func,
    value: PropTypes.string,
    classname: PropTypes.string,
    type: PropTypes.string
};
