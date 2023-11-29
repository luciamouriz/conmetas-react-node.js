import React from 'react'
import './login.scss';

export const PrivacyPolicy = ({ close, classname }) => {
  return (
    <>
      <div className='bg-block-main'></div>
      <div className={classname}>
        <div className='btn-close-privacy' onClick={(e) => close()}>✕</div>
        
        <h2>Política de Privacidad</h2>
        <p>La presente "Política de Privacidad y Protección de Datos" tiene como finalidad dar a conocer las condiciones que rigen la recogida y tratamiento de sus datos personales por parte de conmetas para velar por los derechos fundamentales
          En conformidad con dichas normativas, necesitamos disponer de su autorización y consentimiento para la recogida y el tratamiento de sus datos personales, por lo que a continuación, le indicamos todos los detalles de su interés respecto a cómo realizamos estos procesos:</p>
        
        <h3>Información que recopilamos</h3>
        <ul>
          <li>Información de contacto, como su nombre, dirección de correo electrónico, número de teléfono y dirección postal.</li>
          <li>Información de inicio de sesión, como su nombre de usuario y contraseña.</li>
        </ul>

        <h3>Uso de la información</h3>
        <ul>
          <li>Gestionar su registro de usuario y proporcionar acceso a nuestro sitio web.</li>
          <li>Comunicarnos con usted para proporcionarle información relevante sobre nuestros productos y servicios, como actualizaciones, promociones y noticias.</li>
          <li>Mejorar nuestros productos y servicios, así como la experiencia del usuario en nuestro sitio web.</li>
          <li>Cumplir con nuestras obligaciones legales y reguladoras.</li>
        </ul>

        <h3>Compartir información No compartimos su información personal con terceros, excepto en los siguientes casos:</h3>
        <ul>
          <li>Proveedores de servicios: Podemos compartir su información con terceros que proporcionen servicios en nuestro nombre, como procesadores de pagos, servicios de alojamiento web y servicios de análisis.</li>
          <li>Requisitos legales: Podemos divulgar su información cuando sea necesario para cumplir con las leyes aplicables, regulaciones gubernamentales, órdenes judiciales o procesos legales.</li>
          <li>Consentimiento: Si usted nos proporciona su consentimiento expreso, podemos compartir su información con terceros para fines específicos.</li>
        </ul>

        <h3>Seguridad de los datos</h3>
        <p>Tomamos medidas razonables para proteger la información personal que recopilamos contra el acceso no autorizado, la divulgación, la alteración o la destrucción. Utilizamos medidas de seguridad técnicas y organizativas adecuadas para proteger sus datos.</p>

        <h3>Sus derechos de privacidad</h3>
        <p>Usted tiene ciertos derechos en relación con sus datos personales, incluyendo el derecho de acceder a su información, rectificarla, eliminarla o limitar su procesamiento. </p>

        <h3>Cambios en nuestra Política de Privacidad</h3>
        <p>Nos reservamos el derecho de actualizar o modificar esta Política de Privacidad en cualquier momento. Cualquier cambio se publicará en nuestro sitio web, y la fecha de última actualización se modificará en consecuencia. Le recomendamos que revise esta política periódicamente.</p>
        
        <h3>Cookies</h3>
        <p>Esta página web, únicamente utiliza cookies técnicas, de personalización y análisis, propias y de terceros (Google Analytics), que en ningún caso tratan datos de carácter personal ni captan hábitos de navegación para fines publicitarios.</p>
            
        <h3>Contacto</h3>
        <p>Si tiene alguna pregunta o inquietación sobre esta Política de Privacidad, o si desea ejercer sus derechos de privacidad, por favor contáctenos a través de <span>administracion@conmetas.es</span></p>
      </div>
    </>

  )
}
