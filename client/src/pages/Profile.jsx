import React, { useEffect, useRef, useState } from 'react'
import userPhoto from "../assets/user.svg"
import { Input } from '../components/inputs/Input'
import { PrimaryButton } from '../components/buttons/PrimaryButton';
import { SecondaryButton } from '../components/buttons/SecondaryButton';
import { getApi } from '../data/getApi';
import { pathUserLinks, pathUsers, urlDownload } from '../constants';
import { updateApi } from '../data/updateApi';
import axios from "../axios";
import { deleteApi } from '../data/deleteApi';
import { validateEmail } from '../validations';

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
  const [validation, setValidation] = useState('');
  const [confirmation, setConfirmation] = useState(false);
  const [refImg, setRefImg] = useState('');
  const user_id = localStorage.getItem('user_id');
  const inputRef = useRef(null);




  useEffect(() => {

    //Obtenemos datos del usuario
    getApi(user_id, pathUsers).then((response) => {
      response.data.ref_img == "" ? setSelectedImage(userPhoto) : setSelectedImage(`${urlDownload}${response.data.ref_img}`)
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

  const userValidation = () => {
    let res;
    const hasMinimumLength = inputPassword.length >= 8;
    const hasNumber = /[0-9]/.test(inputPassword);
    const hasUppercase = /[A-Z]/.test(inputPassword);

    if (validateEmail(inputEmail) === false) {
      setValidation("Por favor, ingresa un email válido.");
      res = false;
    } else
      if (inputCurrentPassword != "" || inputPassword != "" || inputRepeatPassword != "") {
        if (dataPassword !== inputCurrentPassword) {
          setValidation("La contraseña no es la que usted tiene actualmente.")
          res = false;
        } else if (!hasMinimumLength) {
          setValidation("La contraseña nueva debe tener al menos 8 caracteres.");
          res = false;
        } else if (!hasNumber) {
          setValidation("La contraseña nueva debe contener al menos un número.");
          res = false;
        } else if (!hasUppercase) {
          setValidation("La contraseña nueva debe contener al menos una letra mayúscula.");
          res = false;
        } else if (inputPassword != inputRepeatPassword) {
          setValidation("La contraseña nueva y repetir contraseña deben ser iguales.");
          res = false;
        } else {
          setValidation("")
          res = true;
        }

      } else {
        res = true;
      }


    return res;
  }

  const handleSave = () => {

    if (userValidation()) {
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

      getApi(refImg, "file/upload").then((response) => {

        if (response.data.exists == true && selectedFile) {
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




      })
    }
  }

  const handleUp = () => {
    inputRef.current.click();
  }




  return (
    <main>
      <p className='user'>
        <span>Mi Usuario</span><br />
        {inputUser}
      </p>
      <p className='success'>{confirmation && "Guardado"}</p>
      <div className='profile'>
        <div className='photo'>
          {selectedImage && (<img src={selectedImage} alt="Selected" />)}
          <PrimaryButton name={"Subir"} handleClick={handleUp} />
          <input ref={inputRef} type="file" onChange={(event) => {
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
      <div className='validation'>{validation}</div>
      <div className='rrss'>
        <fieldset>
          <legend>Enlaces de interes</legend>
          <div className='rrss-01'>
            <label>Facebook</label>
            <Input value={inputFacebook} onChange={(e) => setInputFacebook(e.target.value)} />
            <label>Instagram</label>
            <Input value={inputInstagram} onChange={(e) => setInputInstagram(e.target.value)} />
            <label>Linkedin</label>
            <Input value={inputLinkedin} onChange={(e) => setInputLinkedin(e.target.value)} />
          </div>
          <div className='rrss-02'>
            <label>Twitter</label>
            <Input value={inputTwitter} onChange={(e) => setInputTwitter(e.target.value)} />
            <label>Pinterest</label>
            <Input value={inputPinterest} onChange={(e) => setInputPinterest(e.target.value)} />
            <label>Youtube</label>
            <Input value={inputYoutube} onChange={(e) => setInputYoutube(e.target.value)} />
          </div>
          <div className='rrss-03'>
            <label>Github</label>
            <Input value={inputGithub} onChange={(e) => setInputGithub(e.target.value)} />
            <label>CodePen</label>
            <Input value={inputCodePen} onChange={(e) => setInputCodePen(e.target.value)} />
            <label>Notion</label>
            <Input value={inputNotion} onChange={(e) => setInputNotion(e.target.value)} />
          </div>
        </fieldset>
      </div>
      <div className='buttons'>
        <PrimaryButton name={"Guardar"} handleClick={handleSave} />
        <SecondaryButton name={"Salir"} />
      </div>
    </main>
  )
}
