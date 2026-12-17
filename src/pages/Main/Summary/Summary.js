import React from 'react';
import "../../../index.css"
import "./Summary.css"
import profileImage from "./../../../resources/images/profile.jpg"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAt, faBriefcase, faFileLines, faHouseLaptop, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';

const contactLinks = [
  { label: "Email", value: "correiamarta2@gmail.com", href: "mailto:correiamarta2@gmail.com", icon: faAt },
  { label: "GitHub", value: "martascorreia", href: "https://github.com/martascorreia", icon: faGithub },
  { label: "LinkedIn", value: "in/martascorreia", href: "https://www.linkedin.com/in/martascorreia/", icon: faLinkedin },
];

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
            <h2 className='summaryTextTitle'>Software Engineer</h2>
            <p className='summaryTagline'>
              Hello, welcome to my website! :)    
            </p>
             <p className='summaryText'>
              I'm a Software Engineer, currently frontend-focused. I build component-based web interfaces with performance,
              accessibility and agent readability in mind. <br />
              I've always had a big passion for logical problems and arts, so I chose Software Engineering to get
              a good mix of the two!
            </p>
            <ul className='summaryFacts'>
              <li>
                <FontAwesomeIcon className='summaryFactIcon' icon={faLocationDot} aria-hidden="true" />
                Lisbon, Portugal
              </li>
              <li>
                <FontAwesomeIcon className='summaryFactIcon' icon={faHouseLaptop} aria-hidden="true" />
                Remote
              </li>
              <li>
                <FontAwesomeIcon className='summaryFactIcon' icon={faBriefcase} aria-hidden="true" />
                5+ years experience
              </li>
            </ul>
          </div>
          <div className="summaryContacts">
            <ul className='summaryLinks'>
              {contactLinks.map(({ label, value, href, icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    className='summaryContact'
                    {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                  >
                    <span className='summaryContactIcon' aria-hidden="true">
                      <FontAwesomeIcon icon={icon} />
                    </span>
                    <span className='summaryContactText'>
                      <span className='summaryContactLabel'>{label}</span>
                      <span className='summaryContactValue'>{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="https://drive.google.com/file/d/1o9Vg7RyzoyZhvYzVgwKHrdgW8l9bt4ma/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className='summaryCvButton'
            >
              <FontAwesomeIcon icon={faFileLines} aria-hidden="true" />
              View CV
            </a>
          </div>
        </div>
      </div>
    </details>
  );
}
export default Summary;