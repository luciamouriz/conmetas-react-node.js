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

        
        /* 
                socket.on('longGoalPost', res => {
                    console.log("POST LONG")
                    setActivities(goals => [...goals, res]);
                });
        
                socket.on('longGoalPatch', updatedGoal => {
                    setActivities(goals => goals.map(goal => {
                        if (goal._id === updatedGoal.id) {
                            return { ...goal, description: updatedGoal.data.description };
                        } else {
                            return goal;
                        }
                    }));
                });
        
                socket.on('longGoalDelete', id => {
                    setActivities(goals => goals.filter(goal => goal._id !== id));
                });
        
                return () => {
                    socket.off('shortGoalDelete');
                    socket.off('shortGoalPost');
                    socket.off('shortGoalPatch');
        
                } */
                return () => {
                    socket.off('activitiesPost');
        
                } 

    }, []);


    return activities;
}

