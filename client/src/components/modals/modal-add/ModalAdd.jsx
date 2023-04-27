import React, { useState } from 'react'
import { useContext } from 'react';
import { ModalAddGoals } from '../modal-add-goals/ModalAddGoals';
import { MyContext, MyProvider } from '../../MyProvider';
import { ModalAddActivities } from '../modal-add-activities/ModalAddActivities';

export const ModalAdd = ({ closeAccept }) => {


    const [showGoals, setShowGoals] = useState(false);
    const [showActivities, setShowActivities] = useState(false);
    const [showProjects, setShowProjects] = useState(false);
    const { day, month, year } = useContext(MyContext);

    const handleshowAddGoals = event => {
        setShowGoals(true)
    }

    const handleshowAddActivities = event => {
        setShowActivities(true)
    }

    const handleshowAddProjects = event => {
        setShowProjects(true)
    }
    const handleshowAdd = event => {
        setShowGoals(false)
    }


    return (

        <React.Fragment>
            {!showGoals && !showActivities && <div className='buttons'>
                <button onClick={handleshowAddGoals}>OBJETIVO</button>
                <button onClick={handleshowAddActivities}>ACTIVIDAD</button>
                <button onClick={handleshowAddProjects}>PROYECTO</button>
            </div>}
            {showGoals && <MyProvider day={day} month={month} year={year}>
                <ModalAddGoals back={handleshowAdd} closeAccept={closeAccept} />
            </MyProvider>}
            {showActivities && <MyProvider day={day} month={month} year={year}>
                <ModalAddActivities back={handleshowAdd} closeAccept={closeAccept} />
            </MyProvider>}
        </React.Fragment>


    )
}
