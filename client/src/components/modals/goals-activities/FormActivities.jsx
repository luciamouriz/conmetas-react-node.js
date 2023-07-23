import React, { useContext, useEffect, useState } from "react";
import { Input } from "../../inputs/Input";
import { getApi } from "../../../data/getApi";

export const ActivityContext = React.createContext();

export const FormActivities = ({ index, editActivity }) => {

  const [validation, setValidation] = useState('');
  const [filename, setFilename] = useState('');
  //Mediante Provider pasaremos la funcion handleAddActivitiesData desde AddGoals
  //Por ello crearemos un useContext aqui
  const { handleAddActivitiesData } = useContext(ActivityContext);


  //Creamos un metodo aparte para el nombre del archivo
  const getFilename = async() => {
    const response = await getApi(editActivity.ref_file, "file/upload")
    setFilename(response.data.filename);

  }


  const [activityData, setActivityData] = useState(editActivity && {
    id: editActivity._id,
    title: editActivity.title,
    description: editActivity.description,
    ref_file: editActivity.ref_file,
    link: editActivity.link,
    file: editActivity.file //Solo creado para pasar el file del input, solo se usa a nivel interno
  });

  //Al cambiar el valor de los input, cogeremos el valor y el nombre que le hemos dado
  // para añadirlo en el ActivityData en objeto
  const handleInputChange = (name, value) => {
    setActivityData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };


  useEffect(() => { //Cada vez que se añada una actividad nueva se actualizara la funcion
    handleAddActivitiesData(activityData, index);
    getFilename()
  }, [activityData, index]);


  return (
    <div className="form-activities">
      <div>
        <label>Titulo <span>*</span></label>
        <Input onChange={(e) => handleInputChange('title', e.target.value)} value={editActivity && activityData.title} />
      </div>
      <div>
        <label>Descripción <span>*</span></label>
        <textarea onChange={(e) => handleInputChange('description', e.target.value)} value={editActivity && activityData.description}></textarea>
      </div>
      {editActivity && <div className="current-file">
        <label>Archivo actual</label>
        <p>{filename}</p>
      </div>}
      <div>
        {editActivity ? <label>Reemplazar</label> : <label>Adjuntar <span>*</span></label>}
        <input type="file" accept=".jpg,.jpeg,.pdf,.doc,.docx,.png" className="input" onChange={(e) => handleInputChange('file', e.target.files[0])} />
        <p className="text-attach">Puedes adjuntar jpg, pdf, word y png hasta 20mb.</p>
      </div>
      <div>
        <label>Enlace </label>
        <Input onChange={(e) => handleInputChange('link', e.target.value)} value={editActivity && activityData.link} />
        <p>Enlace externo donde has realizado tu actividad.</p>
      </div>
      <div className="validation">{validation}</div>
    </div>
  )
}