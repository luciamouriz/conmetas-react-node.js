import React from 'react'
import { Card } from './Card'
import { CardList } from './CardList'
import { week } from "../../../constants";

export const CardGoals = ({ day, month, year, classname, data }) => {

    const dayOfWeek = week[new Date(year, month, day).getDay()]

    return (
        <Card day={day} classname={classname}>
            <p>{dayOfWeek}</p>
            {CardList(day, month, year, data.dataShort, data.dataLong, false, true)}
        </Card>
    )
}
