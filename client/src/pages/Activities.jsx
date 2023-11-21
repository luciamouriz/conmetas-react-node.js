import { CardActivity } from "../components/calendar/cards/CardActivity"
import { getActivities } from "../data/getActivities"
import { getLongGoals } from "../data/getLongGoals"
import { getShortGoals } from "../data/getShortGoals"
import triangle from "../assets/triangle.svg";
import { Input } from "../components/inputs/Input";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { TertiaryButton } from "../components/buttons/TertiaryButton";
import { SecondaryButton } from "../components/buttons/SecondaryButton";
import './activities.scss';

export const Activities = () => {

    const dataActivities = getActivities()
    const dataLongGoals = getLongGoals()
    const dataShortGoals = getShortGoals()

    //UI
    const [inputDate, setInputDate] = useState('');
    const [inputSearch, setInputSearch] = useState('');
    const [sortBy, setSortBy] = useState(false);
    const [dataFilterActivities, setDataFilterActivities] = useState([]);



    //Sacamos las metas que tienen actividades
    const filteredShortGoalsActivities = dataShortGoals.filter((goal) => {
        return dataActivities.some((activity) => activity.ref_goal === goal._id);
    });

    const filteredLongGoalsActivities = dataLongGoals.filter((goal) => {
        return dataActivities.some((activity) => activity.ref_goal === goal._id);
    });

    //Las unimos 
    const goalsMix = filteredShortGoalsActivities.concat(filteredLongGoalsActivities)

    //Sacamos las actividades 
    const filteredActivitiesActivities = dataActivities.filter((activity) => {
        return goalsMix.some((goal) => activity.ref_goal === goal._id);
    });


    const filterGoals = () => {

        if (inputDate === '' && inputDate === '') {
            setDataFilterActivities(filteredActivitiesActivities.sort((a, b) => {
                return sortBy ? new Date(b.date) - new Date(a.date) : new Date(a.date) - new Date(b.date);
            }));
        }

        if (inputDate !== '') {
            const filterDateActivities = filteredActivitiesActivities.filter((activity) => activity.date === inputDate && (inputSearch !== '' ? activity.description.toLowerCase().includes(inputSearch.toLowerCase()) : activity.date === inputDate))
            setDataFilterActivities(filterDateActivities.sort((a, b) => new Date(b.date) - new Date(a.date)))
        }

        if (inputSearch !== '') {
            const filterSearchActivities = filteredActivitiesActivities.filter((activity) => activity.title.toLowerCase().includes(inputSearch.toLowerCase()) && (inputDate !== '' ? activity.date === inputDate : activity.title.toLowerCase().includes(inputSearch.toLowerCase())))
            setDataFilterActivities(filterSearchActivities.sort((a, b) => {
                return sortBy ? new Date(b.date) - new Date(a.date) : new Date(a.date) - new Date(b.date);
            }));
        }

    }


    useEffect(() => {
        filterGoals()
    }, [inputDate, inputSearch, sortBy, dataLongGoals, dataShortGoals])

    const handleClear = () => {
        setInputDate('')
        setInputSearch('')
    }

    const handleSortBy = () => {
        sortBy === true ? setSortBy(false) : setSortBy(true)
    }

    return (
        <main>
            <div className="page-activities">
                <h3 className='title'><img className="icon-triangle" src={triangle} alt="triangle"/> Todas las actividades</h3>
                <div className="filter-search">
                    <div>
                        <label htmlFor="search">Buscar por titulo de la actividad</label>
                        <Input id="search" value={inputSearch} placeholder={"Palabra clave de titulo"} onChange={(e) => setInputSearch(e.target.value)} classname={"input-search"} />
                    </div>
                    <div>
                        <label htmlFor="date">Fecha de la actividad</label>
                        <Input id="date" value={inputDate} type={"date"} onChange={(e) => setInputDate(e.target.value)} />
                    </div>
                    <TertiaryButton name={"Limpiar Campos"} handleClick={handleClear} />
                </div>
                <SecondaryButton name={"Ordenar"} handleClick={handleSortBy}>
                    <p>&#8693;</p>
                </SecondaryButton>
                {dataFilterActivities.length > 0 ?
                    <div className="all-activities">
                        {dataFilterActivities.map((activity) => {
                            const goal = goalsMix.find((goal) => goal._id === activity.ref_goal);
                            return (<CardActivity goal={goal} activity={activity} />)
                        })}
                    </div> : <p className="no-activities">NO HAY NINGUNA ACTIVIDAD. <br />AÑADE UNA ACTIVIDAD ASOCIADA A UNA META EN <Link to={"/calendar"}>CALENDARIO</Link></p>}
            </div>
        </main>
    )
}
