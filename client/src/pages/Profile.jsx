import React, { useEffect, useState } from 'react'
import userPhoto from "../assets/user.svg"
import { Input } from '../components/inputs/Input'
import { PrimaryButton } from '../components/buttons/PrimaryButton';
import { SecondaryButton } from '../components/buttons/SecondaryButton';
import { getApi } from '../data/getApi';
import { pathUserLinks, pathUsers } from '../constants';
import { updateApi } from '../data/updateApi';

export const Profile = () => {

  const [inputPassword, setInputPassword] = useState('');
  const [inputUser, setInputUser] = useState('');
  const [inputName, setInputName] = useState('');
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
  const user_id = localStorage.getItem('user_id');

  useEffect(() => {
    //Obtenemos datos del usuario
    getApi(user_id, pathUsers).then((response) => {
      setInputPassword(response.data.password)
      setInputUser(response.data.user)
      setInputSurname(response.data.surname)
      setInputName(response.data.name)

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

  const handleSave = () => {

    const data = {
      user: inputUser,
      name: inputName,
      surname: inputSurname
    }

    updateApi(data, pathUsers, user_id).then((response) => {
      
      const data = {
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
      updateApi(data, pathUserLinks, response.data.ref_links)
    })

  }




  return (
    <main>
      <div className='profile'>
        <div className='photo'>
          <img src={userPhoto} />
          <PrimaryButton name={"Subir"} />
        </div>
        <div className='profile-01'>
          <label>Usuario</label>
          <Input value={inputUser} onChange={(e) => setInputUser(e.target.value)} />
          <label>Nombre</label>
          <Input value={inputName} onChange={(e) => setInputName(e.target.value)}/>
          <label>Apellidos</label>
          <Input value={inputSurname} onChange={(e) => setInputSurname(e.target.value)}/>
        </div>
        <div className='profile-02'>
          <label>Contraseña Actual</label>
          <Input type={"password"} />
          <label>Nueva Contraseña</label>
          <Input type={"password"} />
          <label>Repetir Nueva Contraseña</label>
          <Input type={"password"} />
        </div>
      </div>
      <div className='rrss'>
        <fieldset>
          <legend>Enlaces de interes</legend>
          <div className='rrss-01'>
            <label>Facebook</label>
            <Input value={inputFacebook} onChange={(e) => setInputFacebook(e.target.value)}/>
            <label>Instagram</label>
            <Input value={inputInstagram} onChange={(e) => setInputInstagram(e.target.value)}/>
            <label>Linkedin</label>
            <Input value={inputLinkedin} onChange={(e) => setInputLinkedin(e.target.value)}/>
          </div>
          <div className='rrss-02'>
            <label>Twitter</label>
            <Input value={inputTwitter} />
            <label>Pinterest</label>
            <Input value={inputPinterest} />
            <label>Youtube</label>
            <Input value={inputYoutube} />
          </div>
          <div className='rrss-03'>
            <label>Github</label>
            <Input value={inputGithub} />
            <label>CodePen</label>
            <Input value={inputCodePen} />
            <label>Notion</label>
            <Input value={inputNotion} />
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
