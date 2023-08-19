import { useEffect, useState } from "react";
import pin from "../../assets/pin.svg";
import { Input } from "../inputs/Input";
import axios from "../../axios";
import { updateApi } from "../../data/updateApi";
import { getApi } from "../../data/getApi";
import { addApi } from "../../data/addApi";
import { deleteApi } from "../../data/deleteApi";
import { urlView } from "../../generic";

export const Panel = () => {
    const [images, setImages] = useState(Array(8).fill(''));
    const [inputTitle, setInputTitle] = useState([]);

    useEffect(() => {
        //Obtenemos PANEL
        getApi(localStorage.getItem('user_id'), "users").then((response) => {
            //Obtenemos Fotos del Panel
            getApi(response.data.ref_panel, "panel-pics").then((resPanel) => {
                //recorremos array de fotos y le asignamos la URL
                const imageUrls = resPanel.data.ref_pics.map((pics) => `${urlView}${pics}`);
                setImages(imageUrls);

            })

        })

    }, []);

    const handleImageUpload = (event, index) => {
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

        getApi(localStorage.getItem('user_id'), "users").then((res) => {

            try {
                const response = deleteApi("panel-pics", `${res.data.ref_panel}/${event.target.id}`)
                return response.data
            } catch (error) {
                axios.post('file/upload-panel', formData).then((response) => {
                    if (res.data.ref_panel === "") {
                        addApi({ ref_pics: response.data.id, position: event.target.id }, "panel-pics").then((resPanel) => {
                            console.log(resPanel.data._id)
                            updateApi({ ref_panel: resPanel.data._id }, "users", localStorage.getItem('user_id'))
                        })

                    } else {
                        updateApi({ ref_pics: response.data.id, position: event.target.id }, "panel-pics", res.data.ref_panel)
                    }
                });
            }

        })

    }

    const handleClick = (index) => {
        document.getElementById(`${index}`).click()
    }

    const handleClickFile = (index) => {
        document.getElementById(`${index}`).click()
    }

    return (
        <div className='panel'>
            {images.map((image, index) => (
                <div key={index} className={`box-0${index}`}>
                    <div className='title'>
                        <Input onChange={(e) => setInputTitle(e.target.value)} classname={"input-title"} />
                        <img src={pin} />
                    </div>
                    <button onClick={() => handleClick(index)}>{!images[index] && "+"}</button>
                    <input id={`${index}`} type="file" onChange={(event) => handleImageUpload(event, index)} />
                    {images[index] && <img src={images[index]} alt={`Uploaded image ${index}`} />}
                </div>
            ))}
        </div>
    )
}
