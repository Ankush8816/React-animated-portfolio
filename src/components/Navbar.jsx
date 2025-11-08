import React from 'react'

const Navbar = () => {
    return (
        <>
            <div className="container nav-bar" data-aos="fade-down" data-aos-duration="1000">
                <div className='left nav-items '>Portfolio</div>
                <div className='right p-2'>

                    <a href="#home" className='nav-items'>Home</a>
                    
                    <a href="#experience" className='nav-items'>Experience</a>
                    <a href="#projects" className='nav-items'>Projects</a>
                    <a href="#skills" className='nav-items'>Skills</a>
                    <a href="#contact" className='nav-items'>Contact</a>
                </div>



            </div>
        </>

    )
}

export default Navbar
