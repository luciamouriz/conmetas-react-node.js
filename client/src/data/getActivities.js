import { useState, useEffect } from 'react';
import axios from "../axios";
import { io } from 'socket.io-client';
import { pathActivities } from '../generic';
import { getShortGoals } from './getShortGoals';
import { getLongGoals } from './getLongGoals';
const socket = io('http://localhost:5000');

export const getActivities = () => {
    const [activities, setActivities] = useState([]);
    const user_id = localStorage.getItem('user_id');
    /*    const dataLongGoals = getLongGoals()
       const dataShortGoals = getShortGoals() */
    /*  const goals = dataLongGoals.concat(dataShortGoals) */

    useEffect(() => {

        axios.get(pathActivities).then(response => {
            setActivities(response.data)
            /* goals.map((goal) => {
                goal.ref_user == user_id && response.data[0].ref_goal == goal._id && setActivities(response.data);
            }) */

        });

        socket.on('activitiesPost', res => {
            setActivities(activity => [...activity, res]);
        });


        socket.on('activitiesPatch', updatedGoal => {
            setActivities(activity => activity.map(goal => {
                if (goal._id === updatedGoal.id) {
                    return {
                        ...goal,
                        title: updatedGoal.data.title,
                        description: updatedGoal.data.description,
                        ref_file: updatedGoal.data.ref_file,
                        link: updatedGoal.data.link
                    };
                } else {
                    return goal;
                }
            }));
        });

        socket.on('activitiesDelete', id => {
            setActivities(goals => goals.filter(goal => goal._id !== id));
        });

        return () => {
            socket.off('activitiesPost');
            socket.off('activitiesPatch');
            socket.off('activitiesDelete');

        }

    }, []);


    return activities;
}

