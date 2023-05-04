import React, { useContext, useRef } from "react"
import { useState } from "react"
import { ComboGoal } from "../../combobox/ComboGoal"
import { Input } from "../../inputs/Input"
import { InputTime } from "../../inputs/InputTime"
import { Radio } from "../../inputs/Radio"
import { MyContext } from '../../MyProvider'
import { ActivityContext, AddActivities } from "./AddActivities"
import { PrimaryButton } from "../../buttons/PrimaryButton"
import axios from "../../../axios";
import randomcolor from 'randomcolor';
import { addApi } from "../../../data/addApi"

export const AddGoals = ({ closeAccept }) => {

    const [inputHour1, setInputHour1] = useState('');
    const [inputHour2, setInputHour2] = useState('');
    const [inputDesc, setInputDesc] = useState('');
    const [inputRadio, setInputRadio] = useState('l');
    const [selectCombo, setSelectCombo] = useState('');
    const [checked, setChecked] = useState(true);
    const [validation, setValidation] = useState('');
    const { day, month, year } = useContext(MyContext);
    const [componentCount, setComponentCount] = useState(0);
    const [openActivities, setOpenActivities] = useState([]);
    const [dataActivity, setDataActivity] = useState([]);
    const parent = useRef(null)


    const handleRadioChange = (value) => {
        setInputRadio(value);
        if (checked === true) {
            setInputDesc("");
            setValidation("");
            setChecked(false);
            setOpenActivities([]);
            parent.current.parentNode.classList.remove("height")

        } else {
            setInputDesc("");
            setValidation("");
            setChecked(true);
            setOpenActivities([]);
            parent.current.parentNode.classList.remove("height")
        }
    }


    const handleRemoveActivities = (index) => {
        const updatedActivities = [...openActivities];
        updatedActivities[index] = false;
        setOpenActivities(updatedActivities);
    }

    const handleAddActivities = () => {
        setComponentCount(componentCount + 1);
        setOpenActivities([...openActivities, true]);
        //Para que se agrande el modal al añadir una actividad
        parent.current.parentNode.classList.add("height")
    };


    const handleAddActivitiesData = (data, index) => {
        setDataActivity((prevData) => {
            const newData = [...prevData];
            newData[index] = data;
            return newData;
        });

    }

    const handleAddGoal = (longGoal) => {
        const randomColor = randomcolor({
            luminosity: 'light',
            hue: 'random'
        });

        const numMonth = (Number(month) + 1).toString().padStart(2, "0");
        const userId = localStorage.getItem('user_id');

        if (longGoal == true) {

            const dataLongGoal = {
                "description": inputDesc,
                "date": year + "-" + numMonth + "-" + day.toString().padStart(2, "0"),
                "color": randomColor,
                "ref_user": userId
            };

            addApi(dataLongGoal, "long-goals").then((res) => {
                dataActivity.map((activity) => {
                    const formData = new FormData();
                    //cuando seleccionamos un archivo pasamos el file y luego abajo se cambia el filename por el nombre + extension del archivo
                    formData.append('file', activity.filename);

                    axios.post('file/upload', formData).then((response) => {
                        console.log(res.data)
                        //Obtenemos el _id al añadir la meta en short_goals para luego añadirle ese mismo _id a ref_short_goals
                        activity.ref_goal = res.data;
                        //Obtenemos el filename al añadir un archivo en uploads.file e inmediatamente el servidor nos devuelve ese filename para poder añadirlo
                        activity.filename = response.data.filename;
                        activity.date = dataLongGoal.date;
                        addApi(activity, "activities")
                    });
                })

            })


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

            addApi(dataShortGoal, "short-goals").then((res) => {
                dataActivity.map((activity) => {
                    const formData = new FormData();
                    //cuando seleccionamos un archivo pasamos el file y luego abajo se cambia el filename por el nombre + extension del archivo
                    formData.append('file', activity.filename); 

                    axios.post('file/upload', formData).then((response) => {
                        //Obtenemos el _id al añadir la meta en short_goals para luego añadirle ese mismo _id a ref_short_goals
                        activity.ref_goal = res.data;
                        //Obtenemos el filename al añadir un archivo en uploads.file e inmediatamente el servidor nos devuelve ese filename para poder añadirlo
                        activity.filename = response.data.filename;
                        activity.date = dataShortGoal.date;
                        addApi(activity, "activities")
                    });
                })

            })

        }

        closeAccept() //Al dar aceptar se cerrara la ventana 
    }
    return (

        <div ref={parent} className="form-goals">
            <div className="radios">
                <Radio value={"l"} label={'Objetivo a largo plazo'} onChange={handleRadioChange} checked={checked} classname={"radio"} />
                <Radio value={"c"} label={'Objetivo a corto plazo'} onChange={handleRadioChange} classname={"radio"} />
            </div>
            {inputRadio == "c" ?
                <React.Fragment>
                    <div className="inputs-short-goals">
                        <div className="inputs-time-goals">
                            <label>Hora &nbsp;</label>
                            <InputTime onChange={(e) => setInputHour2(e.target.value)} hour={{ hour1: inputHour1, hour2: inputHour2 }} />
                            <span> a </span>
                            <InputTime onChange={(e) => setInputHour1(e.target.value)} hour={{ hour1: inputHour1, hour2: inputHour2 }} />
                        </div>
                        <div>
                            <label>Descripción <span>*</span></label>
                            <Input onChange={(e) => setInputDesc(e.target.value)} />
                        </div>
                        <div>
                            <label>Depende de <span>*</span></label>
                            <ComboGoal day={day} month={month} onChange={(e) => setSelectCombo(e.target.value)} name={"-Selecciona un objetivo a largo plazo-"} longGoal={true} />
                            <div className="validation">{validation}</div>
                        </div>
                    </div>
                    <ActivityContext.Provider value={{ handleAddActivitiesData }}>
                        {openActivities.map((isOpen, index) => isOpen && (
                            <div className="add-activity">
                                <div className="line"></div>
                                <div key={index}>
                                    <button className="button-remove-activity" onClick={() => handleRemoveActivities(index)}>x</button>
                                    <AddActivities index={index} />
                                </div>
                            </div>
                        ))}
                    </ActivityContext.Provider>
                    <button className={`button-add-activity`} onClick={handleAddActivities}>Añadir una actividad<p>+</p></button>
                    <PrimaryButton handleClick={() => handleAddGoal(false)} name={"Crear Objetivo"} />
                </React.Fragment>
                :
                <React.Fragment>
                    <div>Objetivo Final</div>
                    <div>
                        <label>Descripción <span>*</span></label>
                        <Input onChange={(e) => setInputDesc(e.target.value)} />
                        <div className="validation">{validation}</div>
                    </div>
                    <ActivityContext.Provider value={{ handleAddActivitiesData }}>
                        {openActivities.map((isOpen, index) => isOpen && (
                            <div className="add-activity">
                                <div className="line"></div>
                                <div key={index}>
                                    <button className="button-remove-activity" onClick={() => handleRemoveActivities(index)}>x</button>
                                    <AddActivities index={index} />
                                </div>
                            </div>
                        ))}
                    </ActivityContext.Provider>
                    <button className={`button-add-activity`} onClick={handleAddActivities}>Añadir una actividad<p>+</p></button>
                    <PrimaryButton handleClick={() => handleAddGoal(true)} name={"Crear Objetivo"} />
                </React.Fragment>}
        </div>

    )
}
