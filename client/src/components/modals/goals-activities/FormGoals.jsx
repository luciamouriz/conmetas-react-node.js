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
import { deleteApi } from '../../../data/deleteApi';
import { pathActivities, pathLongGoal, pathShortGoal } from '../../../constants';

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
        //Eliminar actividades dentro de la ventana (x)
        const updatedActivities = [...openActivities];
        console.log(updatedActivities[index])
        deleteApi("activities", updatedActivities[index]._id)
        updatedActivities[index] = false;
        setOpenActivities(updatedActivities);
    }

    const handleAddActivities = () => {
        //Añadimos true cada vez que hacemos click en el boton de AddActivities
        setOpenActivities([...openActivities, true]);
        //Para que se agrande el modal al añadir una actividad
        parent.current.parentNode.classList.add("height")
    };


    const handleAddActivitiesData = (data, index) => {
        //Nos devuelve las actividades con sus propiedades. 
        //Funcion usada en el Provider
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
            //Si es editar no cambiara el tamaño de la ventana modal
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

            EditGoals(dataLongGoal, dataActivity, pathLongGoal, idGoal.id)

        } else {

            const dataShortGoal = {
                "description": inputDesc,
                "start_time": inputHour1,
                "end_time": inputHour2,
                "ref_long_goals": selectCombo
            };

            EditGoals(dataShortGoal, dataActivity, pathShortGoal, idGoal.id)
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

            AddGoals(dataLongGoal, dataActivity, pathLongGoal)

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

            AddGoals(dataShortGoal, dataActivity, pathShortGoal)
        }

        closeAccept()
    }




    useEffect(() => {//si edit es true
        edit && parent.current.parentNode.classList.add("height")
        //Obtenemos campos desde base de datos de las metas, tanto short como Long
        edit && idGoal && getApi(idGoal.id, idGoal.url).then(response => {
            setInputDesc(response.data.description)
            setSelectCombo(response.data.ref_long_goals)
            setInputHour1(response.data.start_time)
            setInputHour2(response.data.end_time)
        });

        //Obtenemos actividades de la meta
        edit && getApi(idGoal.id, pathActivities).then(response => {

            response.data.map((activity, index) => {

                setOpenActivities((prevData) => {
                    const newData = [...prevData];
                    newData[index] = activity;
                    return newData;
                });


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
            {edit && idGoal.url == pathLongGoal ?
                <div className="radios">
                    <Radio value={"l"} label={'Objetivo a largo plazo'} checked={true} />
                    <Radio value={"c"} label={'Objetivo a corto plazo'} checked={false} />
                </div> : edit && idGoal.url == pathShortGoal ?
                    <div className="radios">
                        <Radio value={"l"} label={'Objetivo a largo plazo'} checked={false} />
                        <Radio value={"c"} label={'Objetivo a corto plazo'} checked={true} />
                    </div> :
                    <div className="radios">
                        <Radio value={"l"} label={'Objetivo a largo plazo'} onChange={handleRadioChange} checked={checked} />
                        <Radio value={"c"} label={'Objetivo a corto plazo'} onChange={handleRadioChange} />
                    </div>}
            {inputRadio == "c" || idGoal && idGoal.url == pathShortGoal ?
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
                                    <FormActivities index={index} editActivity={activityData[index]} />
                                </div>
                            </div>
                        ))}
                    </ActivityContext.Provider>
                    {/* Al añadir una actividad openActivities tendra el valor de true, entonces aparecera el FormActivities para meter los datos */}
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
                    {/* Al añadir una actividad openActivities tendra el valor de true, entonces aparecera el FormActivities para meter los datos */}
                    <button className="button-add-activity" onClick={handleAddActivities}>Añadir una actividad<p>+</p></button>
                    {edit ? <PrimaryButton handleClick={() => handleEditGoal(true)} name={"Editar Objetivo"} /> :
                        <PrimaryButton handleClick={() => handleAddGoal(true)} name={"Crear Objetivo"} />}
                </React.Fragment>}
        </div>

    )
}
