
import { useEffect, useState } from "react";
import triangle from "../assets/triangle.svg";
import arrowGoals from "../assets/arrow-goals.svg";
import imgSearch from "../assets/search.svg";
import { monthToday, monthTodayN, today, validateDate, yearToday } from "../generic";
import { Circle } from "../components/circle/Circle";
import { Combobox } from "../components/combobox/Combobox";
import { getLongGoals } from "../data/getLongGoals";
import { Input } from "../components/inputs/Input";
import { getShortGoals } from "../data/getShortGoals";
import { Link } from "react-router-dom";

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
                            <Combobox name={"Seleccionar meta a largo plazo"} data={dataLongGoals} onChange={(e) => setComboboxLongGoals(e.target.value)} />
                        </div>
                        <div>
                            <label>Metas a corto plazo</label>
                            <Combobox name={"Seleccionar meta a corto plazo"} data={dataShortGoals} onChange={(e) => setComboboxShortGoals(e.target.value)} />
                        </div>
                    </div>
                </div>
                <div className="goals-title">
                    <span>Metas a largo plazo</span>
                    <span className="short-goals">Metas a corto plazo dependientes
                        {/*  <img src={arrowGoals} /> */}
                    </span>
                </div>
                {dataLongGoal.length > 0 ?
                    dataLongGoal.map((goal) => (
                        <div className="goals-goals">
                            <div className="goals-long-goals" style={{ backgroundColor: goal.color }}>
                                <p className="date">{validateDate(goal.date)}</p>
                                <p className="description">{goal.description}</p>
                            </div>
                            {dataShortGoal.map((goal2) => (
                                goal2.ref_long_goals === goal._id &&
                                <>
                                    <span className="line-goals"></span>
                                    <div className="goals-short-goals">
                                        <p className="description-short" style={{ backgroundColor: goal2.color }}>{goal2.description}</p>
                                        <p className="date-short" style={{ backgroundColor: "white" }}>{validateDate(goal2.date)}</p>
                                    </div>
                                </>

                            ))}

                        </div>

                    ))
                    : <p className="no-goals">NO HAY NIGNUNA META. <br/> AÑADE UNA META EN <Link to={'/calendar'}>CALENDARIO</Link></p>}

            </div>

        </main>
    )
}
