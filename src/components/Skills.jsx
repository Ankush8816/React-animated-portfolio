import React from 'react'
import skills from './data/skills.json'

const Skills = () => {
  return (
  <>
  <div className='container skills' id='skills'>
    <h2 className='text-center m-2 p-2'>Skills</h2>
    <div className="items">
      {skills.map((data)=>{
          return(<>
          <div key={data.id} className="item" data-aos="flip-left" data-aos-duration="500">
            <img src={`assets/${data.imageSrc}`} alt="Image not found" />
            <h4>{data.title}</h4>
          </div>
          </>)
      })}
    </div>
    </div>
 </> )
}

export default Skills
