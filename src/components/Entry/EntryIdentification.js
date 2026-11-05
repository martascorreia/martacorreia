import React from 'react';
import "./Entry.css";
import "../../index.css"
import { formatTimeDuration } from '../../resources/Utils';

const EntryIdentification = ({ logo, title, date, institution, type, startDate, endDate, hasSubEntries }) => {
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
      </div>
    </div>
  );
}

export default EntryIdentification;