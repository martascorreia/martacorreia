import React from 'react';
import "../../../index.css"
import "./Skills.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCode, faCube, faDatabase, faGear, faGlobe, faLanguage, faListCheck, faRobot } from "@fortawesome/free-solid-svg-icons";

const skillGroups = [
  { title: "Programming Languages", icon: faCode, skills: ["TypeScript", "JavaScript", "Java", "Python", "C", "Haskell"] },
  { title: "Web Technologies", icon: faGlobe, skills: ["React.js", "Angular", "Web Components", "HTML", "CSS", "Vite", "Storybook", "Node.js", "Express.js", "PrimeFaces", "Storyblok", "Strapi", "Statamic", "Liferay", "WordPress"] },
  { title: "Practices", icon: faListCheck, skills: ["Responsive Design", "Web Accessibility (WCAG)", "SEO", "Agile (Scrum, Kanban)"] },
  { title: "AI", icon: faRobot, skills: ["Claude Code", "GitHub Copilot", "MCP (Model Context Protocol)"] },
  { title: "Tools & Platforms", icon: faGear, skills: ["Git", "Docker", "AWS", "Maven", "Postman", "Cucumber", "JIRA", "Figma", "Android Studio", "Blender", "OpenCV"] },
  { title: "Databases", icon: faDatabase, skills: ["Oracle SQL", "MongoDB", "Firebase"] },
  { title: "XR", icon: faCube, skills: ["A-Frame", "Three.js", "AR.js", "MindAR.js"] },
  { title: "Languages", icon: faLanguage, skills: ["Portuguese (Native)", "English (C1)"] },
];

function Skills() {
  return (
    <details className="Section" id="skills" open>
      <summary className="sectionTitle"><h2>SKILLS</h2></summary>
      <div className="skillsCard">
        {skillGroups.map(({ title, icon, skills }, index) => (
          <section className="skillRow" key={title} aria-labelledby={`skill-${index}`}>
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