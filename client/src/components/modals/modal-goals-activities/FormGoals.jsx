import React, { useContext, useEffect, useRef, useState } from 'react'
import { MyContext } from '../../MyProvider';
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
import { pathActivities, pathLongGoal, pathShortGoal } from '../../../generic';
import { ButtonClose } from '../../buttons/ButtonClose';
import { ModalWarning } from '../modal-warning/ModalWarning';
export const FormGoals = ({ idGoal, edit, closeAccept }) => {

    const [inputHour1, setInputHour1] = useState('');
    const [inputHour2, setInputHour2] = useState('');
    const [inputDesc, setInputDesc] = useState('');
    const [selectCombo, setSelectCombo] = useState('');
    const [validation, setValidation] = useState('');
    const [validationActivity, setValidationActivity] = useState('');
    const { day, month, year } = useContext(MyContext);
    const [dataActivity, setDataActivity] = useState([]);
    const [openActivities, setOpenActivities] = useState([]);
    const [activityData, setActivityData] = useState([]);
    const parent = useRef(null)
    const [activeTab, setActiveTab] = useState(1);
    const [showInfo, setShowInfo] = useState(false);
    const [showWarning, setShowWarning] = useState(false);


    /*Tab*/
    const handleTabClick = (tab) => {
        setActiveTab(tab);

        if (!edit) {
            if (activeTab === 1) {
                setInputDesc("");
                setValidation("");
                setValidationActivity("");
                setOpenActivities([]);
                //Si es editar no cambiara el tamaño de la ventana modal
                /*     !edit && parent.current.parentNode.classList.remove("height") */
            } else {
                setInputDesc("");
                setValidation("");
                setValidationActivity("");
                setOpenActivities([]);
                /*   !edit && parent.current.parentNode.classList.remove("height") */
            }
        } else {

        }
    };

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


    const labelValidation = () => {
        if (activeTab === 2) {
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




    const handleAddGoal = async (longGoal) => {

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

                const response = await getApi(selectCombo, pathLongGoal)

                const dataShortGoal = {
                    "description": inputDesc,
                    "date": year + "-" + numMonth + "-" + day.toString().padStart(2, "0"),
                    "start_time": inputHour1,
                    "end_time": inputHour2,
                    "color": response.data.color,
                    "ref_long_goals": selectCombo,
                    "ref_user": localStorage.getItem('user_id')

                };

                addGoals(dataShortGoal, dataActivity, pathShortGoal)
            }

            closeAccept()//Cerrar ventana al añadir
        }
    }




    useEffect(() => {

        //Funciones del TAB al editar
        edit && idGoal.url === 'long-goals' ? setActiveTab(1) : setActiveTab(2);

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
            <button className='info-goals' onClick={(e) => setShowInfo(true)} onMouseLeave={(e) => setShowInfo(false)}>&#9432;</button>
            {showInfo && <div className='show-info'><p>Para crear una meta a corto plazo tienes que <span>crear primero metas a largo plazo</span> que van a depende de esta.</p></div>}
            <div className='tab-content'>
                {edit && activeTab === 1 &&
                    <button onClick={() => handleTabClick(1)} className={'tab-active2'}>Meta a largo plazo</button>}
                {edit && activeTab === 2 &&
                    <button onClick={() => handleTabClick(2)} className={'tab-active2'}>Meta a corto plazo</button>}
                {!edit && <button onClick={() => handleTabClick(1)} className={activeTab === 1 ? 'tab-active' : ''}>Meta a largo plazo</button>}
                {!edit && <button onClick={() => handleTabClick(2)} className={activeTab === 2 ? 'tab-active' : ''}>Meta a corto plazo</button>}
            </div>
            {activeTab === 2 || idGoal && idGoal.url == pathShortGoal ?
                <React.Fragment>
                    <div className="inputs-short-goals">
                        <label>Descripción <span>*</span></label>
                        <Input maxlength={100} onChange={(e) => setInputDesc(e.target.value)} value={inputDesc} />
                        <label>Depende de <span>*</span></label>
                        <ComboGoal day={day} month={month} onChange={(e) => setSelectCombo(e.target.value)} value={selectCombo} name={"-Selecciona una meta a largo plazo-"} longGoal={true} />
                        <label>Hora &nbsp;</label>
                        <div className="inputs-time-goals">
                            <InputTime onChange={(e) => setInputHour1(e.target.value)} value={inputHour1} hour={{ hour1: inputHour1, hour2: inputHour2 }} />
                            <span> a </span>
                            <InputTime onChange={(e) => setInputHour2(e.target.value)} value={inputHour2} hour={{ hour1: inputHour1, hour2: inputHour2 }} />
                        </div>
                        <div className="validation">{validation}</div>
                    </div>
                    <ActivityContext.Provider value={{ handleAddActivitiesData }}>
                        {openActivities.map((isOpen, index) => isOpen && (
                            <>
                                <div className="line"></div>
                                <div key={index} className="box-activity">
                                    <ButtonClose classname={'btn-remove-activity'} handleClick={(e) => setShowWarning(true)} />
                                    {showWarning && <ModalWarning handleDelete={() => handleRemoveActivities(index)} close={(e) => setShowWarning(false)}>
                                        <p>¿Estas seguro de que desea eliminar esta actividad? <br /><br />  Se <b>eliminara al darle a aceptar.</b>.</p>
                                    </ModalWarning>}
                                    <FormActivities index={index} editActivity={activityData[index]} />
                                </div>
                            </>
                        ))}
                    </ActivityContext.Provider>
                    <div className="validation">{validationActivity}</div>
                    {/* Al añadir una actividad openActivities tendra el valor de true, entonces aparecera el FormActivities para meter los datos */}
                    <button className={`btn-add-activity`} onClick={handleAddActivities}><p><span>+</span> Añadir una actividad</p></button>
                    {edit ? <PrimaryButton handleClick={() => handleEditGoal(false)} name={"Editar Meta"} /> :
                        <PrimaryButton handleClick={() => handleAddGoal(false)} name={"Crear Meta"} />}
                </React.Fragment>

                :
                <React.Fragment>
                    <div className="inputs-long-goals">
                        <h4>Objetivo Final</h4>
                        <label>Descripción <span>*</span></label>
                        <Input maxlength={100} onChange={(e) => setInputDesc(e.target.value)} value={inputDesc} />
                        <div className="validation">{validation}</div>
                    </div>
                    <ActivityContext.Provider value={{ handleAddActivitiesData }}>
                        {openActivities.map((isOpen, index) => isOpen && (
                            <>
                                <div className="line"></div>
                                <div key={index} className="box-activity">
                                    <ButtonClose classname={'btn-remove-activity'} handleClick={(e) => setShowWarning(true)} />
                                    {showWarning && <ModalWarning handleDelete={() => handleRemoveActivities(index)} close={(e) => setShowWarning(false)}>
                                        <p>¿Estas seguro de que desea eliminar esta actividad? <br /><br />  Se <b>eliminara al darle a aceptar.</b>.</p>
                                    </ModalWarning>}
                                    <FormActivities index={index} editActivity={activityData[index]} />
                                </div>
                            </>
                        ))}
                    </ActivityContext.Provider>
                    <div className="validation">{validationActivity}</div>
                    {/* Al añadir una actividad openActivities tendra el valor de true, entonces aparecera el FormActivities para meter los datos */}
                    <button className="btn-add-activity" onClick={handleAddActivities}><p><span>+</span> Añadir una actividad</p></button>
                    {edit ? <PrimaryButton handleClick={() => handleEditGoal(true)} name={"Editar Meta"} /> :
                        <PrimaryButton handleClick={() => handleAddGoal(true)} name={"Crear Meta"} />}
                </React.Fragment>}

        </div>

    )
}
