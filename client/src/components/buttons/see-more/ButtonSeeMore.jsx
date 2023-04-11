import React from 'react'

export const ButtonSeeMore = ({ day, url }) => {


  return (
    url ? <a href={`${url}`} className="see-more">...</a> : <a href={`#${day}`} className="see-more">...</a> 
  )
}
