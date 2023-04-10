import React from 'react'
import { CardGoals } from '../components/calendar/card-day/CardGoals';
import { GetShortGoals } from '../components/data/GetShortGoals';
import { GetLongGoals } from '../components/data/GetLongGoals';
import triangle from "../assets/triangle.svg"

export const MyDay = () => {

  let today = new Date()
  let dayToday = today.getDate();
  let monthToday = today.getMonth();
  let yearToday = today.getFullYear();

  const dataShortGoals = GetShortGoals();
  const dataLongGoals = GetLongGoals();
  const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

  const itemCount = 5;
  let listItems = [];
  let day = dayToday;
  
  for (let i = 1; i <= itemCount; i++) {
    listItems = [...listItems, <CardGoals day={day} month={monthToday} year={yearToday} classname={'days-myday'} data={{dataShort: dataShortGoals, dataLong: dataLongGoals}}/>]
    day = day + 1;
  }

  return (
    <main>
      <div className='date-today'>
        <p className='today'>HOY ES</p>
        <p className='date'>{dayToday} {months[monthToday]} {yearToday}</p>
        <p className='phrase'>Céntrate hacia donde quieres ir, no en lo que temes</p>
      </div>
      
      <div className='recent-goals'>
      <p className='title-goals'>Objetivos <img src={triangle} /> {months[monthToday]}</p>
        {listItems}
      </div>
    </main>
  )
}
