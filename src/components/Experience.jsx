import React from 'react'
import experience from "./data/experience.json";

const Experience = () => {
  return (
    <>
      <div className="container exper" id='experience'>
        <h1 className='text-center m-2 p-2'>Experience</h1>
          {experience.map((data)=>{
            return(<>
              <div key={data.id} className='exp mx-auto d-flex border border-1 border-light rounded-3'
                data-aos="zoom-in" data-aos-duration="1000"
              >
                  <div className="left img p-2">
                    <img src={`assets/${data.imageSrc}`} alt="image not found" style={{width:"100px"}} />
                  </div>

                  <div className="right p-2 ">
                    <h3>{data.role}</h3>
                    <h4 className='text-warning'><span>{data.organisation}</span>{" ,"}
                    <span>{data.startDate}{" - "}{data.endDate}</span>{" "}
                    <span>{data.location}</span></h4>
                    <h6 className='text-white-50'>{data.experiences[0]}</h6>
                    <h6 className='text-white-50'> {data.experiences[1]}</h6>
                  </div>
              </div>
            
            </>)
          })}
      </div>
    </>
  )
}

export default Experience
