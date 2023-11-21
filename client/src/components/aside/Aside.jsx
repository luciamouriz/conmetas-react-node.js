
import sun from "../../assets/icon-sun.svg";
import goals from "../../assets/goals.svg";
import tasks from "../../assets/tasks.svg";
import project from "../../assets/projects.svg";
import React from "react";
import { NavLink } from 'react-router-dom'
import "./aside.scss"

export const Aside = ({ closeAside,isDesktop }) => {

    return (
        <React.Fragment>
            <aside>
                <div className="menu">
                    <NavLink to="/myday" className="menu-link" onClick={!isDesktop && closeAside}>
                        <img src={sun} alt="Mi Dia"/>
                        <p>MI DIA</p>
                    </NavLink>
                    <NavLink to="/calendar" className="menu-link" onClick={!isDesktop && closeAside}>
                        <img src={goals} alt="Calendario"/>
                        <p>CALENDARIO</p>
                    </NavLink>
                    <NavLink to="/goals" className="menu-link" onClick={!isDesktop && closeAside}>
                        <img src={project} alt="Objetivos"/>
                        <p>OBJETIVOS</p>
                    </NavLink>
                    <NavLink to="/activities" className="menu-link" onClick={!isDesktop && closeAside}>
                        <img src={tasks} alt="Actividades"/>
                        <p>ACTIVIDADES</p>
                    </NavLink>
                </div>
            </aside>
        </React.Fragment>

    )
}
