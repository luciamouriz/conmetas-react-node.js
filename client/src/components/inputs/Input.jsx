
import PropTypes from 'prop-types';
import './inputs.scss';
export const Input = ({ id, onBlur,onChange, value, classname, type, placeholder, maxlength, style }) => {


    return (
        <input
            id={id}
            className={classname === undefined ? "input" : `input ${classname}`}
            placeholder={placeholder}
            accept="image/*"
            value={value}
            type={type === undefined ? "text" : type}
            onChange={onChange}
            maxLength={maxlength}
            style={style}
            onBlur={onBlur}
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
