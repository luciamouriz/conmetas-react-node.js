
import PropTypes from 'prop-types';
export const Input = ({ onChange, value, classname, type }) => {

  
    /* const handleChange = event => {
        onChange(event.target.value)
    } */

    return (
        <input className={classname === undefined ? "input" : classname} accept="image/*" value={value} type={type === undefined ? "text" : type} onChange={onChange} />

    )

    
}

Input.propTypes = {
    onChange: PropTypes.func, 
    value: PropTypes.string, 
    classname: PropTypes.string, 
    type:  PropTypes.string
  };
