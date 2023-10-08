import React from 'react'
import { Card } from './Card'
import { CardList } from './CardList'
import { week } from "../../../generic";
import { ButtonSeeMore } from '../../buttons/see-more/ButtonSeeMore';

export const CardGoals = ({ day, month, year, classname, data }) => {

    const dayOfWeek = week[new Date(year, month, day).getDay()]

    return (
        <Card day={day} classname={classname}>
            <p className='card-goals-week'>{dayOfWeek}</p>
            {CardList(day, month, year, data, false, true, false)}
            <ButtonSeeMore url={`/calendar#${day}`}/>
        </Card>
    )
}
