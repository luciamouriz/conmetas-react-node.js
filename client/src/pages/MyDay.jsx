import { CardGoals } from '../components/calendar/cards/CardGoals';
import triangle from "../assets/triangle.svg";
import spring from "../assets/flowers.svg";
import { months, dayToday, monthToday, yearToday, pathUsers, pathUserLinks } from "../generic";
import { getLongGoals } from '../data/getLongGoals';
import { getShortGoals } from '../data/getShortGoals';
import { Card } from '../components/calendar/cards/Card';
import { getActivities } from '../data/getActivities';
import { CardActivities } from '../components/calendar/cards/CardActivities';
import { Panel } from '../components/panel/Panel';
import { useEffect, useState } from 'react';
import { getApi } from '../data/getApi';
import platformIcons from '../platformIcons';

export const MyDay = () => {

  const dataShortGoals = getShortGoals();
  const dataLongGoals = getLongGoals();
  const dataActivities = getActivities();
  const [imageLinks, setImageLinks] = useState([])

  useEffect(() => {

    getApi(localStorage.getItem("user_id"), pathUserLinks).then((response) => {
      const newData = response.data.filter((d) => d);
      setImageLinks(newData[0]);
    })


  }, []);


  const itemCount = 6;
  let listGoals = [];
  let day = dayToday;
  const nextMonth = new Date(yearToday, monthToday + 1, 1);
  let ultimoDiaMes = new Date(nextMonth - 1);

  for (let i = 1; i <= itemCount; i++) {
    if (day === dayToday) {
      listGoals = [...listGoals, <CardGoals day={day} month={monthToday} year={yearToday} classname={'days-myday active'} data={{ dataShortGoals: dataShortGoals, dataLongGoals: dataLongGoals, dataActivities: dataActivities }} />]
    } else {
      if (day > ultimoDiaMes.getDate()) {
        listGoals = [...listGoals, <Card classname={'days-myday-disabled'} />]
      } else {
        listGoals = [...listGoals, <CardGoals day={day} month={monthToday} year={yearToday} classname={'days-myday'} data={{ dataShortGoals: dataShortGoals, dataLongGoals: dataLongGoals, dataActivities: dataActivities }} />]

      }
    }
    day = day + 1;
  }

  //Filtrado de actividades
  const filteredActivities = dataActivities.filter((activity) => {
    return Number(activity.date.substring(10, 8)) < dayToday
  });

  ////Ordenar por fecha
  const sortedDates = filteredActivities.sort((a, b) => {
    return new Date(a.date) - new Date(b.date);
  });

  //Filtrado de los objetivos
  const filteredShortGoals = dataShortGoals.filter((goal) => {
    return sortedDates.filter((activity) => {
      return activity.ref_goal == goal._id
    })
  })

  const filteredLongGoals = dataLongGoals.filter((goal) => {
    return sortedDates.filter((activity) => {
      return activity.ref_goal == goal._id
    })
  })



  return (
    <main>
      <div className='date-today'>
        <p className='today'>HOY ES</p>
        <p className='date'>{dayToday} {months[monthToday]} {yearToday}</p><img src={spring} />
        <p className='phrase'>Céntrate hacia donde quieres ir, no en lo que temes</p>
      </div>
      <div className='recent-goals'>
        <p className='title-goals'><img src={triangle} />  Proximos Objetivos </p>
        {listGoals}
      </div>
      <div className='recent-activities'>
        <p className='title-goals'><img src={triangle} /> Ultimas actividades añadidas </p>
        <CardActivities dataActivities={sortedDates} dataShortGoals={filteredShortGoals} dataLongGoals={filteredLongGoals} />
      </div>
      <div className='recent-panel'>
        <h2 className='title-goals'><img src={triangle} /> Panel Motivacional
          <p>Añade fotografías que te motiven para llegar a tu meta final</p>
        </h2>
        <Panel />
      </div>
      <div className='recent-activities'>
        <p className='title-goals'><img src={triangle} /> Enlaces de interes </p>
        <div className='img-links'>
          {/* Recorremos el objeto de imagenes [clave, valor] que esta en el archivo platformIcons.js, 
          despues asignamos la clave en imageLinks porque van a coincidir en nombre, por eso es 
          IMPORTANTE, añadir el nombre igual en la imagen y en bse de datos, asi se hara automaticamente si queremos añadir mas redes*/}
          {Object.entries(platformIcons).map(([platform, icon]) => (
            <a href={`${imageLinks[platform]}`} target="_blank">
              <img key={platform} src={icon} alt={platform} />
            </a>
          ))}

        </div>
      </div>
    </main>
  )
}
