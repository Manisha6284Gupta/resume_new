




import React from "react";
import {
  FiMail,
  FiPhone,
  FiGithub,
  FiGlobe
} from "react-icons/fi";
import { RiLinkedinLine } from "react-icons/ri";

const TemplateOne = ({ data = {}, theme = ["#ffffff", "#000000"] }) => {
  const {
    contact = {},
    education = [],
    experience = [],
    projects = [],
    skills = [],
    summary = "",
    certifications = [],
    personalInfo = {},
  } = data;

  return (
    <div
      style={{
        backgroundColor: theme[0],
        color: theme[1],
        padding: "2rem",
        fontFamily: "sans-serif",
      }}
    >
      <h1>{personalInfo?.name}</h1>
      <h2>{personalInfo?.headline}</h2>

      <section>
        <h3>Contact</h3>
        <p><FiMail /> {contact?.email}</p>
        <p><FiPhone /> {contact?.phone}</p>
        <p><FiGithub /> {contact?.github}</p>
        <p><FiGlobe /> {contact?.website}</p>
        <p><RiLinkedinLine /> {contact?.linkedin}</p>
      </section>

      <section>

        <h3>Summary</h3>
        console.log("TempaleteOne")
        <p>{summary}</p>
      </section>

      <section>
        <h3>Skills</h3>
        <ul>
          {skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Education</h3>
        {education.map((edu, index) => (
          <div key={index}>
            <h4>
              {edu.degree} - {edu.institution}
            </h4>
            <p>
              {edu.startDate} - {edu.endDate}
            </p>
          </div>
        ))}
      </section>

      <section>
        <h3>Experience</h3>
        {experience.map((exp, index) => (
          <div key={index}>
            <h4>
              {exp.role} - {exp.company}
            </h4>
            <p>
              {exp.startDate} - {exp.endDate}
            </p>
            <p>{exp.description}</p>
          </div>
        ))}
      </section>

      <section>
        <h3>Projects</h3>
        {projects.map((proj, index) => (
          <div key={index}>
            <h4>{proj.title}</h4>
            <p>{proj.description}</p>
            <p>
              <FiGlobe /> {proj.link}
            </p>
          </div>
        ))}
      </section>

      <section>
        <h3>Certifications</h3>
        <ul>
          {certifications.map((cert, index) => (
            <li key={index}>{cert}</li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default TemplateOne;
