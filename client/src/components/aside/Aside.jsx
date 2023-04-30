
import sun from "../../assets/icon-sun.svg";
import goals from "../../assets/goals.svg";
import tasks from "../../assets/tasks.svg";
import project from "../../assets/projects.svg";
import React, { useState } from "react";
import { NavLink } from 'react-router-dom'

export const Aside = ({ close }) => {

    const [visible, setVisible] = useState(true);
    const [classColor, setClassColor] = useState();


    const handleClick = () => {
        close(); //Actualizamos en App.jsx el contenedor-Grid principal
        /*Cambiamos la clase del boton que cierra y abre el aside*/
        if (classColor == "close") {
            setVisible(true)
            setClassColor("")
        } else {
            setVisible(false)
            setClassColor("close");
        }
    }

    /**/
    return (
        <React.Fragment>
            <button onClick={handleClick} className="button-close-aside">
                <span className={`${classColor}`}></span>
                <span className={`${classColor}`}></span>
                <span className={`${classColor}`}></span>
            </button>

            <aside style={{ display: visible ? "flex" : "none" }}>
                <div className="menu">
                    <NavLink to="/myday" className="link">
                        <img src={sun} />
                        <p>MI DIA</p>
                    </NavLink>
                    <NavLink to="/calendar" className="link">
                        <img src={goals} />
                        <p>CALENDARIO</p>
                    </NavLink>
                    <NavLink to="/projects" className="link">
                        <img src={project} />
                        <p>OBJETIVOS</p>
                    </NavLink>
                    <NavLink to="/activities" className="link">
                        <img src={tasks} />
                        <p>ACTIVIDADES</p>
                    </NavLink>
                    
                </div>
            </aside>

        </React.Fragment>

    )
}
