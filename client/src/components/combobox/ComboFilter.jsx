import React from 'react'
import arrow from "../../assets/arrow-combo.svg"



export const ComboFilter = ({ handleChange }) => {


  return (
    <select onChange={handleChange} className='combobox calendar-filter' style={{
      WebkitAppearance: 'none',
      MozAppearance: 'none',
      appearance: 'none',
      backgroundImage: `url(${arrow})`,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: '96%',
    }}>
      <option value={0}>Días activos</option>
      <option value={1}>Días inactivos</option>
      <option value={2}>Todos los días</option>
      
    </select>
  )
}
