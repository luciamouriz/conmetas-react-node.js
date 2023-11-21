import React from 'react'
import './buttons.scss';
export const SecondaryButton = ({ children, handleClick, name }) => {
    return (
        <button onClick={handleClick} className="btn-secondary"> {name} {children}</button>
    )
}
