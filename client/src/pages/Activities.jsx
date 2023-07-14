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
                        <Combobox name={"Seleccionar Obj a largo plazo"} data={dataLongGoals} onChange={(e) => setComboboxLongGoals(e.target.value)} />
                    </div>
                    <div>
                        <label>Objetivo a corto plazo</label>
                        <Combobox name={"Seleccionar Obj a corto plazo"} data={dataShortGoals} onChange={(e) => setComboboxShortGoals(e.target.value)} />
                    </div>
                </div>
            <CardActivities dataActivities={dataActivities} dataShortGoals={dataShortGoals} dataLongGoals={dataLongGoals} />
        </main>
    )
}
