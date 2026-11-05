import React from 'react';
import "../../index.css"
import "./Header.css"

function Header() {
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView();
  };

  return (
    <nav className="Header" id="header" aria-label="Main navigation">
      <button type="button" className="header-link" onClick={() => scrollToSection('aboutMe')}>About Me</button>
      <button type="button" className="header-link" onClick={() => scrollToSection('skills')}>Skills</button>
      <button type="button" className="header-link" onClick={() => scrollToSection('experience')}>Experience</button>
      <button type="button" className="header-link" onClick={() => scrollToSection('education')}>Education</button>
      <button type="button" className="header-link" onClick={() => scrollToSection('projects')}>Projects</button>
    </nav>
  );
}
export default Header;