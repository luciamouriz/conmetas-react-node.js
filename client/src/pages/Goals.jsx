
import { useEffect, useState } from "react";
import triangle from "../assets/triangle.svg";
import { monthToday, monthTodayN, today, validateDate, yearToday } from "../generic";
import { Circle } from "../components/circle/Circle";
import { getLongGoals } from "../data/getLongGoals";
import { Input } from "../components/inputs/Input";
import { getShortGoals } from "../data/getShortGoals";
import { Link } from "react-router-dom";
import { Combobox } from "../components/combobox/Combobox";
import { PrimaryButton } from "../components/buttons/PrimaryButton";

export const Goals = () => {

    const days = new Date(yearToday, monthToday + 1, 0).getDate(); //Total de dias del mes
    const firstDayOfWeek = today.getDate() - (today.getDay() - 1); //Semana Actual de Lunes a domingo (EU)
    const weekDays = [];

    //PORCENTAJES
    const [percentageYear, setPercentageYear] = useState({});
    const [percentageMonth, setPercentageMonth] = useState({});
    const [percentageWeek, setPercentageWeek] = useState({});

    const [percentageYearTotal, setPercentageYearTotal] = useState(0);
    const [percentageMonthTotal, setPercentageMonthTotal] = useState(0);
    const [percentageWeekTotal, setPercentageWeekTotal] = useState(0);

    const strokeDashoffsetYear = Math.round((percentageYearTotal / 365) * 100) > 100 ? 100 : Math.round((percentageYearTotal / 365) * 100);
    const strokeDashoffsetMonth = Math.round((percentageMonthTotal / days) * 100) > 100 ? 100 : Math.round((percentageMonthTotal / days) * 100);
    const strokeDashoffsetWeek = Math.round((percentageWeekTotal / 7) * 100) > 100 ? 100 : Math.round((percentageWeekTotal / 7) * 100);

    //DATOS
    const [dataLongGoal, setDataLongGoal] = useState([]);
    const [dataShortGoal, setDataShortGoal] = useState([]);
    const dataLongGoals = getLongGoals()
    const dataShortGoals = getShortGoals()

    //UI
    const [comboboxLongGoals, setComboboxLongGoals] = useState(0);
    const [comboboxShortGoals, setComboboxShortGoals] = useState(0);

    const [inputDate, setInputDate] = useState('');
    const [inputSearch, setInputSearch] = useState('');


    const handleComboLongGoals = (e) => {
        setComboboxLongGoals(e.target.value);
        setComboboxShortGoals(0);
    };

    const handleComboShortGoals = (e) => {
        setComboboxShortGoals(e.target.value);
        setComboboxLongGoals(0);
    };


    const filterGoals = () => {


        if (comboboxShortGoals === 0 && comboboxLongGoals === 0 && inputDate === '' && inputDate === '') {
            setDataLongGoal(dataLongGoals.sort((a, b) => new Date(b.date) - new Date(a.date)))
        }

        if (comboboxShortGoals != 0) {
            const filterShortGoals = dataShortGoals.filter((goal) => goal._id === comboboxShortGoals)
            const filterGoals1 = dataLongGoals.filter((goallong) => {
                return filterShortGoals.some((goal) => goallong._id === goal.ref_long_goals);
            });

            setDataLongGoal(filterGoals1.sort((a, b) => new Date(b.date) - new Date(a.date)))
        }

        if (comboboxLongGoals != 0) {
            const filterLongGoals = dataLongGoals.filter((goal) => goal._id === comboboxLongGoals)
            setDataLongGoal(filterLongGoals.sort((a, b) => new Date(b.date) - new Date(a.date)))
        }


        if (inputDate !== '') {
            const filterShortGoals = dataShortGoals.filter((goal) => goal.date === inputDate)
            const filterLongGoals = dataLongGoals.filter((goal) => goal.date === inputDate)

            const filterGoals1 = dataLongGoals.filter((goallong) => {
                return filterShortGoals.some((goal) => goallong._id === goal.ref_long_goals);
            });

            setDataLongGoal(filterGoals1.concat(filterLongGoals).sort((a, b) => new Date(b.date) - new Date(a.date)))

        }


        if (inputSearch !== '') {
            const filterShortGoals = dataShortGoals.filter((goal) => goal.description.toLowerCase().includes(inputSearch.toLowerCase()))
            const filterLongGoals = dataLongGoals.filter((goal) => goal.description.toLowerCase().includes(inputSearch.toLowerCase()))

            const filterGoals1 = dataLongGoals.filter((goallong) => {
                return filterShortGoals.some((goal) => goallong._id === goal.ref_long_goals);
            });

            setDataLongGoal(filterGoals1.concat(filterLongGoals).sort((a, b) => new Date(b.date) - new Date(a.date)))
        }

    }



    useEffect(() => {


        filterGoals()

        //PORCENTAJES

        //Obtenemos los dias de la semana actual para el porcentaje semanal de objetivos
        for (let i = 0; i < 7; i++) {
            const dayDate = new Date(yearToday, monthToday, firstDayOfWeek + i);
            weekDays.push(dayDate.getDate());
        }

        //Objetivos a largo plazo
        const goalsMonth = dataLongGoals.filter((goal) => {
            return goal.date.substring(5, 7) == monthTodayN
        });

        const goalsWeek = goalsMonth.filter((goal) => {
            return weekDays.includes(parseInt(goal.date.substring(8, 10))) == true;
        });


        setPercentageYear({ longGoal: dataLongGoals.length })
        setPercentageMonth({ longGoal: goalsMonth.length })
        setPercentageWeek({ longGoal: goalsWeek.length })

        setPercentageYearTotal(dataLongGoals.length)
        setPercentageMonthTotal(goalsMonth.length)
        setPercentageWeekTotal(goalsWeek.length)


        //Objetivos a corto plazo
        const shortGoalsMonth = dataShortGoals.filter((goal) => {
            return goal.date.substring(5, 7) == monthTodayN
        });

        const shortGoalsWeek = shortGoalsMonth.filter((goal) => {
            return weekDays.includes(parseInt(goal.date.substring(8, 10))) == true;
        });

        setDataShortGoal(dataShortGoals.sort((a, b) => new Date(b.date) - new Date(a.date)))
        setPercentageYear(prevState => ({ ...prevState, shortGoal: dataShortGoals.length }));
        setPercentageMonth(prevState => ({ ...prevState, shortGoal: shortGoalsMonth.length }));
        setPercentageWeek(prevState => ({ ...prevState, shortGoal: shortGoalsWeek.length }))

        setPercentageMonthTotal(percentage => percentage + shortGoalsMonth.length)
        setPercentageYearTotal(percentage => percentage + dataShortGoals.length)
        setPercentageWeekTotal(percentage => percentage + shortGoalsWeek.length)

    }, [comboboxLongGoals, comboboxShortGoals, inputDate, inputSearch, dataLongGoals, dataShortGoals])



    return (
        <main>
            <h3 className='title title-02'><img className="icon-triangle" src={triangle} /> Metas completadas actualmente</h3>
            <div className="percentages-goals">
                <Circle strokeDashoffset={strokeDashoffsetYear} percentage={percentageYear} text={"AÑO"} />
                <Circle strokeDashoffset={strokeDashoffsetMonth} percentage={percentageMonth} text={"MES"} />
                <Circle strokeDashoffset={strokeDashoffsetWeek} percentage={percentageWeek} text={"SEMANA"} />
            </div>
            <div className='goals-bg-blue'>
                <h3 className='title'><img className="icon-triangle" src={triangle} /> Todas tus Metas</h3>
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
                            <Combobox value={comboboxLongGoals} name={"Seleccionar meta a largo plazo"} data={dataLongGoals} onChange={handleComboLongGoals} />
                        </div>
                        <div>
                            <label>Metas a corto plazo</label>
                            <Combobox value={comboboxShortGoals} name={"Seleccionar meta a corto plazo"} data={dataShortGoals} onChange={handleComboShortGoals} />
                        </div>
                    </div>
                </div>
                <div className="goals-title">
                    <span>Metas a largo plazo</span>
                    <span className="short-goals">Metas a corto plazo dependientes</span>
                    <span className="long-arrow-right"></span>
                </div>
                {dataLongGoal.length > 0 ?
                    dataLongGoal.map((goal) => (
                        <div className="goals-goals">
                            <div className="goals-long-goals" style={{ backgroundColor: goal.color }}>
                                <p className="date">{validateDate(goal.date)}</p>
                                <p className="description">{goal.description}</p>
                            </div>
                            {dataShortGoals.map((goal2) => (
                                goal2.ref_long_goals === goal._id &&
                                <>
                                    <span className="long-arrow-right"></span>
                                    <div className="goals-short-goals">
                                        <div className="description-short" style={{ backgroundColor: goal2.color }}>{goal2.description}</div>
                                        <p className="date-short" style={{ backgroundColor: "white" }}>{validateDate(goal2.date)}</p>
                                    </div>
                                </>

                            ))}

                        </div>

                    ))
                    : <p className="no-goals">NO HAY NIGNUNA META. <br /> AÑADE UNA META EN <Link to={'/calendar'}>CALENDARIO</Link></p>}

            </div>

        </main>
    )
}
