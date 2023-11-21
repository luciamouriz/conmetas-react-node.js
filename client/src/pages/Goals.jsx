
import { useEffect, useState } from "react";
import triangle from "../assets/triangle.svg";
import { dayToday, monthToday, monthTodayN, today, validateDate, yearToday } from "../generic";
import { Circle } from "../components/circle/Circle";
import { getLongGoals } from "../data/getLongGoals";
import { Input } from "../components/inputs/Input";
import { getShortGoals } from "../data/getShortGoals";
import { Link } from "react-router-dom";
import { SecondaryButton } from "../components/buttons/SecondaryButton";
import { TertiaryButton } from "../components/buttons/TertiaryButton";
import './goals.scss';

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
    const dataLongGoals = getLongGoals()
    const dataShortGoals = getShortGoals()

    const [inputDate, setInputDate] = useState('');
    const [inputSearch, setInputSearch] = useState('');
    const [sortBy, setSortBy] = useState(false);



    const filterGoals = () => {


        if (inputDate === '' && inputDate === '') {
            setDataLongGoal(dataLongGoals.sort((a, b) => {
                return sortBy ? new Date(b.date) - new Date(a.date) : new Date(a.date) - new Date(b.date);
            }));
        }

        if (inputDate !== '') {
            /* const filterShortGoals = dataShortGoals.filter((goal) => goal.date === inputDate) */
            const filterLongGoals = dataLongGoals.filter((goal) => goal.date === inputDate && (inputSearch !== '' ? goal.description.toLowerCase().includes(inputSearch.toLowerCase()) : goal.date === inputDate))

            /* const filterGoals1 = dataLongGoals.filter((goallong) => {
                return filterShortGoals.some((goal) => goallong._id === goal.ref_long_goals);
            }); */

            setDataLongGoal(filterLongGoals.sort((a, b) => new Date(b.date) - new Date(a.date)))

        }


        if (inputSearch !== '') {
            /* const filterShortGoals = dataShortGoals.filter((goal) => goal.description.toLowerCase().includes(inputSearch.toLowerCase())) */
            const filterLongGoals = dataLongGoals.filter((goal) => goal.description.toLowerCase().includes(inputSearch.toLowerCase()) && (inputDate !== '' ? goal.date === inputDate : goal.description.toLowerCase().includes(inputSearch.toLowerCase())))

            /* const filterGoals1 = dataLongGoals.filter((goallong) => {
                return filterShortGoals.some((goal) => goallong._id === goal.ref_long_goals);
            }); */

            setDataLongGoal(filterLongGoals.sort((a, b) => new Date(b.date) - new Date(a.date)))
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
        const goalsYears = dataLongGoals.filter((goal) => {
            const dayDate = new Date(goal.date);
            return dayDate.getFullYear() === yearToday && dayDate.getDate() < dayToday
        });

        const goalsMonth = dataLongGoals.filter((goal) => {
            const dayDate = new Date(goal.date);
            return dayDate.getMonth() + 1 === monthTodayN && dayDate.getFullYear() === yearToday && dayDate.getDate() < dayToday
        });

        const goalsWeek = goalsMonth.filter((goal) => {
            const dayDate = new Date(goal.date);
            return weekDays.includes(parseInt(dayDate.getDate())) == true;
        });


        setPercentageYear({ longGoal: goalsYears.length })
        setPercentageMonth({ longGoal: goalsMonth.length })
        setPercentageWeek({ longGoal: goalsWeek.length })

        setPercentageYearTotal(goalsYears.length)
        setPercentageMonthTotal(goalsMonth.length)
        setPercentageWeekTotal(goalsWeek.length)


        //Objetivos a corto plazo
        const shortGoalsYears = dataShortGoals.filter((goal) => {
            const dayDate = new Date(goal.date);
            return dayDate.getFullYear() === yearToday && dayDate.getDate() < dayToday
        });

        const shortGoalsMonth = dataShortGoals.filter((goal) => {
            const dayDate = new Date(goal.date);
            return dayDate.getMonth() + 1 === monthTodayN && dayDate.getFullYear() === yearToday && dayDate.getDate() < dayToday
        });


        const shortGoalsWeek = shortGoalsMonth.filter((goal) => {
            const dayDate = new Date(goal.date);
            return weekDays.includes(parseInt(dayDate.getDate())) == true;
        });

        setPercentageYear(prevState => ({ ...prevState, shortGoal: shortGoalsYears.length }));
        setPercentageMonth(prevState => ({ ...prevState, shortGoal: shortGoalsMonth.length }));
        setPercentageWeek(prevState => ({ ...prevState, shortGoal: shortGoalsWeek.length }))

        setPercentageMonthTotal(percentage => percentage + shortGoalsMonth.length)
        setPercentageYearTotal(percentage => percentage + shortGoalsYears.length)
        setPercentageWeekTotal(percentage => percentage + shortGoalsWeek.length)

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
            <h3 className='title title-02'><img className="icon-triangle" src={triangle} alt="triangle"/> Metas completadas actualmente</h3>
            <div className="percentages-goals">
                <Circle strokeDashoffset={strokeDashoffsetYear} percentage={percentageYear} text={"AÑO"} />
                <Circle strokeDashoffset={strokeDashoffsetMonth} percentage={percentageMonth} text={"MES"} />
                <Circle strokeDashoffset={strokeDashoffsetWeek} percentage={percentageWeek} text={"SEMANA"} />
            </div>
            <div className='goals-bg-blue'>
                <h3 className='title'><img className="icon-triangle" src={triangle} alt="triangle"/> Todas tus Metas <br /> <p className="info-goals">Las metas a corto plazo apareceran con sus respectivas metas a largo plazo ya que depende de estas.</p></h3>
                <div className="filter-search">
                    <div>
                        <label htmlFor="search">Buscar por meta a largo plazo</label>
                        <Input id="search" value={inputSearch} placeholder={"Palabra clave de descripción"} onChange={(e) => setInputSearch(e.target.value)} classname={"input-search"} />
                    </div>
                    <div>
                        <label htmlFor="date">Fecha de meta a largo plazo</label>
                        <Input id="date" type={"date"} value={inputDate} onChange={(e) => setInputDate(e.target.value)} />
                    </div>
                    <TertiaryButton name={"Limpiar Campos"} handleClick={handleClear} />
                </div>
                <SecondaryButton name={"Ordenar"} handleClick={handleSortBy}>
                    <p>&#8693;</p>
                </SecondaryButton>
                <div className="goals-title">
                    <span>Metas a largo plazo</span>
                    <span className="short-goals">Metas a corto plazo dependientes</span>
                    <span className="long-arrow-right"></span>
                </div>
                {dataLongGoal.length > 0 ?
                    dataLongGoal.map((goal) => (
                        <div className="goals-goals">
                            <p className="title-goals">Meta a largo plazo</p>
                            <div className="goals-long-goals" style={{ backgroundColor: goal.color }}>
                                <p className="date">{validateDate(goal.date)}</p>
                                <p className="description">{goal.description}</p>
                            </div>
                            {dataShortGoals.map((goal2) => (
                                goal2.ref_long_goals === goal._id &&
                                <>
                                    <span className="long-arrow"></span>
                                    <p className="title-goals">Meta a corto plazo</p>
                                    <div className="goals-short-goals">
                                        <p className="date-short" style={{ backgroundColor: "white" }}>{validateDate(goal2.date)}</p>
                                        <div className="description-short" style={{ backgroundColor: goal2.color }}>{goal2.description}</div>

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
