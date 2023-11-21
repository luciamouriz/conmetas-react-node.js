import React from 'react'
import './textarea.scss';
export const TextArea = ({ onChange, value, maxlength }) => {

    return (
        <textarea maxlength={maxlength} onChange={onChange} value={value}></textarea>
    )
}
