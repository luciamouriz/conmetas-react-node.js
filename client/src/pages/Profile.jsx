import React, { useEffect, useRef, useState } from 'react'
import userPhoto from "../assets/user-default.svg"
import facebook from "../assets/facebook.svg"
import instagram from "../assets/instagram.svg"
import linkedin from "../assets/linkedin.svg"
import youtube from "../assets/youtube.svg"
import codepen from "../assets/codepen.svg"
import github from "../assets/github.svg"
import twitter from "../assets/twitter.svg"
import notion from "../assets/notion.svg"
import pinterest from "../assets/pinterest.svg"
import success from "../assets/success.svg"
import eye from "../assets/eye.svg"
import { Input } from '../components/inputs/Input'
import { PrimaryButton } from '../components/buttons/PrimaryButton';
import { getApi } from '../data/getApi';
import { pathActivitiesUser, pathLogin, pathLongGoalUser, pathPanel, pathShortGoalUser, pathUpload, pathUserLinks, pathUserLinksUser, pathUsers, phraseMotivational, urlView } from '../generic';
import { updateApi } from '../data/updateApi';
import axios from "../axios";
import { deleteApi } from '../data/deleteApi';
import { validateEmail } from '../validations';
import { addApi } from '../data/addApi'
import { SecondaryButton } from '../components/buttons/SecondaryButton'
import { TextArea } from '../components/textarea/TextArea'
import { Legal } from './login/Legal'
import { PrivacyPolicy } from './login/PrivacyPolicy'
import { ModalWarning } from '../components/modals/modal-warning/ModalWarning'
import { getActivities } from '../data/getActivities'
import { useUser } from '../components/UserProvider'
import './profile.scss';

export const Profile = () => {

  const [inputCurrentPassword, setInputCurrentPassword] = useState('');
  const [inputPassword, setInputPassword] = useState('');
  const [inputRepeatPassword, setInputRepeatPassword] = useState('');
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
  const [textAreaMotivational, setTextAreaMotivational] = useState('');
  const [selectedImage, setSelectedImage] = useState('');
  const [selectedFile, setSelectedFile] = useState('');
  const [validate, setValidate] = useState('');
  const [confirmation, setConfirmation] = useState(false);
  const [refImg, setRefImg] = useState('');
  const [showModalDeleteUser, setShowModalDeleteUser] = useState(false);
  const inputRef = useRef(null);
  const [showModalLegal, setShowModalLegal] = useState(false);
  const [showModalPrivacy, setShowModalPrivacy] = useState(false);
  const dataActivities = getActivities()
  const [showPassword, setShowPassword] = useState("password");
  const [showPasswordR, setShowPasswordR] = useState("password");
  const [showPasswordCurrent, setShowPasswordcurrent] = useState("password");
  const { updateUserProfile } = useUser();

  const handleShowPassword = () => {
    showPassword === 'password' ? setShowPassword("text") : setShowPassword("password")
  }
  const handleShowPasswordR = () => {
    showPasswordR === 'password' ? setShowPasswordR("text") : setShowPasswordR("password")
  }
  const handleShowPasswordCurrent = () => {
    showPasswordCurrent === 'password' ? setShowPasswordcurrent("text") : setShowPasswordcurrent("password")
  }
  useEffect(() => {

    //Obtenemos datos del usuario
    getApi(localStorage.getItem('user_id'), pathUsers).then((response) => {
      response.data.ref_img !== '' ? setSelectedImage(`${urlView}${response.data.ref_img}`) : setSelectedImage(userPhoto)
      setRefImg(response.data.ref_img)
      setInputUser(response.data.user)
      setInputSurname(response.data.surname)
      setInputName(response.data.name)
      setInputEmail(response.data.email)
      setTextAreaMotivational(response.data.phrase_motivational)
    })

    //Obtenemos enlaces del usuario
    getApi(localStorage.getItem('user_id'), pathUserLinks).then((response) => {
      if (response.data[0]) {
        setInputFacebook(response.data[0].facebook)
        setInputInstagram(response.data[0].instagram)
        setInputLinkedin(response.data[0].linkedin)
        setInputPinterest(response.data[0].pinterest)
        setInputNotion(response.data[0].notion)
        setInputGithub(response.data[0].github)
        setInputYoutube(response.data[0].youtube)
        setInputTwitter(response.data[0].twitter)
        setInputCodePen(response.data[0].codepen)
      }
    })



  }, [])

  const handleShowModalLegal = () => {
    setShowModalLegal(false)
  }


  const handleShowModalPrivacy = () => {
    setShowModalPrivacy(false)
  }


  const userValidate = () => {
    let res;
    const hasMinimumLength = inputPassword.length >= 8;
    const hasNumber = /[0-9]/.test(inputPassword);
    const hasUppercase = /[A-Z]/.test(inputPassword);

    const data = {
      "user": inputUser,
      "password": inputCurrentPassword
    };


    if (validateEmail(inputEmail) === false) {
      setValidate("Por favor, ingresa un email válido.");
      res = false;

    } else if (inputCurrentPassword !== "" || inputPassword !== "" || inputRepeatPassword !== "") {

      addApi(data, pathLogin).catch(error => {
        setValidate('La contraseña no es la que usted tiene actualmente.');
      });

      if (!hasMinimumLength) {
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



  const handleDeleteUser = async () => {

    getApi(localStorage.getItem('user_id'), pathUsers).then((response) => {
      axios.get(pathUpload).then((res) => {
        const filterGoals1 = res.data.filter((file) => {
          return dataActivities.some((activity) => file._id == activity.ref_file);
        });

        filterGoals1.map((file) => {
          deleteApi(pathUpload, file._id)
        })

      })

      deleteApi(pathActivitiesUser, localStorage.getItem("user_id"))
      deleteApi(pathShortGoalUser, localStorage.getItem("user_id"))
      deleteApi(pathLongGoalUser, localStorage.getItem("user_id"))
      deleteApi(pathUserLinksUser, localStorage.getItem("user_id"))
      response.ref_panel && deleteApi(pathPanel, response.ref_panel)
      response.ref_img && deleteApi(pathUpload, response.ref_img)

      deleteApi(pathUsers, localStorage.getItem("user_id"))


    })


    setValidate("Cuenta borrada con exito")
    localStorage.clear();
    location.href = "/";
    await axios.get('/logout');
  }


  const handleSave = () => {

    if (userValidate()) {
      const formData = new FormData();
      formData.append('file', selectedFile);

      let dataLinks = {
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
        email: inputEmail,
        phrase_motivational: textAreaMotivational
      }

      /**
       * Obtenemos los campos del usuario, si ref_links es vacio entonces se añadiran los campos correspondientes
       * sino solo se actualizara
      */
      getApi(localStorage.getItem('user_id'), pathUsers).then((resUser) => {
        const areAnyValuesEmpty = Object.values(dataLinks).some(value => value !== '');

        if (resUser.data.ref_links === '' && areAnyValuesEmpty) {
          dataLinks.ref_user = localStorage.getItem("user_id")
          addApi(dataLinks, pathUserLinks).then((reslinks) => {
            updateApi({ ref_links: reslinks.data._id }, pathUsers, localStorage.getItem('user_id'))
            updateApi(dataUser, pathUsers, localStorage.getItem('user_id'))
            inputPassword && updateApi({ password: inputPassword }, pathUsers, localStorage.getItem('user_id'))
          })

          //Restauramos scroll, nos aparecera un mensaje de guardado y se borrara el error si teniamos uno en pantalla
          window.scrollTo(0, 0);
          updateUserProfile(selectedImage);
          setConfirmation(true)
          setValidate('');
          setInputPassword('')
          setInputRepeatPassword('')
          setInputCurrentPassword('')
        }

        //Si hemos cargado una imagen nueva
        if (selectedFile || refImg === '') {
          refImg !== '' && deleteApi("file/upload", refImg) //Borramos la que teniamos 
          axios.post('file/upload', formData).then((response) => { //y generamos otra nueva en uploads.files
            dataUser.ref_img = response.data.id //Añadimos el nuevo id de la imagen
            updateApi(dataUser, pathUsers, localStorage.getItem('user_id')).then((res) => {
              inputPassword && updateApi({ password: inputPassword }, pathUsers, localStorage.getItem('user_id'))
              updateApi(dataLinks, pathUserLinks, res.data.ref_links)

              //Restauramos scroll, nos aparecera un mensaje de guardado y se borrara el error si teniamos uno en pantalla
              window.scrollTo(0, 0);
              updateUserProfile(selectedImage);
              setConfirmation(true)
              setValidate('');
              setInputPassword('')
              setInputRepeatPassword('')
              setInputCurrentPassword('')
            })
          })

        } else {

          updateApi(dataUser, pathUsers, localStorage.getItem('user_id')).then((res) => {
            inputPassword && updateApi({ password: inputPassword }, pathUsers, localStorage.getItem('user_id'))
            updateApi(dataLinks, pathUserLinks, res.data.ref_links)

            //Restauramos scroll, nos aparecera un mensaje de guardado y se borrara el error si teniamos uno en pantalla
            window.scrollTo(0, 0);
            updateUserProfile(selectedImage);
            setConfirmation(true);
            setValidate('');
            setInputPassword('')
            setInputRepeatPassword('')
            setInputCurrentPassword('')
          })

        }

      })

    } else {
      window.scrollTo(0, 0);
      setConfirmation(false)
    }
  }

  const handleUp = () => {
    inputRef.current.click();
  }




  return (
    <main>
      {showModalDeleteUser &&
        <ModalWarning handleDelete={handleDeleteUser} close={(e) => setShowModalDeleteUser(false)}>
          <p>¿Esta seguro de que desea eliminar su cuenta?</p><br />
          <p>Se eliminaran todas las metas, actividades y datos personales.</p>
        </ModalWarning>}

      <div className='page-profile'>
        {validate && <div className='validate'>{validate}</div>}
        {confirmation && <div className='save-success'><img src={success} /> Guardado</div>}
        <h2>Usuario/{inputUser}</h2>
        <div className='profile'>
          <div className='photo'>
            {selectedImage && (<img src={selectedImage} alt="Selected" />)}
            <PrimaryButton name={"Subir"} handleClick={handleUp} />
            <input ref={inputRef} accept=".jpg,.jpeg,.png" type="file" onChange={(event) => {
              setSelectedImage(URL.createObjectURL(event.target.files[0]));
              setSelectedFile(event.target.files[0])
            }} />
            {/*  <p>Tamaño de la imagen 100x100. jpg,png</p> */}
          </div>
          <div className='profile-01'>
            <div>
              <label htmlFor='name'>Nombre</label>
              <Input id={"name"} value={inputName} onChange={(e) => setInputName(e.target.value)} />
            </div>
            <div>
              <label htmlFor='surname'>Apellidos</label>
              <Input id={"surname"} value={inputSurname} onChange={(e) => setInputSurname(e.target.value)} />
            </div>
            <div>
              <label htmlFor='email'>Email</label>
              <Input id={"email"} type={"email"} value={inputEmail} onChange={(e) => setInputEmail(e.target.value)} />
            </div>
          </div>
          <div className='profile-02'>
            <div className='password-current'>
              <label htmlFor='password'>Contraseña Actual</label>
              <Input id={"password"} type={showPasswordCurrent} value={inputCurrentPassword} onChange={(e) => setInputCurrentPassword(e.target.value)} />
              <div className={showPasswordCurrent === 'password' ? 'eye-password' : 'closed-eye-password'} onClick={handleShowPasswordCurrent}><img src={eye} alt="Ver contraseña" /></div>
            </div>
            <div className='password-new'>
              <label htmlFor='password-new'>Nueva Contraseña</label>
              <Input id={"password-new"} type={showPassword} value={inputPassword} onChange={(e) => setInputPassword(e.target.value)} />
              <div className={showPassword === 'password' ? 'eye-password' : 'closed-eye-password'} onClick={handleShowPassword}><img src={eye} alt="Ver contraseña" /></div>
              <p className='rules-password'>La contraseña debe tener al menos 8 caracteres, una letra mayúscula y al menos un número.</p>
            </div>
            <div className='password-repeat'>
              <label htmlFor='passwordR'>Repetir Nueva Contraseña</label>
              <Input id={"passwordR"} type={showPasswordR} value={inputRepeatPassword} onChange={(e) => setInputRepeatPassword(e.target.value)} />
              <div className={showPasswordR === 'password' ? 'eye-password' : 'closed-eye-password'} onClick={handleShowPasswordR}><img src={eye} alt="Ver contraseña" /></div>
            </div>
          </div>
        </div>

        <h2>Enlaces</h2>
        <div className='links'>
          <div className='links-01'>
            <label htmlFor='facebook'><img src={facebook} alt="facebook"/> Facebook</label>
            <Input id={"facebook"} value={inputFacebook} onChange={(e) => setInputFacebook(e.target.value)} />
            <label htmlFor='instagram'><img src={instagram} alt="instagram"/> Instagram</label>
            <Input id={"instagram"} value={inputInstagram} onChange={(e) => setInputInstagram(e.target.value)} />
            <label htmlFor='linkedin'><img src={linkedin} alt="linkedin"/> Linkedin</label>
            <Input id={"linkedin"} value={inputLinkedin} onChange={(e) => setInputLinkedin(e.target.value)} />
          </div>
          <div className='links-02'>
            <label htmlFor='twitter'><img src={twitter} alt="twitter"/> Twitter</label>
            <Input id={"twitter"} value={inputTwitter} onChange={(e) => setInputTwitter(e.target.value)} />
            <label htmlFor='pinterest'><img src={pinterest} alt="pinterest"/> Pinterest</label>
            <Input id={"pinterest"} value={inputPinterest} onChange={(e) => setInputPinterest(e.target.value)} />
            <label htmlFor='youtube'><img src={youtube} alt="youtube"/> Youtube</label>
            <Input id={"youtube"} value={inputYoutube} onChange={(e) => setInputYoutube(e.target.value)} />
          </div>
          <div className='links-03'>
            <label htmlFor='github'><img src={github} alt="github"/> Github</label>
            <Input id={"github"} value={inputGithub} onChange={(e) => setInputGithub(e.target.value)} />
            <label htmlFor='codepen'><img src={codepen} alt="codepen"/> CodePen</label>
            <Input id={"codepen"} value={inputCodePen} onChange={(e) => setInputCodePen(e.target.value)} />
            <label htmlFor='notion'><img src={notion} alt="notion"/> Notion</label>
            <Input id={"notion"} value={inputNotion} onChange={(e) => setInputNotion(e.target.value)} />
          </div>
        </div>

        <div className='phrase-motivation'>
          <h2>Frase Motivacional</h2>
          <TextArea maxlength={200} onChange={(e) => setTextAreaMotivational(e.target.value)} value={textAreaMotivational} />
          <SecondaryButton name={"Restaurar frase por defecto"} handleClick={(e) => setTextAreaMotivational(phraseMotivational)} />
        </div>

        <div className='about'>
          <h2>Acerca de</h2>
          <div onClick={(e) => setShowModalPrivacy(true)} className='legal'>Política de Privacidad</div>
          <div onClick={(e) => setShowModalLegal(true)} className='legal'>Aviso Legal</div>
          {showModalPrivacy && <PrivacyPolicy close={handleShowModalPrivacy} classname={'legal-profile'} />}
          {showModalLegal && <Legal close={handleShowModalLegal} classname={'legal-profile'} />}
        </div>

        <div className='btn-delete'>
          <h2>Eliminar cuenta</h2>
          <button onClick={(e) => setShowModalDeleteUser(true)}>Eliminar cuenta</button>
        </div>
        <div className='btn-sticky'>
          <PrimaryButton name={"Guardar"} handleClick={handleSave} />

        </div>
      </div>
    </main>
  )
}
