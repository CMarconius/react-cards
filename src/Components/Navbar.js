import React from 'react'
import './styles/Navbar.css'
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// import { faGlobeAmericas } from '@fortawesome/free-solid-svg-icons'
import { Button } from './Button'

function Navbar() {
    return (
        <>
            <div className="nav">
                <div className="nav-container">
                    <div className="navbar-left">
                        <img src="/images/cm-logo-favicon.png" alt="" />
                        <h2>Curious Marconius</h2>
                    </div>

                    {/* <div className="navbar-center">
                        </div> */}

                    <div className="navbar-right">
                        <Button buttonSize="btn--medium" goHere="https://www.linkedin.com/in/cmarconius" bTarget="_blank">LinkedIn</Button>
                    </div>
                </div>
            </div>


        </>
    )
}

export default Navbar
