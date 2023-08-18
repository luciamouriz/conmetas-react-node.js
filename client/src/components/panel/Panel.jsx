import { useState } from "react";
import pin from "../../assets/pin.svg";
import { Input } from "../inputs/Input";
import axios from "../../axios";
import { updateApi } from "../../data/updateApi";
import { getApi } from "../../data/getApi";
import { addApi } from "../../data/addApi";

export const Panel = () => {
    const [images, setImages] = useState(Array(8).fill(''));
    const [inputTitle, setInputTitle] = useState([]);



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
            axios.post('file/upload-panel', formData).then((response) => {
                /*  response.data.filename; */
                console.log(response.data.id)
                updateApi({ ref_panel: response.data.id }, "users", localStorage.getItem('user_id'))
                /* updateApi({ ref_pics: response.data.id }, "panel-pics", res.data.ref_panel) */
                addApi({ ref_pics: response.data.id }, "panel-pics")
            });
        })

    }

    const handleClick = (index) => {
        document.getElementById(`image-input-${index}`).click()
    }

    const handleClickFile = (index) => {
        document.getElementById(`image-input-${index}`).click()
    }

    return (
        <div className='panel'>
            {Array(8).fill().map((_, index) => (
                <div key={index} className={`box-0${index}`}>
                    <div className='title'>
                        <Input onChange={(e) => setInputTitle(e.target.value)} classname={"input-title"} />
                        <img src={pin} />
                    </div>
                    <button onClick={() => handleClick(index)}>{!images[index] && "+"}</button>
                    <input id={`image-input-${index}`} type="file" onChange={(event) => handleImageUpload(event, index)} />
                    {images[index] && <img src={images[index]} alt={`Uploaded image ${index}`} />}
                </div>
            ))}
        </div>
    )
}
