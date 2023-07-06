import { CardActivities } from "../components/calendar/cards/CardActivities"
import { getActivities } from "../data/getActivities"
import { getLongGoals } from "../data/getLongGoals"
import { getShortGoals } from "../data/getShortGoals"
import triangle from "../assets/triangle.svg";
import imgSearch from "../assets/search.svg";
import { Combobox } from "../components/combobox/Combobox";
import { Input } from "../components/inputs/Input";

export const Activities = () => {

    const dataActivities = getActivities()
    const dataLongGoals = getLongGoals()
    const dataShortGoals = getShortGoals()
    const user_id = localStorage.getItem('user_id');
    
    //Filtrado de los objetivos
    const filteredShortGoals = dataShortGoals.filter((goal) => {
        return dataActivities.some((activity) => activity.ref_goal === goal._id && goal.ref_user === user_id);
    });
    
    const filteredLongGoals = dataLongGoals.filter((goal) => {
        return dataActivities.some((activity) => activity.ref_goal === goal._id && goal.ref_user === user_id);
    });

    return (
        <main>
            <p className='title'><img src={triangle} /> Todas las actividades</p>
            <div className="filter-goals">
                    <div className="filter-01">
                        <div className="filter-search">
                            <label>Buscar por descripción</label>
                            <Input placeholder={"Palabra clave de descripción"} onChange={(e) => setInputSearch(e.target.value)} />
                            <img src={imgSearch} />
                        </div>
                        <label>Fecha</label>
                        <Input type={"date"} onChange={(e) => setInputDate(e.target.value)} />
                    </div>
                    <div className="filter-02">
                        <label>Objetivo a largo plazo</label>
                        <Combobox name={"Selecciona un objetivo a largo plazo"} data={dataLongGoals} onChange={(e) => setComboboxLongGoals(e.target.value)} />
                        <label>Objetivo a corto plazo</label>
                        <Combobox name={"Selecciona un objetivo a corto plazo"} data={dataShortGoals} onChange={(e) => setComboboxShortGoals(e.target.value)} />
                    </div>
                </div>
            <div className="all-activities">
                {dataActivities.sort((a, b) => new Date(b.date) - new Date(a.date)).map((activity) => (
                    <CardActivities dataActivity={activity} dataGoal={[...filteredShortGoals, ...filteredLongGoals]} />
                ))}
            </div>
        </main>
    )
}
