
import { useContext, useState } from "react";
import arrowBack from "../../../assets/arrow-back.svg"
import { SecondaryButton } from "../../buttons/SecondaryButton"
import { Input } from "../../inputs/Input";
import { ComboGoal } from "../../combobox/ComboGoal";
import { MyContext } from "../../MyProvider";
import { PrimaryButton } from "../../buttons/PrimaryButton";
import clip from "../../../assets/clip.svg"
import { ButtonAcceptActivities } from "../../buttons/accept/ButtonAcceptActivities";

export const ModalAddActivities = ({ back, closeAccept }) => {

  const [inputDesc, setInputDesc] = useState(null);
  const [inputTitle, setInputTitle] = useState('');
  const { day, month, year } = useContext(MyContext);
  const [selectCombo, setSelectCombo] = useState('');
  const [file, setFile] = useState(null);
  const [validation, setValidation] = useState('');
  const [inputLink, setInputLink] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
 

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };


  const handleInputDescChange = (event) => {
    setInputDesc(event.target.value);
  }

  const handleInputTitleChange = (value) => {
    setInputTitle(value);
  }

  const handleSelectComboChange = (value) => {
    setSelectCombo(value);
  }

  const handleInputLinkChange = (value) => {
    setInputLink(value);
  }

  const handleValidation = (value) => {
    setValidation(value);
  }

  const numMonth = (Number(month) + 1).toString().padStart(2, "0");
  const data = {
    date: year + "-" + numMonth + "-" + day.toString().padStart(2, "0"),
    title: inputTitle,
    description: inputDesc,
    fileId: file,
    link: inputLink,
    ref_short_goals: selectCombo
  }

  return (
    <div className="form-activities">
      {/* <div>
        <label>Portada</label>
        <input type="file" onChange={(event) => {
          setSelectedImage(URL.createObjectURL(event.target.files[0]));
        }} />
        <div className="image-preview" >
          {selectedImage && (<img src={selectedImage} alt="Selected" />)}
        </div>

      </div> */}
      <div>
        <label>Titulo <span>*</span></label>
        <Input onChange={handleInputTitleChange} />
      </div>
      <div>
        <label>Descripción <span>*</span></label>
        <textarea onChange={handleInputDescChange}></textarea>
      </div>
      <div>
        <label>Depende de <span>*</span></label>
        <ComboGoal day={day} month={month} onChange={handleSelectComboChange} name={"-Selecciona un objetivo a corto plazo-"} longGoal={false} />
        {/* <div className="validation">{validation}</div> */}
      </div>
      <div>
        <label>Adjuntar <span>*</span></label>
        <input className="input" type="file" onChange={handleFileChange} />
        {/*         <img src={clip}/> */}
        <p className="text-attach">Puedes adjuntar jpg, pdf, word y png hasta 20mb.</p>
      </div>
      <div>
        <label>Enlace </label>
        <Input onChange={handleInputLinkChange} />
        <p>Enlace externo donde has realizado tu actividad.</p>
      </div>
      <div className="validation">{validation}</div>
      <div className="buttons-back-accept">
        <SecondaryButton handleClick={back} name={"Atras"}>
          <img src={arrowBack} alt="Atras" />
        </SecondaryButton>
        <ButtonAcceptActivities file={file} data={data} closeAccept={closeAccept} />
        {/*   <ButtonAcceptGoals date={year + "-" + numMonth + "-" + day.toString().padStart(2, "0")} radio={inputRadio} name={inputDesc} setValidation={handleValidation} closeAccept={closeAccept} createOrUpdate={{ methods: "POST" }} /> */}
      </div>
    </div>
  )
}
