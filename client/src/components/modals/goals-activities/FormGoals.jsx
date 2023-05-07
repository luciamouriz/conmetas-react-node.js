import React, { useContext, useEffect, useRef, useState } from 'react'
import { MyContext } from '../../MyProvider';
import { Radio } from '../../inputs/Radio';
import { InputTime } from '../../inputs/InputTime';
import { Input } from '../../inputs/Input';
import { ComboGoal } from '../../combobox/ComboGoal';
import { PrimaryButton } from '../../buttons/PrimaryButton';
import { AddGoals } from './AddGoals';
import { EditGoals } from './EditGoals';
import randomColor from 'randomcolor';
import { ActivityContext, FormActivities } from './FormActivities';
import { getApi } from '../../../data/getApi';

export const FormGoals = ({ idGoal, edit, closeAccept }) => {

    const [inputHour1, setInputHour1] = useState('');
    const [inputHour2, setInputHour2] = useState('');
    const [inputDesc, setInputDesc] = useState('');
    const [inputRadio, setInputRadio] = useState('l');
    const [selectCombo, setSelectCombo] = useState('');
    const [checked, setChecked] = useState(true);
    const [validation, setValidation] = useState('');
    const { day, month, year } = useContext(MyContext);
    const [dataActivity, setDataActivity] = useState([]);
    const [openActivities, setOpenActivities] = useState([]);
    const [activityData, setActivityData] = useState([]);
    const parent = useRef(null)


    const handleRemoveActivities = (index) => {
        const updatedActivities = [...openActivities];
        updatedActivities[index] = false;
        setOpenActivities(updatedActivities);
    }

    const handleAddActivities = () => {
        setOpenActivities([...openActivities, true]);
        //Para que se agrande el modal al añadir una actividad
        parent.current.parentNode.classList.add("height")
    };


    const handleAddActivitiesData = (data, index) => {
        console.log(data)
        setDataActivity((prevData) => {
            const newData = [...prevData];
            newData[index] = data;
            return newData;
        });
    }

    const handleRadioChange = (value) => {
        setInputRadio(value);
        if (checked === true) {
            setInputDesc("");
            setValidation("");
            setChecked(false);
            setOpenActivities([]);
            !edit && parent.current.parentNode.classList.remove("height")

        } else {
            setInputDesc("");
            setValidation("");
            setChecked(true);
            setOpenActivities([]);
            !edit && parent.current.parentNode.classList.remove("height")
        }
    }

    const handleEditGoal = (longGoal) => {

        if (longGoal == true) {

            const dataLongGoal = {
                "description": inputDesc
            };

            EditGoals(dataLongGoal, dataActivity, "long-goals", idGoal.id)

        } else {

            const dataShortGoal = {
                "description": inputDesc,
                "start_time": inputHour1,
                "end_time": inputHour2,
                "ref_long_goals": selectCombo
            };

            EditGoals(dataShortGoal, dataActivity, "short-goals", idGoal.id)
        }

        closeAccept()

    }


    const handleAddGoal = (longGoal) => {

        const randomcolor = randomColor({
            luminosity: 'light',
            hue: 'random'
        });

        const numMonth = (Number(month) + 1).toString().padStart(2, "0");
        const userId = localStorage.getItem('user_id');

        if (longGoal == true) {

            const dataLongGoal = {
                "description": inputDesc,
                "date": year + "-" + numMonth + "-" + day.toString().padStart(2, "0"),
                "color": randomcolor,
                "ref_user": userId
            };

            AddGoals(dataLongGoal, dataActivity, "long-goals")

        } else {

            const dataShortGoal = {
                "description": inputDesc,
                "date": year + "-" + numMonth + "-" + day.toString().padStart(2, "0"),
                "start_time": inputHour1,
                "end_time": inputHour2,
                "radio": inputRadio,
                "ref_long_goals": selectCombo,
                "ref_user": userId

            };

            AddGoals(dataShortGoal, dataActivity, "short-goals")
        }

        closeAccept()
    }




    useEffect(() => {//si edit es true
        edit && parent.current.parentNode.classList.add("height")
        edit && idGoal && getApi(idGoal.id, idGoal.url).then(response => {
            setInputDesc(response.data.description)
            setSelectCombo(response.data.ref_long_goals)
            setInputHour1(response.data.start_time)
            setInputHour2(response.data.end_time)
        });

        edit && getApi(idGoal.id, "activities").then(response => {

            response.data.map((activity, index) => {
                
                setOpenActivities((prevData) => {
                    const newData = [...prevData];
                    newData[index] = activity;
                    return newData;
                });
                console.log(activity)
                setActivityData((prevData) => {
                    const newData = [...prevData];
                    newData[index] = activity;
                    return newData;
                })
            })
        });

    }, [edit && idGoal.id]);


    return (

        <div ref={parent} className="form-goals">
            {edit && idGoal.url == "long-goals" ?
                <div className="radios">
                    <Radio value={"l"} label={'Objetivo a largo plazo'} checked={true} />
                    <Radio value={"c"} label={'Objetivo a corto plazo'} checked={false} />
                </div> : edit && idGoal.url == "short-goals" ?
                    <div className="radios">
                        <Radio value={"l"} label={'Objetivo a largo plazo'} checked={false} />
                        <Radio value={"c"} label={'Objetivo a corto plazo'} checked={true} />
                    </div> :
                    <div className="radios">
                        <Radio value={"l"} label={'Objetivo a largo plazo'} onChange={handleRadioChange} checked={checked} />
                        <Radio value={"c"} label={'Objetivo a corto plazo'} onChange={handleRadioChange} />
                    </div>}
            {inputRadio == "c" || idGoal && idGoal.url == "short-goals" ?
                <React.Fragment>
                    <div className="inputs-short-goals">
                        <div className="inputs-time-goals">
                            <label>Hora &nbsp;</label>
                            <InputTime onChange={(e) => setInputHour2(e.target.value)} value={inputHour1} hour={{ hour1: inputHour1, hour2: inputHour2 }} />
                            <span> a </span>
                            <InputTime onChange={(e) => setInputHour1(e.target.value)} value={inputHour2} hour={{ hour1: inputHour1, hour2: inputHour2 }} />
                        </div>
                        <div>
                            <label>Descripción <span>*</span></label>
                            <Input onChange={(e) => setInputDesc(e.target.value)} value={inputDesc} />
                        </div>
                        <div>
                            <label>Depende de <span>*</span></label>
                            <ComboGoal day={day} month={month} onChange={(e) => setSelectCombo(e.target.value)} value={selectCombo} name={"-Selecciona un objetivo a largo plazo-"} longGoal={true} />
                            <div className="validation">{validation}</div>
                        </div>
                    </div>
                    <ActivityContext.Provider value={{ handleAddActivitiesData }}>
                        {openActivities.map((isOpen, index) => isOpen && (
                            <div className="add-activity">
                                <div className="line"></div>
                                <div key={index}>
                                    <button className="button-remove-activity" onClick={() => handleRemoveActivities(index)}>x</button>
                                    <FormActivities index={index} />
                                </div>
                            </div>
                        ))}
                    </ActivityContext.Provider>
                    <button className={`button-add-activity`} onClick={handleAddActivities}>Añadir una actividad<p>+</p></button>
                    {edit ? <PrimaryButton handleClick={() => handleEditGoal(false)} name={"Editar Objetivo"} /> :
                        <PrimaryButton handleClick={() => handleAddGoal(false)} name={"Crear Objetivo"} />}
                </React.Fragment>
                :
                <React.Fragment>
                    <div>Objetivo Final</div>
                    <div>
                        <label>Descripción <span>*</span></label>
                        <Input onChange={(e) => setInputDesc(e.target.value)} value={inputDesc} />
                        <div className="validation">{validation}</div>
                    </div>

                    <ActivityContext.Provider value={{ handleAddActivitiesData }}>
                        {openActivities.map((isOpen, index) => isOpen && (
                            <div className="add-activity">
                                <div className="line"></div>
                                <div key={index}>
                                    <button className="button-remove-activity" onClick={() => handleRemoveActivities(index)}>x</button>
                                    <FormActivities index={index} editActivity={activityData[index]} />
                                </div>
                            </div>
                        ))}
                    </ActivityContext.Provider>
                    <button className="button-add-activity" onClick={handleAddActivities}>Añadir una actividad<p>+</p></button>
                    {edit ? <PrimaryButton handleClick={() => handleEditGoal(true)} name={"Editar Objetivo"} /> :
                        <PrimaryButton handleClick={() => handleAddGoal(true)} name={"Crear Objetivo"} />}
                </React.Fragment>}
        </div>

    )
}
