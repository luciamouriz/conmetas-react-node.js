import { CardGoals } from '../components/calendar/cards/CardGoals';
import triangle from "../assets/triangle.svg";
import summer from "../assets/summer.svg";
import winter from "../assets/winter.svg";
import autumn from "../assets/autumn.svg";
import spring from "../assets/spring.svg";
import { months, dayToday, monthToday, yearToday, pathUserLinks, monthTodayN, pathUsers } from "../generic";
import { getLongGoals } from '../data/getLongGoals';
import { getShortGoals } from '../data/getShortGoals';
import { Card } from '../components/calendar/cards/Card';
import { getActivities } from '../data/getActivities';
import { CardActivity } from '../components/calendar/cards/CardActivity';
import { Panel } from '../components/panel/Panel';
import { useEffect, useState } from 'react';
import { getApi } from '../data/getApi';
import platformIcons from '../platformIcons';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from 'react-router-dom';


export const MyDay = ({ isDesktop }) => {

  const dataShortGoals = getShortGoals();
  const dataLongGoals = getLongGoals();
  const dataActivities = getActivities();
  const [imageLinks, setImageLinks] = useState([])
  const [phraseMotivational, setPhraseMotivational] = useState([])
  const userID = localStorage.getItem('user_id')
  let linksExist = false;

  getApi(localStorage.getItem("user_id"), pathUsers).then((response) => {
    setPhraseMotivational(response.data.phrase_motivational);
  })

  useEffect(() => {

    getApi(localStorage.getItem("user_id"), pathUserLinks).then((response) => {
      setImageLinks(response.data[0]);
    })


  }, []);


  const itemCount = 20;
  let listGoals = [];
  let day = dayToday;
  const nextMonth = new Date(yearToday, monthToday + 1, 1);
  let ultimoDiaMes = new Date(nextMonth - 1);

  for (let i = 1; i <= itemCount; i++) {
    if (day === dayToday) {
      listGoals = [...listGoals, <CardGoals day={day} month={monthToday} year={yearToday} classname={'myday-days active'} data={{ dataShortGoals: dataShortGoals, dataLongGoals: dataLongGoals, dataActivities: dataActivities }} />]
    } else {
      if (day > ultimoDiaMes.getDate()) {
        listGoals = [...listGoals, <Card classname={'myday-days-disabled'} />]
      } else {
        listGoals = [...listGoals, <CardGoals day={day} month={monthToday} year={yearToday} classname={'myday-days'} data={{ dataShortGoals: dataShortGoals, dataLongGoals: dataLongGoals, dataActivities: dataActivities }} />]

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
  //Filtrado de los objetivos

  const filteredShortGoalsActivities = dataShortGoals.filter((goal) => {
    return dataActivities.some((activity) => activity.ref_goal === goal._id && goal.ref_user === userID);
  });

  const filteredLongGoalsActivities = dataLongGoals.filter((goal) => {
    return dataActivities.some((activity) => activity.ref_goal === goal._id && goal.ref_user === userID);
  });

  const goalsMix = filteredShortGoalsActivities.concat(filteredLongGoalsActivities)

  const filteredActivitiesActivities = dataActivities.filter((activity) => {
    return goalsMix.some((goal) => activity.ref_goal === goal._id && goal.ref_user === userID);
  });

  let settingsActivities = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: isDesktop ? 5 : 1.2,
    slidesToScroll: 1,
    accessibility: true,
    draggable: true,
    touchMove: true,
    swipeToSlide: true,
  };

  let settingsGoals = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: isDesktop ? 6 : 1.7,
    slidesToScroll: 1,
    accessibility: true,
    draggable: true,
    touchMove: true,
    swipeToSlide: true,
  };

  const seasonYear = () => {
    if ((monthTodayN === 3 && dayToday >= 20) || (monthTodayN === 4) || (monthTodayN === 5 && dayToday <= 20)) {
      return <img src={spring} alt="Primavera" />;
    } else if ((monthTodayN === 6 && dayToday >= 21) || (monthTodayN === 7) || (monthTodayN === 8 && dayToday <= 22)) {
      return <img src={summer} alt="Verano" />;
    } else if ((monthTodayN === 9 && dayToday >= 23) || (monthTodayN === 10) || (monthTodayN === 11 && dayToday <= 20)) {
      return <img src={autumn} alt="Otoño" />;
    } else {
      return <img src={winter} alt="Invierno" />;
    }
  }


  return (
    <main>
      <div className='myday-date-today'>
        <h2 className='today'>HOY ES</h2>
        <div className='season'>
          <h1>{dayToday} {months[monthToday]} {yearToday}</h1>
          {seasonYear()}
        </div>
        <p className='phrase'>{phraseMotivational}</p>
      </div>
      <div className='myday-grid-blue'>
        <h3 className='title'><img src={triangle} className='icon-triangle' />  Proximos Objetivos </h3>
        <Slider {...settingsGoals}>
          {listGoals.map((day) => (
            <>{day}</>
          ))}
        </Slider>
      </div>
      <div className='myday-activity'>
        <h3 className='title'><img src={triangle} className='icon-triangle' /> Ultimas actividades añadidas </h3>
        {filteredActivitiesActivities.length > 0 ?
          <Slider {...settingsActivities}>
            {/** Primera coincidencia de 1 actividad por meta para que salgan todas las actividades de esa meta
            * Entonces al encontrar la primera se devuelve y asi, solo 1 por 1.*/ }
            {filteredActivitiesActivities.sort((a, b) => new Date(b.date) - new Date(a.date)).map((activity) => {
              const goal = goalsMix.find((goal) => goal._id === activity.ref_goal);
              return (<CardActivity goal={goal} activity={activity} />)
            })}
          </Slider> : <p className='no-activity'>TODAVIA NO TIENES ACTIVIDADES ASOCIADAS A NINGUNA META FINAL O META CORTA</p>}
      </div>
      <div className='myday-panel'>
        <h3 className='title'><img src={triangle} className='icon-triangle' /> Panel Motivacional
          <p>Añade fotografías que te motiven para llegar a tu meta final</p>
        </h3>
        <Panel />
      </div>
      <div className='myday-links'>
        <h3 className='title'><img src={triangle} className='icon-triangle' /> Enlaces de interes </h3>
        <div className='img-links'>

          {/* Recorremos el objeto de imagenes [clave, valor] que esta en el archivo platformIcons.js, 
          despues asignamos la clave en imageLinks porque van a coincidir en nombre, por eso es 
          IMPORTANTE, añadir el nombre igual en la imagen y en bse de datos, asi se hara automaticamente si queremos añadir mas enlaces*/}

          {imageLinks && Object.entries(platformIcons).map(([platform, icon]) => {
            if (imageLinks[platform] !== undefined && imageLinks[platform] !== "") {
              linksExist = true; // Si al menos un enlace cumple la condición, establece linksExist en true
              return (
                <a href={`${imageLinks[platform]}`} target="_blank">
                  <img key={platform} src={icon} alt={platform} />
                </a>
              );
            }
          })}
          {!linksExist && <p className='no-links'>PARA AÑADIR ENLACES CONSULTA TU <Link to={"/profile"}>PERFIL</Link></p>}
        </div>
      </div>
    </main>
  )
}
