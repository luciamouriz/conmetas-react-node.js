import React from 'react'
import arrow from "../../assets/arrow-combo.svg"
import './combos.scss';


export const ComboFilter = ({ handleChange, value }) => {


  return (
    <select onChange={handleChange} value={value} className='combobox calendar-filter' style={{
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
