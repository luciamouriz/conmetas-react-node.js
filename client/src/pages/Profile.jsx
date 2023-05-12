import React from 'react'
import userPhoto from "../assets/user.svg"
import { Input } from '../components/inputs/Input'
import { PrimaryButton } from '../components/buttons/PrimaryButton';
import { SecondaryButton } from '../components/buttons/SecondaryButton';

export const Profile = () => {


  return (
    <main>
      <div className='profile'>
        <div className='photo'>
          <img src={userPhoto} />
          <PrimaryButton name={"Subir"} />
        </div>
        <div className='profile-01'>
          <label>Usuario</label>
          <Input />
          <label>Nombre</label>
          <Input />
          <label>Apellidos</label>
          <Input />
        </div>
        <div className='profile-02'>
          <label>Contraseña Actual</label>
          <Input />
          <label>Nueva Contraseña</label>
          <Input />
          <label>Repetir Nueva Contraseña</label>
          <Input />
        </div>
      </div>
      <div className='rrss'>
        <fieldset>
          <legend>Redes Sociales</legend>
          <div className='rrss-01'>
            <label>Facebook</label>
            <Input />
            <label>Instagram</label>
            <Input />
            <label>Linkedin</label>
            <Input />
          </div>
          <div className='rrss-02'>
            <label>Twitter</label>
            <Input />
            <label>Pinterest</label>
            <Input />
            <label>Youtube</label>
            <Input />
          </div>
          <div className='rrss-03'>
            <label>Github</label>
            <Input />
            <label>CodePen</label>
            <Input />
            <label>Notion</label>
            <Input />
          </div>
        </fieldset>
      </div>
      <div className='buttons'>
        <PrimaryButton name={"Guardar"} />
        <SecondaryButton name={"Salir"} />
      </div>

    </main>
  )
}
