import React, { useContext, useEffect, useRef, useState } from 'react'
import { MyContext } from '../../MyProvider';
import { Radio } from '../../inputs/Radio';
import { InputTime } from '../../inputs/InputTime';
import { Input } from '../../inputs/Input';
import { ComboGoal } from '../../combobox/ComboGoal';
import { PrimaryButton } from '../../buttons/PrimaryButton';
import { addGoals } from './addGoals';
import { editGoals } from './editGoals';
import randomColor from 'randomcolor';
import { ActivityContext, FormActivities } from './FormActivities';
import { getApi } from '../../../data/getApi';
import { deleteApi } from '../../../data/deleteApi';
import { pathActivities, pathLongGoal, pathShortGoal, user_id } from '../../../generic';


export const FormGoals = ({ idGoal, edit, closeAccept }) => {

    const [inputHour1, setInputHour1] = useState('');
    const [inputHour2, setInputHour2] = useState('');
    const [inputDesc, setInputDesc] = useState('');
    const [inputRadio, setInputRadio] = useState('l');
    const [selectCombo, setSelectCombo] = useState('');
    const [checked, setChecked] = useState(true);
    const [validation, setValidation] = useState('');
    const [validationActivity, setValidationActivity] = useState('');
    const { day, month, year } = useContext(MyContext);
    const [dataActivity, setDataActivity] = useState([]);
    const [openActivities, setOpenActivities] = useState([]);
    const [activityData, setActivityData] = useState([]);
    const parent = useRef(null)

    const handleRemoveActivities = (index) => {
        //Eliminar actividades dentro de la ventana (x)
        const updatedActivities = [...openActivities];
        deleteApi("activities", updatedActivities[index]._id)
        updatedActivities[index] = false;
        setOpenActivities(updatedActivities);
        setValidationActivity("");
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
            setValidationActivity("");
            setChecked(false);
            setOpenActivities([]);
            //Si es editar no cambiara el tamaño de la ventana modal
            !edit && parent.current.parentNode.classList.remove("height")

        } else {
            setInputDesc("");
            setValidation("");
            setValidationActivity("");
            setChecked(true);
            setOpenActivities([]);
            !edit && parent.current.parentNode.classList.remove("height")
        }
    }

    const labelValidation = () => {
        if (inputRadio == "c") {
            /**
             * Validamos los campos de las actividades, como cuando editamos el objetivo con sus actividades ya obtenemos datos, tambien
             * a la vez podemos añadir mas actividades , aqui se controla tanto los campos nuevos como los que ya estaban
             * En este caso cuando editamos el obligatorio es titulo y cuando añadimos los obligatorios son file y title
             */
            const validateActivities = dataActivity.some((activity) => {
                if (activity) {
                    if (activity.id) {
                        if (activity.title === '' || activity.title === undefined) {
                            setValidationActivity("* Titulo es obligatorio");
                            return true; // Salimos de la iteración interna
                        }
                    } else if (activity.title === '' || activity.title === undefined || activity.file === '' || activity.file === undefined) {
                        console.log(activity)
                        setValidationActivity("* Campos obligatorios vaciosaa");
                        return true; // Salimos de la iteración interna
                    }

                } else {

                    setValidationActivity("* Campos obligatorios vacios");
                    return true;

                }

                return false; 
            });

            if (inputDesc === "" || selectCombo === "") {
                setValidation("* Campos obligatorios vacios");
                return false;
            }
            if (inputHour1 === "" && inputHour2 !== "") {
                setValidation("Hora no valida: Añade las dos o la primera")
                return false;
            }

            if (validateActivities) {
                return false;
            }

            setValidationActivity("");
            setValidation("");
            return true;
        } else {
            /**
             * Validamos los campos de las actividades, como cuando editamos el objetivo con sus actividades ya obtenemos datos, tambien
             * a la vez podemos añadir mas actividades , aqui se controla tanto los campos nuevos como los que ya estaban
             * En este caso cuando editamos el obligatorio es titulo y cuando añadimos los obligatorios son file y title
             */
            const validateActivities = dataActivity.some((activity) => {

                if (activity) {
                    if (activity.id) {
                        if (activity.title === '' || activity.title === undefined) {
                            setValidationActivity("* Titulo es obligatorio");
                            return true; // Salimos de la iteración interna
                        }
                    } else if (activity.title === '' || activity.title === undefined || activity.file === '' || activity.file === undefined) {
                        console.log(activity)
                        setValidationActivity("* Campos obligatorios vacios");
                        return true; // Salimos de la iteración interna
                    }

                } else {

                    setValidationActivity("* Campos obligatorios vacios");
                    return true;

                }

                return false; 
            });

            if (inputDesc === "") {
                setValidation("* Descripción vacia");
                return false;
            }

            if (validateActivities) {
                return false;
            }

            setValidationActivity("");
            setValidation("");
            return true;

        }
    }


    const handleEditGoal = (longGoal) => {

        if (labelValidation()) {
            if (longGoal == true) {

                const dataLongGoal = {
                    "description": inputDesc
                };

                editGoals(dataLongGoal, dataActivity, pathLongGoal, idGoal.id)

            } else {

                const dataShortGoal = {
                    "description": inputDesc,
                    "start_time": inputHour1,
                    "end_time": inputHour2,
                    "ref_long_goals": selectCombo
                };

                editGoals(dataShortGoal, dataActivity, pathShortGoal, idGoal.id)
            }

            closeAccept()//Cerrar ventana al editar
        }

    }




    const handleAddGoal = (longGoal) => {

        const randomcolor = randomColor({
            luminosity: 'light',
            hue: 'random'
        });

        const numMonth = (Number(month) + 1).toString().padStart(2, "0");

        if (labelValidation()) {
            if (longGoal == true) {

                const dataLongGoal = {
                    "description": inputDesc,
                    "date": year + "-" + numMonth + "-" + day.toString().padStart(2, "0"),
                    "color": randomcolor,
                    "ref_user": localStorage.getItem('user_id')
                };

                addGoals(dataLongGoal, dataActivity, pathLongGoal)

            } else {

                const dataShortGoal = {
                    "description": inputDesc,
                    "date": year + "-" + numMonth + "-" + day.toString().padStart(2, "0"),
                    "start_time": inputHour1,
                    "end_time": inputHour2,
                    "radio": inputRadio,
                    "ref_long_goals": selectCombo,
                    "ref_user": localStorage.getItem('user_id')

                };

                addGoals(dataShortGoal, dataActivity, pathShortGoal)
            }

            closeAccept()//Cerrar ventana al añadir
        }
    }




    useEffect(() => {
        //si editamos el objetivo obtendremos otro tamaño de height 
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
                            <InputTime onChange={(e) => setInputHour1(e.target.value)} value={inputHour1} hour={{ hour1: inputHour1, hour2: inputHour2 }} />
                            <span> a </span>
                            <InputTime onChange={(e) => setInputHour2(e.target.value)} value={inputHour2} hour={{ hour1: inputHour1, hour2: inputHour2 }} />
                        </div>
                        <div>
                            <label>Descripción <span>*</span></label>
                            <Input maxlength={100} onChange={(e) => setInputDesc(e.target.value)} value={inputDesc} />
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
                                <div key={index} className="box-remove-activity">
                                    <button className="button-remove-activity" onClick={() => handleRemoveActivities(index)}>x</button>
                                    <FormActivities index={index} editActivity={activityData[index]} />
                                </div>
                            </div>
                        ))}
                    </ActivityContext.Provider>
                    <div className="validation">{validationActivity}</div>
                    {/* Al añadir una actividad openActivities tendra el valor de true, entonces aparecera el FormActivities para meter los datos */}
                    <button className={`button-add-activity`} onClick={handleAddActivities}>Añadir una actividad<p>+</p></button>
                    {edit ? <PrimaryButton handleClick={() => handleEditGoal(false)} name={"Editar Objetivo"} /> :
                        <PrimaryButton handleClick={() => handleAddGoal(false)} name={"Crear Objetivo"} />}

                </React.Fragment>

                :
                <React.Fragment>
                    <div className="inputs-long-goals">
                        <h4>Objetivo Final</h4>
                        <div>
                            <label>Descripción <span>*</span></label>
                            <Input maxlength={100} onChange={(e) => setInputDesc(e.target.value)} value={inputDesc} />
                            <div className="validation">{validation}</div>
                        </div>
                    </div>
                    <ActivityContext.Provider value={{ handleAddActivitiesData }}>
                        {openActivities.map((isOpen, index) => isOpen && (
                            <div className="add-activity">
                                <div className="line"></div>
                                <div key={index} className="box-remove-activity">
                                    <button className="button-remove-activity" onClick={() => handleRemoveActivities(index)}>x</button>
                                    <FormActivities index={index} editActivity={activityData[index]} />
                                </div>
                            </div>
                        ))}
                    </ActivityContext.Provider>
                    <div className="validation">{validationActivity}</div>
                    {/* Al añadir una actividad openActivities tendra el valor de true, entonces aparecera el FormActivities para meter los datos */}
                    <button className="button-add-activity" onClick={handleAddActivities}>Añadir una actividad<p>+</p></button>
                    {edit ? <PrimaryButton handleClick={() => handleEditGoal(true)} name={"Editar Objetivo"} /> :
                        <PrimaryButton handleClick={() => handleAddGoal(true)} name={"Crear Objetivo"} />}

                </React.Fragment>}

        </div>

    )
}
