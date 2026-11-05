import React from 'react';
import "./Entry.css";
import "../../index.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCaretRight } from "@fortawesome/free-solid-svg-icons";
import { formatTimeDuration } from '../../resources/Utils';

const SubEntry = ({ title, date, startDate, endDate }) => {
  if (startDate) {
    var timeDays = (((endDate ? endDate : Date.now()) - startDate) / 1000) / (60 * 60 * 24);
    var timeYears = Math.floor(timeDays / 365);
    var timeMonths = Math.floor(timeDays % 365 / 30);
  }

  return (
    <div className="SubEntry">
      <div className="entryMain">
        <FontAwesomeIcon className='subEntryArrowIcon' icon={faCaretRight} />
        <div className="entryMainTitle">
          <h4 className="subEntryTitle">
            {title}
          </h4>
          <p className="entryDate">{date} {startDate &&
            <span className="entryTime">
               {formatTimeDuration(timeYears, timeMonths)}
            </span>}
          </p>
        </div>
      </div>
    </div>
  );
}

export default SubEntry;
