import React from 'react'
import './buttons.scss';
export const PrimaryButton = ({ children, handleClick, name }) => {
    
    return (
        <button onClick={handleClick} className="btn-primary">{children}{name}</button>
    )
}
