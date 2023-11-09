import { CardActivity } from "../components/calendar/cards/CardActivity"
import { getActivities } from "../data/getActivities"
import { getLongGoals } from "../data/getLongGoals"
import { getShortGoals } from "../data/getShortGoals"
import triangle from "../assets/triangle.svg";
import { Combobox } from "../components/combobox/Combobox";
import { Input } from "../components/inputs/Input";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export const Activities = () => {

    const dataActivities = getActivities()
    const dataLongGoals = getLongGoals()
    const dataShortGoals = getShortGoals()
    const userID = localStorage.getItem('user_id')

    //UI
    const [comboboxLongGoals, setComboboxLongGoals] = useState(0);
    const [comboboxShortGoals, setComboboxShortGoals] = useState(0);
    const [inputDate, setInputDate] = useState('');
    const [inputSearch, setInputSearch] = useState('');

    const [dataFilterActivities, setDataFilterActivities] = useState([]);


    const handleComboLongGoals = (e) => {
        setComboboxLongGoals(e.target.value);
        setComboboxShortGoals(0);
    };

    const handleComboShortGoals = (e) => {
        setComboboxShortGoals(e.target.value);
        setComboboxLongGoals(0);
    };

    //Sacamos las metas que tienen actividades
    const filteredShortGoalsActivities = dataShortGoals.filter((goal) => {
        return dataActivities.some((activity) => activity.ref_goal === goal._id && goal.ref_user === userID);
    });

    const filteredLongGoalsActivities = dataLongGoals.filter((goal) => {
        return dataActivities.some((activity) => activity.ref_goal === goal._id && goal.ref_user === userID);
    });

    //Las unimos 
    const goalsMix = filteredShortGoalsActivities.concat(filteredLongGoalsActivities)

    //Sacamos las actividades 
    const filteredActivitiesActivities = dataActivities.filter((activity) => {
        return goalsMix.some((goal) => activity.ref_goal === goal._id && goal.ref_user === userID);
    });


    const filterGoals = () => {


        if (comboboxShortGoals === 0 && comboboxLongGoals === 0 && inputDate === '' && inputDate === '') {
            setDataFilterActivities(filteredActivitiesActivities.sort((a, b) => new Date(b.date) - new Date(a.date)))
        }

        if (comboboxShortGoals !== 0) {
            const filterComboShort = filteredActivitiesActivities.filter((activity) => activity.ref_goal == comboboxShortGoals)
            setDataFilterActivities(filterComboShort.sort((a, b) => new Date(b.date) - new Date(a.date)))
        }

        if (comboboxLongGoals !== 0) {
            const filterComboLong = filteredActivitiesActivities.filter((activity) => activity.ref_goal == comboboxLongGoals)
            console.log(comboboxLongGoals)
            console.log(filteredActivitiesActivities)
            setDataFilterActivities(filterComboLong.sort((a, b) => new Date(b.date) - new Date(a.date)))
        }


        if (inputDate !== '') {
            const filterDateActivities = filteredActivitiesActivities.filter((activity) => activity.date === inputDate)
            setDataFilterActivities(filterDateActivities.sort((a, b) => new Date(b.date) - new Date(a.date)))
        }


        if (inputSearch !== '') {
            const filterSearchActivities = filteredActivitiesActivities.filter((goal) => goal.title.toLowerCase().includes(inputSearch.toLowerCase()))
            setDataFilterActivities(filterSearchActivities.sort((a, b) => new Date(b.date) - new Date(a.date)))
        }

    }



    useEffect(() => {
        filterGoals()

    }, [comboboxShortGoals, comboboxLongGoals, inputDate, inputSearch, dataLongGoals, dataShortGoals])




    return (
        <main>
            <div className="page-activities">
                <h3 className='title'><img className="icon-triangle" src={triangle} /> Todas las actividades</h3>
                <div className="filter-flex">
                    <div className="filter-search">
                        <div>
                            <label>Buscar por titulo</label>
                            <Input placeholder={"Palabra clave de titulo"} onChange={(e) => setInputSearch(e.target.value)} classname={"input-search"} />
                            {/* <img src={imgSearch} /> */}
                        </div>
                        <div>
                            <label>Fecha</label>
                            <Input type={"date"} onChange={(e) => setInputDate(e.target.value)} />
                        </div>
                    </div>
                    <div className="filter-goals">
                        <div>
                            <label>Metas a largo plazo que tienen actividad/s</label>
                            <Combobox value={comboboxLongGoals} name={"Seleccionar meta a largo plazo"} data={filteredLongGoalsActivities} onChange={handleComboLongGoals} />
                        </div>
                        <div>
                            <label>Metas a corto plazo que tienen actividad/s</label>
                            <Combobox value={comboboxShortGoals} name={"Seleccionar meta a corto plazo"} data={filteredShortGoalsActivities} onChange={handleComboShortGoals} />
                        </div>
                    </div>
                </div>
                {dataFilterActivities.length > 0 ?
                    <div className="all-activities">
                        {dataFilterActivities.sort((a, b) => new Date(b.date) - new Date(a.date)).map((activity) => {
                            const goal = goalsMix.find((goal) => goal._id === activity.ref_goal);
                            return (<CardActivity goal={goal} activity={activity} />)
                        })}
                    </div> : <p className="no-activities">NO HAY NINGUNA ACTIVIDAD. <br />AÑADE UNA ACTIVIDAD ASOCIADA A UNA META EN <Link to={"/calendar"}>CALENDARIO</Link></p>}
            </div>
        </main>
    )
}
