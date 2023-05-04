import React, { useEffect } from "react"
import { useState } from "react"
import { ComboGoal } from "../../combobox/ComboGoal"
import { Input } from "../../inputs/Input"
import { InputTime } from "../../inputs/InputTime"
import { Radio } from "../../inputs/Radio"
import { getApi } from "../../../data/getApi"
import { PrimaryButton } from "../../buttons/PrimaryButton"

export const EditGoals = ({ idGoal, closeAccept }) => {


    const [inputHour1, setInputHour1] = useState('');
    const [inputHour2, setInputHour2] = useState('');
    const [inputDesc, setInputDesc] = useState('');
    const [selectCombo, setSelectCombo] = useState('');
    const [validation, setValidation] = useState('');

    /**
     * Controlamos que la meta a corto plazo no supere la fecha de la meta a largo plazo.
     * Asi que si cambia el id de meta a largo plazo en el combobox lo va a coger el useEffect
     */
    useEffect(() => {
        idGoal.id && getApi(idGoal.id, idGoal.url).then(response => {
            setInputDesc(response.data.description)
            setSelectCombo(response.data.ref_long_goals)
            setInputHour1(response.data.start_time)
            setInputHour2(response.data.end_time)
        });

    }, [idGoal.id]);




    const handleInputHour1Change = (e) => {
        setInputHour1(e.target.value);
    }

    const handleInputHour2Change = (e) => {
        setInputHour2(e.target.value);
    }

    const handleInputDescChange = (e) => {
        setInputDesc(e.target.value);
        setValidation(""); //Al añadir texto a descripcion se quitara el texto de validacion
    }

    const handleSelectComboChange = (e) => {
        setSelectCombo(e.target.value);
    }


    const handleValidation = (e) => {
        setValidation(e.target.value);
    }

    return (

        <div className="form-goals">
            <div className="radios">
                {idGoal.url == "long-goals" ?
                    <>
                        <Radio value={"l"} label={'Objetivo a largo plazo'} checked={true} />
                        <Radio value={"c"} label={'Objetivo a corto plazo'} checked={false} />
                    </>
                    : idGoal.url == "short-goals" &&
                    <>
                        <Radio value={"l"} label={'Objetivo a largo plazo'} checked={false} />
                        <Radio value={"c"} label={'Objetivo a corto plazo'} checked={true} />
                    </>
                }
            </div>
            {idGoal.url == "short-goals" ?
                <React.Fragment>
                    <div className="inputs-short-goals">
                        <div className="inputs-time-goals">
                            <label>Hora &nbsp;</label>
                            <InputTime onChange={handleInputHour1Change} value={inputHour1} hour={{ hour1: inputHour1, hour2: inputHour2 }} />
                            <span> a </span>
                            <InputTime onChange={handleInputHour2Change} value={inputHour2} hour={{ hour1: inputHour1, hour2: inputHour2 }} />
                        </div>
                        <div>
                            <label>Descripción <span>*</span></label>
                            <Input onChange={handleInputDescChange} value={inputDesc} />
                        </div>
                        <div>
                            <label>Depende de <span>*</span></label>
                            <ComboGoal onChange={handleSelectComboChange} value={selectCombo} name={"-Selecciona un objetivo a largo plazo-"} longGoal={true} />
                            <div className="validation">{validation}</div>
                        </div>
                    </div>
                    <PrimaryButton name={"Editar Objetivo"}/>
                </React.Fragment>
                :
                <React.Fragment>
                    <div>Objetivo Final</div>
                    <div>
                        <label>Descripción <span>*</span></label>
                        <Input onChange={handleInputDescChange} value={inputDesc} />
                        <div className="validation">{validation}</div>
                    </div>
                    <PrimaryButton name={"Editar Objetivo"}/>
                </React.Fragment>}
        </div>




    )
}
