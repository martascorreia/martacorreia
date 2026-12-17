import React from 'react';
import "../../../index.css"
import "./Education.css"
import Entry from "../../../components/Entry/Entry"
import EntryIdentification from "./../../../components/Entry/EntryIdentification"
import fculLogo from "./../../../resources/images/fcul.png"
import cambridgeLogo from "./../../../resources/images/cambridge.png"

function Education() {
  return (
    <details className="Section" id="education" open>
      <summary className="sectionTitle"><h2>EDUCATION</h2></summary>
      <div className="sectionContent">
        <Entry
          identification={
            <EntryIdentification
              title={"MSc Informatics Engineering"}
              date={'Sep 2020 - Jul 2021 / Sep 2022 - Mar 2024'}
              logo={fculLogo}
              institution={'Faculty of Sciences, University of Lisbon'}
              hasSubEntries={false}
              links={[
                { text: "Certificate", url: "https://drive.google.com/file/d/1MGDvahf0ComfMeWPtLYixdVPdqkxDsd-/view?usp=drive_link" },
                { text: "Thesis", url: "https://repositorio.ulisboa.pt/handle/10400.5/95457" }
              ]} />}
        />
      </div>
      <div className="sectionContent">
        <Entry
          identification={
            <EntryIdentification
              title={"BSc Informatics Engineering"}
              date={'Sep 2017 - Jul 2020'}
              logo={fculLogo}
              institution={'Faculty of Sciences, University of Lisbon'}
              hasSubEntries={false}
              links={[
                { text: "Certificate", url: "https://drive.google.com/file/d/1ZZJYNXP40RKA-8HUQIp6Mo1pmFNrW5iM/view?usp=drive_link" }
              ]} />}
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
              hasSubEntries={false}
              links={[
                { text: "Certificate", url: "https://drive.google.com/file/d/1gijPy_8zQewjH00_woY4WFhrYmYwAd-E/view?usp=sharing" }
              ]} />}
        />
      </div>
    </details>
  );
}
export default Education;