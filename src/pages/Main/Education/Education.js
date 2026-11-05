import React from 'react';
import "../../../index.css"
import "./Education.css"
import Entry from "../../../components/Entry/Entry"
import EntryIdentification from "./../../../components/Entry/EntryIdentification"
import fculLogo from "./../../../resources/images/fcul.png"
import cambridgeLogo from "./../../../resources/images/cambridge.png"
import { faCertificate, faList } from "@fortawesome/free-solid-svg-icons";

function Education() {
  return (
    <details className="Section" id="education" open>
      <summary className="sectionTitle"><h2>EDUCATION</h2></summary>
      <div className="sectionContent">
        <Entry
          identification={
            <EntryIdentification
              title={"MSc Informatic Engineering"}
              date={'Set 2020 - Jul 2021 / Set 2022 - Mar 2024'}
              logo={fculLogo}
              institution={'Faculty of Sciences, University of Lisbon'}
              hasSubEntries={false} />}
          icons={[
            {
              logo: { faCertificate },
              link: {},
              text: "Certificate"
            },
            {
              logo: { faList },
              link: {},
              text: "Classes"
            }
          ]}
        />
      </div>
      <div className="sectionContent">
        <Entry
          identification={
            <EntryIdentification
              title={"BSc Informatic Engineering"}
              date={'Set 2017 - Jul 2020'}
              logo={fculLogo}
              institution={'Faculty of Sciences, University of Lisbon'}
              hasSubEntries={false} />}
        />
      </div>
      <div className="sectionContent">
        <Entry
          identification={
            <EntryIdentification
              title={"Cambridge Certificate of Advanced English, C1"}
              date={'Jul 2019'}
              logo={cambridgeLogo}
              institution={'Cambridge School Portugal'}
              hasSubEntries={false} />}
        />
      </div>
    </details>
  );
}
export default Education;