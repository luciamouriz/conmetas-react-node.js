import { CardActivities } from "../components/calendar/cards/CardActivities"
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



    return (
        <main>
            <p className='title'><img src={triangle} /> Todas las actividades</p>
            <div className="filter">
                <div className="filter-search">
                    <label>Buscar</label>
                    <Input placeholder={"Palabra clave de descripción"} onChange={(e) => setInputSearch(e.target.value)} />
                    <img src={imgSearch} />
                </div>
                <div>
                    <label>Fecha</label>
                    <Input type={"date"} onChange={(e) => setInputDate(e.target.value)} />
                </div>
                <div>
                    <label>Objetivo a largo plazo</label>
                    <Combobox name={"Seleccionar Obj a largo plazo"} data={selectFilteredLongGoals} onChange={(e) => setComboboxLongGoals(e.target.value)} />
                </div>
                <div>
                    <label>Objetivo a corto plazo</label>
                    <Combobox name={"Seleccionar Obj a corto plazo"} data={selectFilteredShortGoals} onChange={(e) => setComboboxShortGoals(e.target.value)} />
                </div>
            </div>
            <CardActivities dataActivities={dataActivities} dataShortGoals={filterAllShortGoals} dataLongGoals={filterAllLongGoals} />
        </main>
    )
}
