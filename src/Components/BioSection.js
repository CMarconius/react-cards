import React from 'react'
import './styles/BioSection.css'
// import { Button } from './Button'

const BioSection = () => {
    return (
        <>
            <div className="bioSection">
                <div className="bioContainer">

                    <div className="bioLeft">
                        <img src="./images/Profile_Pic.png" alt="" className="profilePic" />
                    </div>
                    <div className="bioRight">
                        <div className="bioDescription">
                            <p>Creative technologist with experience building reusable web components and practical automation solutions within marketing and CMS platforms. Skilled at identifying repetitive tasks and creating small, reusable tools or scripts that streamline workflows and improve efficiency.</p>
                            <br></br>
                            <p>Thrives at the intersection of business and technology, with a hands-on, problem-solving approach and a curiosity for low-code tools and innovative solutions.</p>
                        </div>

                        <div className="contactAndCV">
                            <div className="bioContact">
                                <h3>Contact Details</h3>
                                <p>Mark Thomas</p>
                                <p><strong>Phone:</strong> <a href="tel:+31657889145" className="phoneNumber">+31 657 889 145</a></p>
                                <p><strong>Email:</strong> marconius.dev@gmail.com</p>
                            </div>

                        </div>
                    </div>

                </div>

            </div>
        </>
    )
}

export default BioSection
