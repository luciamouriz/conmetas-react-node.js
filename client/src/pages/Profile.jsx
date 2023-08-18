import React, { useEffect, useRef, useState } from 'react'
import userPhoto from "../assets/user.svg"
import { Input } from '../components/inputs/Input'
import { PrimaryButton } from '../components/buttons/PrimaryButton';
import { SecondaryButton } from '../components/buttons/SecondaryButton';
import { getApi } from '../data/getApi';
import { pathUserLinks, pathUsers, urlView, user_id } from '../generic';
import { updateApi } from '../data/updateApi';
import axios from "../axios";
import { deleteApi } from '../data/deleteApi';
import { validateEmail } from '../validations';
import { Footer } from '../components/footer/Footer';
import { Link } from 'react-router-dom';

export const Profile = () => {

  const [inputCurrentPassword, setInputCurrentPassword] = useState('');
  const [inputPassword, setInputPassword] = useState('');
  const [inputRepeatPassword, setInputRepeatPassword] = useState('');
  const [dataPassword, setDataPassword] = useState('');
  const [inputUser, setInputUser] = useState('');
  const [inputName, setInputName] = useState('');
  const [inputEmail, setInputEmail] = useState('');
  const [inputSurname, setInputSurname] = useState('');
  const [inputFacebook, setInputFacebook] = useState('');
  const [inputInstagram, setInputInstagram] = useState('');
  const [inputLinkedin, setInputLinkedin] = useState('');
  const [inputPinterest, setInputPinterest] = useState('');
  const [inputNotion, setInputNotion] = useState('');
  const [inputGithub, setInputGithub] = useState('');
  const [inputYoutube, setInputYoutube] = useState('');
  const [inputTwitter, setInputTwitter] = useState('');
  const [inputCodePen, setInputCodePen] = useState('');
  const [selectedImage, setSelectedImage] = useState('');
  const [selectedFile, setSelectedFile] = useState('');
  const [validate, setValidate] = useState('');
  const [confirmation, setConfirmation] = useState(false);
  const [refImg, setRefImg] = useState('');

  const inputRef = useRef(null);




  useEffect(() => {

    //Obtenemos datos del usuario
    getApi(user_id, pathUsers).then((response) => {
      response.data.ref_img ? setSelectedImage(`${urlView}${response.data.ref_img}`) : setSelectedImage(userPhoto)
      setRefImg(response.data.ref_img)
      setDataPassword(response.data.password)
      setInputUser(response.data.user)
      setInputSurname(response.data.surname)
      setInputName(response.data.name)
      setInputEmail(response.data.email)

      //Obtenemos enlaces del usuario
      getApi(response.data.ref_links, pathUserLinks).then((res) => {
        setInputFacebook(res.data.facebook)
        setInputInstagram(res.data.instagram)
        setInputLinkedin(res.data.linkedin)
        setInputPinterest(res.data.pinterest)
        setInputNotion(res.data.notion)
        setInputGithub(res.data.github)
        setInputYoutube(res.data.youtube)
        setInputTwitter(res.data.twitter)
        setInputCodePen(res.data.codepen)
      })
    })


  }, []);

  const userValidate = () => {
    let res;
    const hasMinimumLength = inputPassword.length >= 8;
    const hasNumber = /[0-9]/.test(inputPassword);
    const hasUppercase = /[A-Z]/.test(inputPassword);

    if (validateEmail(inputEmail) === false) {
      setValidate("Por favor, ingresa un email válido.");
      res = false;
    } else
      if (inputCurrentPassword != "" || inputPassword != "" || inputRepeatPassword != "") {
        if (dataPassword !== inputCurrentPassword) {
          setValidate("La contraseña no es la que usted tiene actualmente.")
          res = false;
        } else if (!hasMinimumLength) {
          setValidate("La contraseña nueva debe tener al menos 8 caracteres.");
          res = false;
        } else if (!hasNumber) {
          setValidate("La contraseña nueva debe contener al menos un número.");
          res = false;
        } else if (!hasUppercase) {
          setValidate("La contraseña nueva debe contener al menos una letra mayúscula.");
          res = false;
        } else if (inputPassword != inputRepeatPassword) {
          setValidate("La contraseña nueva y repetir contraseña deben ser iguales.");
          res = false;
        } else {
          setValidate("")
          res = true;
        }

      } else {
        res = true;
      }


    return res;
  }

  const handleSave = () => {

    if (userValidate()) {
      const formData = new FormData();
      formData.append('file', selectedFile);

      const dataLinks = {
        facebook: inputFacebook,
        instagram: inputInstagram,
        linkedin: inputLinkedin,
        twitter: inputTwitter,
        pinterest: inputPinterest,
        youtube: inputYoutube,
        github: inputGithub,
        codepen: inputCodePen,
        notion: inputNotion
      }

      const dataUser = {
        user: inputUser,
        name: inputName,
        surname: inputSurname,
        email: inputEmail
      }


      if (selectedFile || refImg === "") {
        deleteApi("file/upload", refImg)
        axios.post('file/upload', formData).then((response) => {
          dataUser.ref_img = response.data.id
          updateApi(dataUser, pathUsers, user_id).then((res) => {
            updateApi(dataLinks, pathUserLinks, res.data.ref_links)
            window.location.reload();
            setConfirmation(true)
          })
        });


      } else {

        updateApi(dataUser, pathUsers, user_id).then((res) => {
          updateApi(dataLinks, pathUserLinks, res.data.ref_links)
          window.location.reload();
          setConfirmation(true)
        })

      }




      /*  }) */
    }
  }

  const handleUp = () => {
    inputRef.current.click();
  }




  return (
    <main>
      {/* <p className='user'>
        <span>Mi Usuario</span><br />
        {inputUser}
      </p> */}

      <p className='success'>{confirmation && "Guardado"}</p>

      <div className='profile'>
        <h2>Usuario/{inputUser}</h2>
        <div className='photo'>
          {selectedImage && (<img src={selectedImage} alt="Selected" />)}
          <PrimaryButton name={"Subir"} handleClick={handleUp} />
          <input ref={inputRef} accept=".jpg,.jpeg,.png" type="file" onChange={(event) => {
            setSelectedFile(event.target.files[0])
            setSelectedImage(URL.createObjectURL(event.target.files[0]));
          }} />
          {/*  <p>Tamaño de la imagen 100x100. jpg,png</p> */}
        </div>
        <div className='profile-01'>
          <label>Nombre</label>
          <Input value={inputName} onChange={(e) => setInputName(e.target.value)} />
          <label>Apellidos</label>
          <Input value={inputSurname} onChange={(e) => setInputSurname(e.target.value)} />
          <label>Email</label>
          <Input type={"email"} value={inputEmail} onChange={(e) => setInputEmail(e.target.value)} />
        </div>
        <div className='profile-02'>
          <label>Contraseña Actual</label>
          <Input type={"password"} onChange={(e) => setInputCurrentPassword(e.target.value)} />
          <label>Nueva Contraseña</label>
          <Input type={"password"} onChange={(e) => setInputPassword(e.target.value)} />
          <label>Repetir Nueva Contraseña</label>
          <Input type={"password"} onChange={(e) => setInputRepeatPassword(e.target.value)} />
        </div>

      </div>
      <div className='validate'>{validate}</div>

      <div className='links'>
        <h2>Enlaces</h2>
        <div className='links-01'>
          <label>Facebook</label>
          <Input value={inputFacebook} onChange={(e) => setInputFacebook(e.target.value)} />
          <label>Instagram</label>
          <Input value={inputInstagram} onChange={(e) => setInputInstagram(e.target.value)} />
          <label>Linkedin</label>
          <Input value={inputLinkedin} onChange={(e) => setInputLinkedin(e.target.value)} />
        </div>
        <div className='links-02'>
          <label>Twitter</label>
          <Input value={inputTwitter} onChange={(e) => setInputTwitter(e.target.value)} />
          <label>Pinterest</label>
          <Input value={inputPinterest} onChange={(e) => setInputPinterest(e.target.value)} />
          <label>Youtube</label>
          <Input value={inputYoutube} onChange={(e) => setInputYoutube(e.target.value)} />
        </div>
        <div className='links-03'>
          <label>Github</label>
          <Input value={inputGithub} onChange={(e) => setInputGithub(e.target.value)} />
          <label>CodePen</label>
          <Input value={inputCodePen} onChange={(e) => setInputCodePen(e.target.value)} />
          <label>Notion</label>
          <Input value={inputNotion} onChange={(e) => setInputNotion(e.target.value)} />
        </div>
      </div>

      <div className='about'>
        <h2>Acerca de</h2>
        <Link to="/politica-privacidad">Politica de privacidad</Link>
        <Link to="/aviso-legal">Aviso Legal</Link>
        <Link to="/cookies">Politica de cookies</Link>
      </div>

      <div className='button-delete'>
        <h2>Eliminar cuenta</h2>
        <button>Eliminar cuenta</button>
      </div>
      <div className='button-save'>
        <hr/>
        <PrimaryButton name={"Guardar configuración"} handleClick={handleSave} />
      </div>

    </main>
  )
}
