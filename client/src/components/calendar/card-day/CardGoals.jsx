import React from 'react'
import { Card } from './Card'
import { CardList } from './CardList'
import { week } from "../../../constants";
import { ButtonSeeMore } from '../../buttons/see-more/ButtonSeeMore';

export const CardGoals = ({ day, month, year, classname, data }) => {

    const dayOfWeek = week[new Date(year, month, day).getDay()]

    return (
        <Card day={day} classname={classname}>
            <div className='week'>{dayOfWeek}</div>
            {CardList(day, month, year, data.dataShort, data.dataLong, false, true)}
            <ButtonSeeMore url={`/calendar#${day}`}/>
        </Card>
    )
}
