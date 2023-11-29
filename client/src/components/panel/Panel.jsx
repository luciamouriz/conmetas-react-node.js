import { useEffect, useState } from "react";
import pin from "../../assets/pin.svg";
import { Input } from "../inputs/Input";
import axios from "../../axios";
import { updateApi } from "../../data/updateApi";
import { getApi } from "../../data/getApi";
import { addApi } from "../../data/addApi";
import { deleteApi } from "../../data/deleteApi";
import { pathPanel, pathUsers, urlView } from "../../generic";
import './panel.scss';

export const Panel = () => {
    const [images, setImages] = useState(Array(8).fill(''));
    const [descriptions, setDescriptions] = useState([]);
    const [showButton, setShowButton] = useState(false);

    useEffect(() => {
        //Obtenemos PANEL

        getApi(localStorage.getItem('user_id'), pathUsers).then((response) => {
            //Obtenemos Fotos y descripcion del Panel
            response.data.ref_panel && getApi(response.data.ref_panel, pathPanel).then((resPanel) => {
                //recorremos array de fotos y le asignamos la URL
                const imageUrls = resPanel.data.ref_pics.map((pics) => pics !== null && pics != "" ? `${urlView}${pics}` : "");
                const description = resPanel.data.descriptions.map((des) => des !== null && des !== "" ? des : "");
                setDescriptions(description)
                setImages(imageUrls);
            })

        })

    }, []);



    /*Cargamos la imagen, cogemos el file para luego añadirlo mas adelante*/
    const handleImageUpload = async (event, index) => {
        const file = event.target.files[0];
        const reader = new FileReader();
        reader.onloadend = () => {
            const newImages = [...images];
            newImages[index] = reader.result;
            setImages(newImages);
        };

        reader.readAsDataURL(file);

        const formData = new FormData();
        formData.append('file', file);

        /*Si ref_panel esta vacio, crearemos uno con el id de la imagen que nos a proporcionado el servidor (file/upload-panel) 
        * y la posicion donde debe de estar en el array en la base de datos que eso lo sacamos del id del elemento HTML
        * y en la coleccion users lo actualizaremos con el id del panel que nos a dado desde el POST, para que esten asociados        
        */
        await getApi(localStorage.getItem('user_id'), pathUsers).then((res) => {
            axios.post('file/upload-panel', formData).then((response) => {
                if (res.data.ref_panel === "") {
                    addApi({ ref_pics: response.data.id, descriptions: descriptions[event.target.id], position: index }, pathPanel).then((resPanel) => {
                        updateApi({ ref_panel: resPanel.data._id }, pathUsers, localStorage.getItem('user_id'))
                    })

                } else {
                    getApi(`${res.data.ref_panel}/${index}`, pathPanel).then((resPanel) => {
                        if (resPanel.data === '') {
                            updateApi({ ref_pics: response.data.id, descriptions: descriptions[event.target.id], position: index }, pathPanel, res.data.ref_panel)
                        } else {
                            deleteApi(pathPanel, `${res.data.ref_panel}/${index}`)
                            updateApi({ ref_pics: response.data.id, descriptions: descriptions[event.target.id], position: index }, pathPanel, res.data.ref_panel)
                        }

                    });
                }
            });

        })

    }

    const handleDescriptionChange = async (e, index) => {
        // Actualiza el estado local para reflejar el cambio en el input.
        const updatedDescriptions = [...descriptions];
        updatedDescriptions[index] = e.target.value;
        setDescriptions(updatedDescriptions);

        await getApi(localStorage.getItem('user_id'), pathUsers).then((res) => {
            if (res.data.ref_panel === "") {
                addApi({ descriptions: e.target.value, position: e.target.id }, pathPanel).then((resPanel) => {
                    updateApi({ ref_panel: resPanel.data._id }, pathUsers, localStorage.getItem('user_id'))
                })

            } else {
                /*    deleteApi(pathPanel, `${res.data.ref_panel}/${event.target.id}`)  */
                updateApi({ descriptions: e.target.value, position: e.target.id }, pathPanel, res.data.ref_panel)
            }


        })
    };

    /*Para hacer un input file mas visual, tenemos un button y un input file que tendra un display:none, y cuando hacemos 
    click en el boton + nos aparece el input file que estaba desactivado. De esto , esta funcion*/
    const handleClick = (index) => {
        document.getElementById(`file-${index}`).click()
    }

    const handleDeletePic = (index) => {
        /*Eliminamos internamente*/
        getApi(localStorage.getItem('user_id'), pathUsers).then((res) => {
            deleteApi(pathPanel, `${res.data.ref_panel}/${index}`)
        })

        /*Eliminamos visualmente*/
        const updatedDescriptions = [...descriptions];
        updatedDescriptions[index] = "";
        setDescriptions(updatedDescriptions);

        const updatedImages = [...images];
        updatedImages[index] = "";
        setImages(updatedImages);
    }

    const handleMouseEnter = (index) => {
        /*Aparece el boton eliminar X*/
        setShowButton(index);
    };

    const handleMouseLeave = () => {
        setShowButton(null);
    };

    return (
        <div className='panel'>
            {Array(8).fill().map((image, index) => (
                <div key={index} className={`box-0${index}`}
                    onMouseEnter={() => handleMouseEnter(index)}
                    onMouseLeave={handleMouseLeave}>
                    <div className='description'>
                        <Input
                            id={`${index}`}
                            onChange={(e) => handleDescriptionChange(e, index)}
                            classname={"input-description input"}
                            value={descriptions[index]} />
                        <img src={pin} className="pin" alt="pin" />
                    </div>
                    <button className="plus" onClick={() => handleClick(index)}>{!images[index] && "+"}</button>
                    {showButton === index && <button className="delete-pic" onClick={() => handleDeletePic(index)}>✕</button>}
                    <input id={`file-${index}`} type="file" onChange={(event) => handleImageUpload(event, index)} />
                    {images[index] && <img className='photo' src={images[index]} alt={`Uploaded image ${index}`} />}
                </div>
            ))}
        </div>
    )
}
