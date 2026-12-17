import React from 'react';
import "./Entry.css";
import "../../index.css"
import { formatTimeDuration } from '../../resources/Utils';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";

const EntryIdentification = ({ logo, title, date, institution, type, startDate, endDate, hasSubEntries, links }) => {
  if (startDate) {
    var timeDays = (((endDate ? endDate : Date.now()) - startDate) / 1000) / (60 * 60 * 24);
    var timeYears = Math.floor(timeDays / 365);
    var timeMonths = Math.floor(timeDays % 365 / 30);
  }

  return (
    <div className="EntryIdentification">
      {logo &&
        <div className="entryLogo">
          <img src={logo} alt={`${institution} logo`} className='entryLogoImg' loading="lazy" decoding="async" />
        </div>}
      <div className='entryMainTitle'>
          <h3 className="entryTitle">
          {hasSubEntries ? institution : title}
          </h3>
        {!hasSubEntries &&
          <p className="entryInstitution">
            {institution}
          </p>}
        <p className="entryDate">{date} {startDate &&
          <span className="entryTime">
            {formatTimeDuration(timeYears, timeMonths)}
          </span>}
        </p>
        <p className="entryType">
          {type ? type : ''}
        </p>
        {links &&
          <ul className="entryLinks">
            {links.map(({ text, url }) => (
              <li key={text}>
                <a href={url} target="_blank" rel="noopener noreferrer" className="entryLink" aria-label={`${text} for ${title}`}>
                  {text}
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>}
      </div>
    </div>
  );
}

export default EntryIdentification;