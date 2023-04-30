import React from 'react'
import { CardGoals } from '../components/calendar/card-day/CardGoals';
import triangle from "../assets/triangle.svg";
import spring from "../assets/flowers.svg";
import { months, dayToday, monthToday, yearToday } from "../constants";
import { getLongGoals } from '../data/getLongGoals';
import { getShortGoals } from '../data/getShortGoals';
import { Card } from '../components/calendar/card-day/Card';

export const MyDay = () => {

  const dataShortGoals = getShortGoals();
  const dataLongGoals = getLongGoals();

  function obtenerUltimoDiaMes(anio, mes) {
    // Crear una nueva instancia de Date con el primer día del siguiente mes
    let nextMonth = new Date(anio, mes + 1, 1);
    // Restarle 1 día para obtener el último día del mes actual
    let ultimoDiaMes = new Date(nextMonth - 1);
    // Devolver el día del mes
    return ultimoDiaMes.getDate();
  }

  const itemCount = 6;
  let listItems = [];
  let day = dayToday;
  const nextMonth = new Date(yearToday, monthToday + 1, 1);
  let ultimoDiaMes = new Date(nextMonth - 1);

  for (let i = 1; i <= itemCount; i++) {
    if (day === dayToday) {
      listItems = [...listItems, <CardGoals day={day} month={monthToday} year={yearToday} classname={'days-myday active'} data={{ dataShort: dataShortGoals, dataLong: dataLongGoals }} />]
    } else {
      if (day > ultimoDiaMes.getDate()) {
        listItems = [...listItems, <Card classname={'days-myday-disabled'}/>]
      } else {
        listItems = [...listItems, <CardGoals day={day} month={monthToday} year={yearToday} classname={'days-myday'} data={{ dataShort: dataShortGoals, dataLong: dataLongGoals }} />]
      }
    }
    day = day + 1;
  }

  return (
    <main>
      <div className='date-today'>
        <p className='today'>HOY ES</p>
        <p className='date'>{dayToday} {months[monthToday]} {yearToday}</p><img src={spring} />
        <p className='phrase'>Céntrate hacia donde quieres ir, no en lo que temes</p>
      </div>
      <div className='recent-goals'>
        <p className='title-goals'>Objetivos <img src={triangle} /> {months[monthToday]}</p>
        {listItems}
      </div>
      <div className='recent-goals'>
        <p className='title-goals'>Actividades <img src={triangle} /> {months[monthToday]}</p>
        {listItems}
      </div>
    </main>
  )
}
