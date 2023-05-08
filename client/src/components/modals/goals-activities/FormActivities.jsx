import React, { useContext, useEffect, useState } from "react";
import { Input } from "../../inputs/Input";

export const ActivityContext = React.createContext();

export const FormActivities = ({ index, editActivity }) => {

  const [validation, setValidation] = useState('');

  //Mediante Provider pasaremos la funcion handleAddActivitiesData desde AddGoals
  //Por ello crearemos un useContext aqui
  const { handleAddActivitiesData } = useContext(ActivityContext);

  const [activityData, setActivityData] = useState(editActivity && {
    id: editActivity._id,
    date: '',
    title: editActivity.title,
    description: editActivity.description,
    filename: editActivity.filename,
    link: editActivity.link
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
  }, [activityData, index]);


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
        <Input onChange={(e) => handleInputChange('title', e.target.value)} value={editActivity && activityData.title} />
      </div>
      <div>
        <label>Descripción <span>*</span></label>
        <textarea onChange={(e) => handleInputChange('description', e.target.value)} value={editActivity && activityData.description}></textarea>
      </div>
      <div>
        <label>Adjuntar <span>*</span></label>

        <Input type="file" onChange={(e) => handleInputChange('filename', e.target.files[0])} />

        {/*         <img src={clip}/> */}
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