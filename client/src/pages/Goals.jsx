
import { useEffect, useState } from "react";
import triangle from "../assets/triangle.svg";
import arrowGoals from "../assets/arrow-goals.svg";
import imgSearch from "../assets/search.svg";
import { monthToday, monthTodayN, today, validateDate, yearToday } from "../constants";
import { Circle } from "../components/circle/Circle";
import { Combobox } from "../components/combobox/Combobox";
import { getLongGoals } from "../data/getLongGoals";
import { Input } from "../components/inputs/Input";
import { getShortGoals } from "../data/getShortGoals";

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
    const [comboboxLongGoals, setComboboxLongGoals] = useState('');
    const [comboboxShortGoals, setComboboxShortGoals] = useState('');
    const [inputDate, setInputDate] = useState('');
    const [inputSearch, setInputSearch] = useState('');



    const filterGoals = () => {
       

        const filterLongGoals = dataLongGoals.filter((goal) => {

            return (
                dataShortGoal.map((goal2) => {
                   
                        (inputDate == '' || goal.date == inputDate) &&
                        (inputDate == '' || goal2.date == inputDate) &&
                        (comboboxLongGoals == 0 || goal._id == comboboxLongGoals) &&
                        (inputSearch == '' || goal.description.toLowerCase().includes(inputSearch.toLowerCase()))
                })
            );

        });

       

        setDataLongGoal(filterLongGoals.sort((a, b) => new Date(b.date) - new Date(a.date)))

    }



    useEffect(() => {


        filterGoals()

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

    }, [comboboxLongGoals, inputDate, inputSearch, dataLongGoals, dataShortGoals])




    return (
        <main>
            <p className='title'><img src={triangle} /> Objetivos Completados</p>
            <div className="percentages-goals">
                <Circle strokeDashoffset={strokeDashoffsetYear} percentage={percentageYear} text={"AÑO"} />
                <Circle strokeDashoffset={strokeDashoffsetMonth} percentage={percentageMonth} text={"MES"} />
                <Circle strokeDashoffset={strokeDashoffsetWeek} percentage={percentageWeek} text={"SEMANA"} />
            </div>
            <div className='container-bg'>
                <img src={triangle} />
                <span className="title-bg"> Todos tus Objetivos</span>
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
                <div className="goals-title">
                    <span>Objetivo a largo plazo</span>
                    <span className="short-goals">Objetivos a corto plazo dependientes
                        <img src={arrowGoals} />
                    </span>
                </div>
                {dataLongGoal.map((goal) => (
                    <div className="all-goals">
                        <div className="goals-long-goals">
                            <p className="date" style={{ backgroundColor: "white" }}>{validateDate(goal.date)}</p>
                            <p className="description" style={{ backgroundColor: goal.color }}>{goal.description}</p>
                        </div>
                        {dataShortGoal.map((goal2) => (
                            goal2.ref_long_goals === goal._id &&
                            <>
                                <hr className="line-goals" />
                                <div className="goals-short-goals">
                                    <p className="description-short" style={{ backgroundColor: goal.color }}>{goal2.description}</p>
                                    <p className="date-short" style={{ backgroundColor: "white" }}>{validateDate(goal2.date)}</p>
                                </div>
                            </>

                        ))}
                        <hr className="line" />
                    </div>

                ))}

            </div>

        </main>
    )
}
