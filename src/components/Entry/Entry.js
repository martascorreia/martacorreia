import React from 'react';
import "./Entry.css";
import "../../index.css"

const Entry = ({ identification, subEntries, description, className = "" }) => {

  return (
    <div className={`Entry ${className}`}>
      <div className="entryMain">
        {identification}
      </div>
      {subEntries &&
        <div className="subEntryMain">
          <h4 className="entryGroupTitle">Roles</h4>
          {subEntries}
        </div>}
      {description &&
        <div className="entryDescription">
          {description}
        </div>
      }
    </div>
  );
}

export default Entry;
