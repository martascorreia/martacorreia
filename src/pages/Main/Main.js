import React from 'react';
import "../../index.css"
import "./Main.css"
import Summary from './Summary/Summary';
import Skills from './Skills/Skills';
import Education from './Education/Education';
import Experience from './Experience/Experience';
import Projects from './Projects/Projects';

function Main() {
  return (
    <main className="Main" id="main" tabIndex="-1">
      <Summary />
      <Skills />
      <Experience />
      <Education />
      <Projects />
    </main>
  );
}
export default Main;