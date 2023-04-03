import React, { useContext, useEffect } from "react"
import { useState } from "react"
import { ButtonAccept } from "../../buttons/accept/ButtonAccept"
import { ComboBox } from "../../combobox/ComboBox"
import { GetOneGoal } from "../../data/GetOneGoal"
import { Input } from "../../inputs/Input"
import { InputTime } from "../../inputs/InputTime"
import { Radio } from "../../inputs/Radio"
import { MyContext } from '../../MyProvider'

export const ModalEditGoals = ({ idGoal, closeAccept }) => {



    const [goal, setGoal] = useState([]);
    const [inputHour1, setInputHour1] = useState('');
    const [inputHour2, setInputHour2] = useState('');
    const [inputDesc, setInputDesc] = useState('');
    const [inputRadio, setInputRadio] = useState('l');
    const [selectCombo, setSelectCombo] = useState('');
    const [validation, setValidation] = useState('');
    const { day, month, year } = useContext(MyContext);
    const numMonth = (Number(month) + 1).toString().padStart(2, "0");
    /**
     * Controlamos que la meta a corto plazo no supere la fecha de la meta a largo plazo.
     * Asi que si cambia el id de meta a largo plazo en el combobox lo va a coger el useEffect
     */
    useEffect(() => {
        idGoal.id && GetOneGoal(idGoal.id, idGoal.class).then(response => {
            setGoal(response.data)
            setInputDesc(response.data.description)
            setSelectCombo(response.data.ref_long_goals)
            setInputHour1(response.data.start_time)
            setInputHour2(response.data.end_time)
        });
       
    }, [idGoal.id]);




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


    const handleValidation = (value) => {
        setValidation(value);
    }

    return (

        <div className="form">
            <div className="radios">
                {idGoal.class == "long-goals" ?
                    <>
                        <Radio value={"l"} label={'Objetivo a largo plazo'} checked={true} />
                        <Radio value={"c"} label={'Objetivo a corto plazo'} checked={false} />
                    </>
                    : idGoal.class == "short-goals" &&
                    <>
                        <Radio value={"l"} label={'Objetivo a largo plazo'} checked={false} />
                        <Radio value={"c"} label={'Objetivo a corto plazo'} checked={true} />
                    </>
                }
            </div>
            {idGoal.class == "short-goals" ?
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
                            <Input onChange={handleInputDescChange} value={inputDesc}/>
                        </div>
                        <div>
                            <label>Depende de <span>*</span></label>
                            <ComboBox onChange={handleSelectComboChange} value={selectCombo}/>
                            <div className="validation">{validation}</div>
                        </div>

                    </div>
                    <div className="buttons-back-accept">
                        <ButtonAccept date={year + "-" + numMonth + "-" + day.toString().padStart(2, "0")} radio={inputRadio} hour={{ hour1: inputHour1, hour2: inputHour2 }} name={inputDesc} idLTG={selectCombo} setValidation={handleValidation} closeAccept={closeAccept} />
                    </div>
                </React.Fragment>
                :
                <React.Fragment>
                    <div>Objetivo Final</div>
                    <div>
                        <label>Descripción <span>*</span></label>
                        <Input onChange={handleInputDescChange} value={inputDesc} />
                        <div className="validation">{validation}</div>
                    </div>
                    <div className="buttons-back-accept">
                        <ButtonAccept date={year + "-" + numMonth + "-" + day.toString().padStart(2, "0")} radio={inputRadio} name={inputDesc} setValidation={handleValidation} closeAccept={closeAccept} />
                    </div>
                </React.Fragment>}
        </div>




    )
}
