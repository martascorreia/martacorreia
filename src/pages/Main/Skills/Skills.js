import React from 'react';
import "../../../index.css"
import "./Skills.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCode, faCube, faDatabase, faGear, faGlobe, faLanguage } from "@fortawesome/free-solid-svg-icons";

const skillGroups = [
  { title: "Languages", icon: faLanguage, skills: ["Portuguese (Native)", "English (C1)"] },
  { title: "Programming Languages", icon: faCode, skills: ["Java", "Python", "C", "Haskell", "TypeScript", "JavaScript"] },
  { title: "Web Technologies", icon: faGlobe, skills: ["React.js", "Angular", "Node.js", "HTML", "PrimeFaces", "Strapi", "Storybook", "CSS", "Storyblok", "Vite", "Statamic", "Liferay"] },
  { title: "Tools & Platforms", icon: faGear, skills: ["Git", "JIRA", "Android Studio", "Blender", "Cucumber", "Docker", "Postman", "Figma", "AWS", "WordPress"] },
  { title: "Databases", icon: faDatabase, skills: ["Oracle SQL", "MongoDB", "Firebase"] },
  { title: "XR", icon: faCube, skills: ["A-Frame", "Three.js", "AR.js", "MindAR.js"] },
];

function Skills() {
  return (
    <details className="Section" id="skills" open>
      <summary className="sectionTitle"><h2>SKILLS</h2></summary>
      <div className="skillsGrid">
        {skillGroups.map(({ title, icon, skills }, index) => (
          <section className="skillGroup" key={title} aria-labelledby={`skill-${index}`}>
            <div className="skillGroupHeading">
              <span className="skillIcon" aria-hidden="true">
                <FontAwesomeIcon icon={icon} />
              </span>
              <h3 id={`skill-${index}`}>{title}</h3>
            </div>
            <ul className="skillList">
              {skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </section>
        ))}
      </div>
    </details>
  );
}

export default Skills;