import React from 'react';
import "../../../index.css"
import "./Projects.css"

function Project({ image, title, description, skills, links }) {
  return (
    <article className="Project">
      <div className="projectImage">
        <img src={image} alt={title} className='projectImg' loading="lazy" decoding="async" />
      </div>
      <div className='projectTextSection'>
        <h3 className="projectTitle">
          {title}
        </h3>
        <p className="projectDescription">
          {description}
        </p>
        <p className="projectSkills">
          {skills}
        </p>
            <div className="projectLinks">
            {Object.entries(links).map(([key, url]) => (
              <a key={key} href={url} target="_blank" rel="noopener noreferrer" className="projectsLinkBtn" aria-label={`${key} for ${title}`}>
                {key}
              </a>
            ))}
          </div>
      </div>
    </article>
  );
}
export default Project;