import React, { useEffect, useRef } from "react";
import hero from './data/hero.json';
import pdf from './pdf/React_resume.pdf';
import { Typed } from "react-typed";


const Home = () => {
  const typedRef = useRef(null);
  // const elRef = useRef(null);

  useEffect(() => {
    const options = {

      strings: [
        "I Am Ankush Gupta",
        "Web developer",
        "React Developer",
        "Full Stack Developer",
        "Software Engineer"
      ],
      typeSpeed: 25,
      backSpeed: 25,
      loop: true,



    }

    // Create instance
    const typed = new Typed(typedRef.current, options);
    return () => {
      typed.destroy()
    };
  }, []);


  return (
    <>
      <div className="container home" id="home" col-sm-6>

        <div className="left" data-aos="fade-right" data-aos-duration="500">
          <h2 ref={typedRef}></h2>
          <a href={pdf} download={"resume"} className="btn btn-primary">Download Resume</a>
        </div>
        <div className="right" data-aos="fade-left" data-aos-duration="500">
          <div className="img">
            <img src={`/assets/${hero.imgSrc}`} alt="hero" />
          </div>
        </div>
      </div>
    </>


  )
}

export default Home
