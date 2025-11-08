import React from 'react'
import project from './data/projects.json'

const Projects = () => {
  return (<>
    <h2 className='text-center m-2 p-2' id="projects">Projects</h2>
    <div className="row d-flex justify-content-center align-item-center" >

      {project.map((data) => {
        return (<>
          <div key={data.id} className='my-3 col-sm-6 col-md-4 col-lg-4 d-flex justify-content-center align-item-center'>
            <div className="card bg-dark rounded-4"
              style={{
                width: "18rem",
                boxShadow: "0px 2px 3px 5px rgb(242, 243, 182)"
              }}
              data-aos="flip-right" data-aos-duration="500"
            >
              <img src={data.imageSrc} className="card-img-top" alt="..."
                style={{
                  width: "240px",
                  height: "200px",
                  border: "1px solid gray",
                  borderRadius: "15px",
                  margin: "auto",
                  marginTop: "15px",
                  textAlign: "center",

                }}
              />
              <div className="card-body text-center text-light">
                <h5 className="card-title">{data.title}</h5>
                <p className="card-text">{data.description}</p>
                <div >
                  <a href={data.demo} className="btn btn-primary m-2">Demo</a>
                  <a href={data.source} className="btn btn-warning m-2">code</a>
                </div>
              </div>
            </div>
          </div>
        </>)
      })}
    </div>
  </>)
}

export default Projects
