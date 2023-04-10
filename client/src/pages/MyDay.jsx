import React from 'react'

export const MyDay = () => {

  let today = new Date()
  let dayToday = today.getDate();
  let monthToday = today.getMonth();
  let yearToday = today.getFullYear();
  const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

  return (
    <main>
      <div className='date-today'>
        <p className='today'>HOY ES</p>
        <p className='date'>{dayToday} {months[monthToday]} {yearToday}</p>
        <p className='phrase'>Céntrate hacia donde quieres ir, no en lo que temes</p>
      </div>



      
    </main>
  )
}
