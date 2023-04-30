import { useState } from "react";
import { addApi } from "../../../data/addApi";
import { updateApi } from "../../../data/updateApi";
import { PrimaryButton } from '../PrimaryButton';
import randomcolor from 'randomcolor';
import axios from "../../../axios";

export const ButtonAcceptActivities = ({ file, data,  closeAccept }) => {


    const handleAddActivity = () => {

        //Validaciones 
        /*  if (idLTG == "") {
             setValidation("*Tienes que añadirle una meta final a esta meta corta");
         } else if (radio == "c" && name == "") {
             setValidation("*Falta descripción");
         } else if (radio == "l" && name == "") {
             setValidation("*Falta descripción");
         } else if (hour != undefined && hour.hour1 == "" && hour.hour2 != "") {
             setValidation("*La hora de inicio tiene que completarse");
 
         } else {
 
             
             const userId = localStorage.getItem('user_id');
             const randomColor = randomcolor({
                 luminosity: 'light',
                 hue: 'random'
             }); */

        /* if (createOrUpdate.methods === "POST") { */
        
        const formData = new FormData();
        formData.append('file', file);
    
        axios.post('upload', formData)
          .then((response) => {
            data.fileId = response.data.fileId
            addApi(data, "activities")
            console.log(`date: ${data.date} title: ${data.title} description: ${data.description} file: ${data.fileId} link: ${data.link} idshort: ${data.ref_short_goals}`)
          })
          .catch((error) => {
            console.error(error);
          });
        
       

        /*}  else {

            if (radio === "c") {
                path = "short-goals"
                data = {

                    "description": name,
                    "start_time": hour.hour1,
                    "end_time": hour.hour2,
                    "ref_long_goals": idLTG

                };

            } else {
                path = "long-goals"
                data = {

                    "description": name

                };
            }
            updateApi(data, path, createOrUpdate.idGoal.id);
        }
*/
       /*  closeAccept()  *///Al dar aceptar se cerrara la ventana 

    
}

return (

    <PrimaryButton handleClick={handleAddActivity} name={"Aceptar"} />

)
}
