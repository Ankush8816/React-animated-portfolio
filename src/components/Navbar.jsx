import React from 'react'

const Navbar = () => {
    return (
        <>
           <nav className="navbar navbar-expand-lg" data-aos="fade-down" data-aos-duration="1000">
  <div className="container">
    {/* Brand / Logo */}
    <a className="navbar-brand" href="#home">Portfolio</a>

    {/* Toggler button for mobile */}
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNav"
      aria-controls="navbarNav"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Collapsible content */}
    <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
      <ul className="navbar-nav ">
        <li className="nav-items"><a className="nav-link" href="#home">Home</a></li>
        <li className="nav-items"><a className="nav-link" href="#experience">Experience</a></li>
        <li className="nav-items"><a className="nav-link" href="#projects">Projects</a></li>
        <li className="nav-items"><a className="nav-link" href="#skills">Skills</a></li>
        <li className="nav-items"><a className="nav-link" href="#contact">Contact</a></li>
      </ul>
    </div>
  </div>
</nav>

        </>

    )
}

export default Navbar
