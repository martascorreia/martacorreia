import React from 'react';
import "../../../index.css"
import "./Experience.css"
import Entry from "../../../components/Entry/Entry"
import EntryIdentification from "./../../../components/Entry/EntryIdentification"
import lasigeLogo from "./../../../resources/images/lasige.png"
import accentureLogo from "./../../../resources/images/accenture.png"
import virtualIdentityLogo from "./../../../resources/images/vi.png"

function Experience() {
  return (
    <details className="Section" id="experience" open>
      <summary className="sectionTitle"><h2>EXPERIENCE</h2></summary>
      <div className="sectionContent">
        <Entry
          className="experienceEntry"
          identification={
            <EntryIdentification
              logo={virtualIdentityLogo}
              title="Frontend Engineer"
              date="Nov 2025 - Present"
              institution="Virtual Identity"
              startDate={new Date("2025-11-01")}
              hasSubEntries={false}
            />}
          description={
              <div className="companyHighlights">
                <ul className="experienceResponsibilities">
                  <li>
                    <strong>Component-based development</strong>
                    <span>Developed using reusable web components</span>
                  </li>
                  <li>
                    <strong>Headless CMS</strong>
                    <span>Storyblok for content management</span>
                  </li>
                  <li>
                    <strong>AWS systems management</strong>
                    <span>Managing Amazon Web Services cloud systems</span>
                  </li>
                  <li>
                    <strong>Artificial intelligence</strong>
                    <span>Agentic engineering across projects using Copilot and Claude; 
                      integration of AI tools, such as an MCP</span>
                  </li>
              </ul>
              <p className="methodologies"><strong>Methodologies:</strong> Scrum and Kanban.</p>
            </div>
          }
        />
      </div>
      <div className="sectionContent">
        <Entry
          className="experienceEntry"
          identification={
            <EntryIdentification
              logo={accentureLogo}
                title={'Full Stack Engineer'}
                date={'Nov 2021 - Oct 2025'}
                institution={'Accenture Portugal'}
                startDate={new Date("2021-11-01")}
                endDate={new Date("2025-10-31")}
                hasSubEntries={false}
              type={'Full-Time'} />}
          description={
            <div className="companyHighlights">
              <ul className="workHighlights">
                <li>
                  <strong>Full-stack web development</strong>
                  <span>MongoDB, Express.js, React, Node.js | 10 months</span>
                </li>
                <li>
                  <strong>Computer vision</strong>
                  <span>Java, Python, OpenCV ORB | 7 months</span>
                </li>
                <li>
                  <strong>Full-stack web development</strong>
                  <span>Java, JavaScript, Maven, PrimeFaces, Oracle SQL | 17 months</span>
                </li>
                <li>
                  <strong>Full-stack web development</strong>
                  <span>Liferay, JavaScript, Freemarker, HTML, CSS | 14 months</span>
                </li>
              </ul>
              <p className="methodologies"><strong>Methodologies:</strong> Agile, Kanban, and Waterfall.</p>
            </div>
          }
        />
      </div>
      <div className="sectionContent">
        <Entry
          identification={
            <EntryIdentification
              title={"Student Researcher"}
              date={'Sep 2022 - Sep 2024'}
              logo={lasigeLogo}
              institution={'LASIGE'}
              startDate={new Date("2022-09-15")}
              endDate={new Date("2024-09-15")}
              hasSubEntries={false}
              type={'MSc thesis research'} />}
          description={"Student Researcher during my Master's thesis on Web Augmented Reality applied to Cultural Heritage."}
        />
      </div>
    </details>
  );
}
export default Experience;
