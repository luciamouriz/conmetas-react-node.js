import React from 'react'

export const ButtonClose = ({ children, handleClick, classname }) => {
    return (
        <button onClick={handleClick} className={classname ? classname : "btn-close"}>{children}✕</button>
    )
}
