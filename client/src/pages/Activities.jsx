import { CardActivity } from "../components/calendar/cards/CardActivity"
import { getActivities } from "../data/getActivities"
import { getLongGoals } from "../data/getLongGoals"
import { getShortGoals } from "../data/getShortGoals"
import triangle from "../assets/triangle.svg";
import { Combobox } from "../components/combobox/Combobox";
import { Input } from "../components/inputs/Input";
import imgSearch from "../assets/search.svg";
import { useEffect, useState } from "react";
import { user_id } from "../generic";

export const Activities = () => {

    const dataActivities = getActivities()
    const dataLongGoals = getLongGoals()
    const dataShortGoals = getShortGoals()
    //UI
    const [comboboxLongGoals, setComboboxLongGoals] = useState('0');
    const [comboboxShortGoals, setComboboxShortGoals] = useState('0');
    const [inputDate, setInputDate] = useState('');
    const [inputSearch, setInputSearch] = useState('');

    //FILTROS
    const [filterAllShortGoals, setFilterAllShortGoals] = useState([]);
    const [filterAllLongGoals, setFilterAllLongGoals] = useState([]);



    const selectFilteredShortGoals = dataShortGoals.filter((goal) => {
        return (dataActivities.some((activity) => activity.ref_goal === goal._id && goal.ref_user === user_id) &&
            comboboxLongGoals === goal.ref_long_goals);
    });

    const selectFilteredLongGoals = dataLongGoals.filter((goal) => {
        return (dataActivities.some((activity) => activity.ref_goal === goal._id && goal.ref_user === user_id))
    });


    const filteredLongGoals = dataLongGoals.filter((goal) => {
        return goal._id === comboboxLongGoals
    });

    const filteredShortGoals = dataShortGoals.filter((goal) => {
        return goal._id === comboboxShortGoals
    });


    useEffect(() => {

        if (comboboxLongGoals !== "0" && comboboxLongGoals !== "") {
            setFilterAllShortGoals(filteredShortGoals)
            setFilterAllLongGoals(filteredLongGoals)

        } else {
            setFilterAllShortGoals(dataShortGoals)
            setFilterAllLongGoals(dataLongGoals)
        }



    }, [comboboxShortGoals, comboboxLongGoals, inputDate, inputSearch, dataLongGoals, dataShortGoals])


    const filteredShortGoalsActivities = dataShortGoals.filter((goal) => {
        return dataActivities.some((activity) => activity.ref_goal === goal._id && goal.ref_user === user_id);
    });

    const filteredLongGoalsActivities = dataLongGoals.filter((goal) => {
        return dataActivities.some((activity) => activity.ref_goal === goal._id && goal.ref_user === user_id);
    });

    const goalsMix = filteredShortGoalsActivities.concat(filteredLongGoalsActivities)

    const filteredActivitiesActivities = dataActivities.filter((activity) => {
        return goalsMix.some((goal) => activity.ref_goal === goal._id && goal.ref_user === user_id);
    });

    return (
        <main>
            <div className="page-activities">
                <h3 className='title'><img className="icon-triangle" src={triangle} /> Todas las actividades</h3>
                <div className="filter-flex">
                    <div className="filter-search">
                        <div>
                            <label>Buscar</label>
                            <Input placeholder={"Palabra clave de descripción"} onChange={(e) => setInputSearch(e.target.value)} classname={"input-search"} />
                            {/* <img src={imgSearch} /> */}
                        </div>
                        <div>
                            <label>Fecha</label>
                            <Input type={"date"} onChange={(e) => setInputDate(e.target.value)} />
                        </div>
                    </div>
                    <div className="filter-goals">
                        <div>
                            <label>Metas a largo plazo</label>
                            <Combobox name={"Seleccionar meta a largo plazo"} data={dataLongGoals} onChange={(e) => setComboboxLongGoals(e.target.value)} />
                        </div>
                        <div>
                            <label>Metas a corto plazo</label>
                            <Combobox name={"Seleccionar meta a corto plazo"} data={dataShortGoals} onChange={(e) => setComboboxShortGoals(e.target.value)} />
                        </div>
                    </div>
                </div>
                <div className="all-activities">
                    {filteredActivitiesActivities.sort((a, b) => new Date(b.date) - new Date(a.date)).map((activity) => {
                        const goal = goalsMix.find((goal) => goal._id === activity.ref_goal);
                        //Añadir color de los objetivos largos a los cortos
                        let color;
                        dataLongGoals.map((goal2) => {
                            if (goal2._id === goal.ref_long_goals) {
                                color = goal2.color
                            } else {
                                color = goal.color
                            }
                        })
                        return (<CardActivity goal={goal} activity={activity} color={color} />)
                    })}
                </div>
            </div>
        </main>
    )
}
