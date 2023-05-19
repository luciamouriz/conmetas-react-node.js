import { useState } from "react";
import pin from "../../assets/pin.svg";
import { Input } from "../inputs/Input";

export const Panel = () => {
    const [images, setImages] = useState(Array(8).fill(''));

    const handleImageUpload = (event, index) => {
        const file = event.target.files[0];
        const reader = new FileReader();
        reader.onloadend = () => {
            const newImages = [...images];
            newImages[index] = reader.result;
            setImages(newImages);
        };
        reader.readAsDataURL(file);
    }

    const handleClick = (index) => {
        document.getElementById(`image-input-${index}`).click()
    }

    
    return (
        <div className='panel'>
            {Array(8).fill().map((_, index) => (
                <div key={index} className={`box-0${index}`}>
                    <div className='description'>
                        <Input classname={"input-description"} />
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
