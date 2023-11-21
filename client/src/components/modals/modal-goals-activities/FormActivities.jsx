import React, { useContext, useEffect, useState } from "react";
import { Input } from "../../inputs/Input";
import { getApi } from "../../../data/getApi";
import { TextArea } from "../../textarea/TextArea";
import './modal-goals-activities.scss';

export const ActivityContext = React.createContext();

export const FormActivities = ({ index, editActivity }) => {

  const [filename, setFilename] = useState('');

  //Mediante Provider pasaremos la funcion handleAddActivitiesData desde AddGoals
  //Por ello crearemos un useContext aqui
  const { handleAddActivitiesData } = useContext(ActivityContext);


  //Creamos un metodo aparte para obtener el nombre del archivo
  const getFilename = async () => {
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
      [name]: value,
      ref_user: localStorage.getItem('user_id')
    }));
  };


  useEffect(() => { //Cada vez que se añada una actividad nueva se actualizara la funcion
    handleAddActivitiesData(activityData, index);
    editActivity && editActivity.ref_file && getFilename() //Si existe un archivo y estamos editando
  }, [activityData, index]);


  return (
    <div className="form-activities">
      
      <label htmlFor="title">Titulo <span>*</span></label>
      <Input id={'title'} maxlength={30} onChange={(e) => handleInputChange('title', e.target.value)} value={editActivity && activityData.title} />

      <label htmlFor="descriptionAct">Descripción</label>
      <TextArea id={'descriptionAct'} maxlength={80} onChange={(e) => handleInputChange('description', e.target.value)} value={editActivity && activityData.description} />

      {editActivity && editActivity.ref_file && <div className="current-file">
        <label>Archivo actual</label>
        <p>{filename}</p>
      </div>}

      {editActivity && editActivity.ref_file ? <label htmlFor="file">Reemplazar</label> : <label htmlFor="file">Adjuntar</label>}
      <input id={'file'} type="file" accept=".jpg,.jpeg,.pdf,.doc,.docx,.png" className="input" onChange={(e) => handleInputChange('file', e.target.files[0])} />
      <p className="text-small">Puedes adjuntar jpg, pdf, word y png hasta 20mb.</p>

      <label htmlFor="link">Enlace </label>
      <Input id={'link'} onChange={(e) => handleInputChange('link', e.target.value)} value={editActivity && activityData.link} />
      <p className="text-small">Enlace externo donde has realizado tu actividad.</p>
    </div>
  )
}