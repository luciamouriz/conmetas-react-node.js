import React, { useContext } from "react"
import { useState } from "react"
import { ButtonAcceptGoals } from "../../buttons/accept/ButtonAcceptGoals"
import { ComboGoal } from "../../combobox/ComboGoal"
import { Input } from "../../inputs/Input"
import { InputTime } from "../../inputs/InputTime"
import { Radio } from "../../inputs/Radio"
import { MyContext } from '../../MyProvider'
import { SecondaryButton } from "../../buttons/SecondaryButton"
import arrowBack from "../../../assets/arrow-back.svg"
import { AddActivities } from "./AddActivities"

export const AddGoals = ({ back, closeAccept }) => {

    const [inputHour1, setInputHour1] = useState('');
    const [inputHour2, setInputHour2] = useState('');
    const [inputDesc, setInputDesc] = useState('');
    const [inputRadio, setInputRadio] = useState('l');
    const [selectCombo, setSelectCombo] = useState('');
    const [checked, setChecked] = useState(true);
    const [validation, setValidation] = useState('');
    const { day, month, year } = useContext(MyContext);
    const [showActivities, setShowActivities] = useState(false);
    const [componentCount, setComponentCount] = useState(0);
    const [openActivities, setOpenActivities] = useState([]);

    const numMonth = (Number(month) + 1).toString().padStart(2, "0");

    const handleInputHour1Change = (value) => {
        setInputHour1(value);
    }

    const handleInputHour2Change = (value) => {
        setInputHour2(value);
    }

    const handleInputDescChange = (value) => {
        setInputDesc(value);
        setValidation(""); //Al añadir texto a descripcion se quitara el texto de validacion
    }

    const handleSelectComboChange = (value) => {
        setSelectCombo(value);
    }

    const handleRadioChange = (value) => {
        setInputRadio(value);
        if (checked === true) {
            setInputDesc("");
            setValidation("");
            setChecked(false);

        } else {
            setInputDesc("");
            setValidation("");
            setChecked(true);
        }
    }

    const handleValidation = (value) => {
        setValidation(value);
    }

    
    const handleRemoveActivities = (index) => {
        const updatedActivities = [...openActivities];
        updatedActivities[index] = false;
        setOpenActivities(updatedActivities);

    }


    const handleAddActivities = () => {
        setComponentCount(componentCount + 1);
        setOpenActivities([...openActivities, true]);
    };


    return (

        <div className="form-goals">
            <div className="radios">
                <Radio value={"l"} label={'Objetivo a largo plazo'} onChange={handleRadioChange} checked={checked} classname={"radio"} />
                <Radio value={"c"} label={'Objetivo a corto plazo'} onChange={handleRadioChange} classname={"radio"} />
            </div>
            {inputRadio == "c" ?
                <React.Fragment>
                    <div className="inputs-short-goals">
                        <div className="inputs-time-goals">
                            <label>Hora &nbsp;</label>
                            <InputTime onChange={handleInputHour1Change} hour={{ hour1: inputHour1, hour2: inputHour2 }} />
                            <span> a </span>
                            <InputTime onChange={handleInputHour2Change} hour={{ hour1: inputHour1, hour2: inputHour2 }} />
                        </div>
                        <div>
                            <label>Descripción <span>*</span></label>
                            <Input onChange={handleInputDescChange} />
                        </div>
                        <div>
                            <label>Depende de <span>*</span></label>
                            <ComboGoal day={day} month={month} onChange={handleSelectComboChange} name={"-Selecciona un objetivo a largo plazo-"} longGoal={true} />
                            <div className="validation">{validation}</div>
                        </div>

                    </div>
                    {openActivities.map((isOpen, index) => isOpen && (
                        <div className="add-activity">
                            <div className="line"></div>
                            <div key={index}>
                                <button className="button-remove-activity" onClick={() => handleRemoveActivities(index)}>x</button>
                                <AddActivities />
                            </div>
                        </div>
                    ))}

                    <button className={`button-add-activity`} onClick={handleAddActivities}>Añadir una actividad<p>+</p></button>
                    <div className="buttons-back-accept">
                        <SecondaryButton handleClick={back} name={"Atras"}>
                            <img src={arrowBack} alt="Atras" />
                        </SecondaryButton>
                        <ButtonAcceptGoals date={year + "-" + numMonth + "-" + day.toString().padStart(2, "0")} radio={inputRadio} hour={{ hour1: inputHour1, hour2: inputHour2 }} name={inputDesc} idLTG={selectCombo} setValidation={handleValidation} closeAccept={closeAccept} createOrUpdate={{ methods: "POST" }} />
                    </div>
                </React.Fragment>
                :
                <React.Fragment>
                    <div>Objetivo Final</div>
                    <div>
                        <label>Descripción <span>*</span></label>
                        <Input onChange={handleInputDescChange} />
                        <div className="validation">{validation}</div>
                    </div>
                    <div className="buttons-back-accept">
                        <SecondaryButton handleClick={back} name={"Atras"}>
                            <img src={arrowBack} alt="Atras" />
                        </SecondaryButton>
                        <ButtonAcceptGoals date={year + "-" + numMonth + "-" + day.toString().padStart(2, "0")} radio={inputRadio} name={inputDesc} setValidation={handleValidation} closeAccept={closeAccept} createOrUpdate={{ methods: "POST" }} />
                    </div>
                </React.Fragment>}
        </div>




    )
}
