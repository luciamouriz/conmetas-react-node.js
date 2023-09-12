
import sun from "../../assets/icon-sun.svg";
import goals from "../../assets/goals.svg";
import tasks from "../../assets/tasks.svg";
import project from "../../assets/projects.svg";
import React, { useState } from "react";
import { NavLink } from 'react-router-dom'

export const Aside = () => {

    return (
        <React.Fragment>
            <aside /* style={{ display: visible ? "flex" : "none" }} */>
                <div className="menu">
                    <NavLink to="/myday" className="menu-link">
                        <img src={sun} />
                        <p>MI DIA</p>
                    </NavLink>
                    <NavLink to="/calendar" className="menu-link">
                        <img src={goals} />
                        <p>CALENDARIO</p>
                    </NavLink>
                    <NavLink to="/goals" className="menu-link">
                        <img src={project} />
                        <p>OBJETIVOS</p>
                    </NavLink>
                    <NavLink to="/activities" className="menu-link">
                        <img src={tasks} />
                        <p>ACTIVIDADES</p>
                    </NavLink>
                </div>
            </aside>
        </React.Fragment>

    )
}
