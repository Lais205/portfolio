// import React from 'react';
import ScrollRevealComponent from "../ScrollReveal/ScrollReveal";
import "./ProjectBox.css";
import { useTheme } from "../../ThemeContext";

const ProjectBox = ({
  // eslint-disable-next-line react/prop-types
  ImgProject, NameProject, DescriptionProject, SkillsProject1, SkillsProject2, SkillsProject3, SkillsProject4, SkillsProject5, SiteProject, GithubProject, GithubProject2, FigmaProject
}) => {
  const { theme } = useTheme();
  return (
    <article className="box-projects" style={{ 
      background: theme.text === '#1a1a1a' ? 'rgba(0, 0, 0, 0.02)' : 'rgba(255, 255, 255, 0.03)',
      borderColor: theme.text === '#1a1a1a' ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.08)'
    }}>
      <ScrollRevealComponent />
      <div className="image-wrapper">
        <img src={ImgProject} alt={NameProject} className="image-project" />
      </div>
      <div className="container-content" style={{ color: theme.text }}>
        <h3>{NameProject}</h3>
        <p style={{ color: theme.text === '#1a1a1a' ? 'rgba(0, 0, 0, 0.7)' : 'rgba(255, 255, 255, 0.75)' }}>{DescriptionProject}</p>
        <div className="container-tags">
          {SkillsProject1 && (
          <span className="hang-tags" style={{
            color: theme.text === '#1a1a1a' ? 'rgba(248, 201, 59, 0.7)' : 'rgba(248, 201, 59, 0.8)'
          }}>{SkillsProject1}</span>
          )}
          {SkillsProject2 && (
          <span className="hang-tags" style={{
            color: theme.text === '#1a1a1a' ? 'rgba(248, 201, 59, 0.7)' : 'rgba(248, 201, 59, 0.8)'
          }}>{SkillsProject2}</span>
          )}
          {SkillsProject3 && (
          <span className="hang-tags" style={{
            color: theme.text === '#1a1a1a' ? 'rgba(248, 201, 59, 0.7)' : 'rgba(248, 201, 59, 0.8)'
          }}>{SkillsProject3}</span>
          )}
          {SkillsProject4 && (
          <span className="hang-tags" style={{
            color: theme.text === '#1a1a1a' ? 'rgba(248, 201, 59, 0.7)' : 'rgba(248, 201, 59, 0.8)'
          }}>{SkillsProject4}</span>
          )}
          {SkillsProject5 && (
          <span className="hang-tags" style={{
            color: theme.text === '#1a1a1a' ? 'rgba(248, 201, 59, 0.7)' : 'rgba(248, 201, 59, 0.8)'
          }}>{SkillsProject5}</span>
          )}
        </div>
        <div className="button-and-icons-container" style={{ 
          borderTopColor: theme.text === '#1a1a1a' ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.08)'
        }}>
          <a href={SiteProject} target="_blank" rel="noreferrer">
            <button className="bnt-project">Ver projeto</button>
          </a>
          <div className="icons-wrapper">
            {GithubProject && (
            <a href={GithubProject} target="_blank" rel="noreferrer">
              <img src="icon-github.svg" alt="" className="icon-project" style={{
                background: theme.text === '#1a1a1a' ? 'rgba(0, 0, 0, 0.04)' : 'rgba(255, 255, 255, 0.05)',
                borderColor: theme.text === '#1a1a1a' ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)'
              }} />
            </a>
            )}
            {GithubProject2 && (
              <a href={GithubProject2} target="_blank" rel="noreferrer">
                <img src="icon-github.svg" alt="" className="icon-project" style={{
                  background: theme.text === '#1a1a1a' ? 'rgba(0, 0, 0, 0.04)' : 'rgba(255, 255, 255, 0.05)',
                  borderColor: theme.text === '#1a1a1a' ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)'
                }} />
              </a>
            )}
            {FigmaProject && (
            <a href={FigmaProject} target="_blank" rel="noreferrer">
              <img src="icon-figma.svg" alt="" className="icon-project" style={{
                background: theme.text === '#1a1a1a' ? 'rgba(0, 0, 0, 0.04)' : 'rgba(255, 255, 255, 0.05)',
                borderColor: theme.text === '#1a1a1a' ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)'
              }} />
            </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectBox;
