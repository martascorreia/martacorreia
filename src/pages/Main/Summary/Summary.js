import React from 'react';
import "../../../index.css"
import "./Summary.css"
import profileImage from "./../../../resources/images/profile.jpg"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAt, faAddressCard } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
function Summary() {

  return (
    <details className="Section" id="aboutMe" open>
      <summary className="sectionTitle"><h2>ABOUT ME</h2></summary>
      <div className="sectionContent">
        <div className="summarySection">
          <div className="summaryProfile">
            <img src={profileImage} alt="Marta Correia" className='summaryImage' />
            <h1 className='summaryName'>Marta Correia</h1>
          </div>
          <div className="summarySummary">
            <h2 className='summaryTextTitle'>Hi, welcome to my website :)</h2>
            <p className='summaryText'> My name is Marta and I'm a Software Engineer. I've always had a big passion for logical problems and arts,
              so I chose Computer Science to get a good mix of the two.
            </p>
          </div>
          <div className="summaryContacts">
            <div className='summaryContact'>
              <FontAwesomeIcon className='summaryContactIcon' icon={faAt} aria-hidden="true" />
              <a href="mailto:correiamarta2@gmail.com" className="nav-link">correiamarta2@gmail.com</a>
            </div>
            <div className='summaryContact'>
              <FontAwesomeIcon className='summaryContactIcon' icon={faGithub} aria-hidden="true" />
              <a href="https://github.com/martascorreia" target="_blank" rel="noopener noreferrer" className="nav-link">martascorreia</a>
            </div>
            <div className='summaryContact'>
              <FontAwesomeIcon className='summaryContactIcon' icon={faLinkedin} aria-hidden="true" />
              <a href="https://www.linkedin.com/in/martascorreia/" target="_blank" rel="noopener noreferrer" className="nav-link">martascorreia</a>
            </div>
            <div className='summaryContact'>
              <FontAwesomeIcon className='summaryContactIcon' icon={faAddressCard} aria-hidden="true" />
              <a href="https://drive.google.com/file/d/15EoUGYet2FwR-E4l_aN6rwhvRtCpJInC/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="nav-link">Curriculum vitae</a>
            </div>
          </div>
        </div>
      </div>
    </details>
  );
}
export default Summary;