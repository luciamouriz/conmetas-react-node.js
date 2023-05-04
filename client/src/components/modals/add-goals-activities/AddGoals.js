
import axios from "../../../axios";
import { addApi } from "../../../data/addApi"

export const AddGoals = (dataGoal, dataActivity, url) => {

    console.log("ADDGOALS")
    addApi(dataGoal, url).then((res) => {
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
                activity.date = dataGoal.date;
                addApi(activity, "activities")
            });
        })

    })
}



{/* <div ref={parent} className="form-goals">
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
        </div> */}
