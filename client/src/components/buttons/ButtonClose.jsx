import React from 'react'
import './buttons.scss';
export const ButtonClose = ({ children, handleClick, classname }) => {
    return (
        <button onClick={handleClick} className={classname ? classname : "btn-close"}>{children}✕</button>
    )
}
