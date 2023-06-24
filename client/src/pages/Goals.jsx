
import { useEffect, useState } from "react";
import triangle from "../assets/triangle.svg";
import { getApi } from "../data/getApi";
import { monthToday, monthTodayN, pathLongGoalUser, pathShortGoalUser, today, user_id, yearToday } from "../constants";
import { Circle } from "../components/circle/Circle";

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

    useEffect(() => {


        for (let i = 0; i < 7; i++) {
            const dayDate = new Date(yearToday, monthToday, firstDayOfWeek + i);
            weekDays.push(dayDate.getDate());
        }

        getApi(user_id, pathLongGoalUser).then((response) => {

            setDataLongGoal(response.data.sort((a, b) => new Date(b.date) - new Date(a.date))) //ORDENAR POR FECHA

            const goalsMonth = response.data.filter((goal) => {
                return goal.date.substring(5, 7) == monthTodayN
            });

            const goalsWeek = goalsMonth.filter((goal) => {
                return weekDays.includes(parseInt(goal.date.substring(8, 10))) == true;
            });


            setPercentageYear({ longGoal: response.data.length })
            setPercentageMonth({ longGoal: goalsMonth.length })
            setPercentageWeek({ longGoal: goalsWeek.length })

            setPercentageYearTotal(response.data.length)
            setPercentageMonthTotal(goalsMonth.length)
            setPercentageWeekTotal(goalsWeek.length)

            getApi(user_id, pathShortGoalUser).then((response) => {
                setDataShortGoal(response.data)
                const goalsMonth = response.data.filter((goal) => {
                    return goal.date.substring(5, 7) == monthTodayN
                });

                const goalsWeek = goalsMonth.filter((goal) => {
                    return weekDays.includes(parseInt(goal.date.substring(8, 10))) == true;
                });

                setPercentageYear(prevState => ({ ...prevState, shortGoal: response.data.length }));
                setPercentageMonth(prevState => ({ ...prevState, shortGoal: goalsMonth.length }));
                setPercentageWeek(prevState => ({ ...prevState, shortGoal: goalsWeek.length }))

                setPercentageMonthTotal(percentage => percentage + goalsMonth.length)
                setPercentageYearTotal(percentage => percentage + response.data.length)
                setPercentageWeekTotal(percentage => percentage + goalsWeek.length)

            })
        })


    }, []);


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
                {dataLongGoal.map((goal) => (
                    <div className="all-goals">
                        <div className="goals-title">
                            <span>Objetivo largo plazo</span>
                            <span>Objetivos a corto plazo</span>
                        </div>
                        <div className="goals-long-goals">
                            <p className="date" style={{ backgroundColor: "white" }}>{goal.date}</p>
                            <p className="description" style={{ backgroundColor: goal.color }}>{goal.description}</p>
                        </div>
                        {dataShortGoal.map((goal2) => (
                            goal2.ref_long_goals === goal._id &&
                            <>
                                <hr className="line-goals" />
                                <div className="goals-short-goals">

                                    <p className="description-short" style={{ backgroundColor: goal.color }}>{goal2.description}</p>
                                    <p className="date-short" style={{ backgroundColor: "white" }}>{goal2.date}</p>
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
