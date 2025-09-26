import React from 'react'
import '../styles/homecard.css'

const HomeCard = ({icon, text, as = "p", subtext, children, className = ""}) => {
  const Tag = as;
  return (
    <div className={`home-card ${className}`}>
        <div className='icon'>{icon}</div>
        <Tag>{text}</Tag>
        {subtext && <span className='subtext'>{subtext}</span>}
        <div className='button-container'>
          {children}
        </div>
    </div>
  )
}

export default HomeCard
