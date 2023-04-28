
import { useContext, useState } from "react";
import arrowBack from "../../../assets/arrow-back.svg"
import { SecondaryButton } from "../../buttons/SecondaryButton"
import { Input } from "../../inputs/Input";
import { ComboGoal } from "../../combobox/ComboGoal";
import { MyContext } from "../../MyProvider";
import { PrimaryButton } from "../../buttons/PrimaryButton";
import axios from "../../../axios";

export const ModalAddActivities = ({ back, closeAccept }) => {

  const [inputDesc, setInputDesc] = useState('');
  const [inputTitle, setInputTitle] = useState('');
  const { day, month, year } = useContext(MyContext);
  const [selectCombo, setSelectCombo] = useState('');
  const [file, setFile] = useState(null);

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleUpload = () => {
    const formData = new FormData();
    formData.append('file', file);

    axios.post('upload', formData)
      .then((response) => {
        console.log(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  };

  const handleInputDescChange = (value) => {
    setInputDesc(value);
  }

  const handleInputTitleChange = (value) => {
    setInputTitle(value);
  }

  const handleSelectComboChange = (value) => {
    setSelectCombo(value);
  }

  return (
    <div className="form-activities">
      <div>
        <label>Titulo <span>*</span></label>
        <Input onChange={handleInputTitleChange} />
      </div>
      <div>
        <label>Descripción <span>*</span></label>
        <Input onChange={handleInputDescChange} />
      </div>
      <div>
        <label>Depende de <span>*</span></label>
        <ComboGoal day={day} month={month} onChange={handleSelectComboChange} name={"-Selecciona un objetivo a corto plazo-"} longGoal={false} />
        {/* <div className="validation">{validation}</div> */}
      </div>
      <div>
        <input type="file" onChange={handleFileChange} />
        <button onClick={handleUpload}>Subir archivo</button>
      </div>
      <div>
        <label>Enlace</label>
        <Input onChange={handleInputDescChange} />
      </div>
      <div className="validation">valida</div>
      <div className="buttons-back-accept">
        <SecondaryButton handleClick={back} name={"Atras"}>
          <img src={arrowBack} alt="Atras" />
        </SecondaryButton>
        <PrimaryButton name={"Aceptar"} />
        {/*   <ButtonAcceptGoals date={year + "-" + numMonth + "-" + day.toString().padStart(2, "0")} radio={inputRadio} name={inputDesc} setValidation={handleValidation} closeAccept={closeAccept} createOrUpdate={{ methods: "POST" }} /> */}
      </div>
    </div>
  )
}
