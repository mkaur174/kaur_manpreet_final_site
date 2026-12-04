import React, { useState } from 'react';
import styled from 'styled-components';
import { HeroImage } from './components/HeroImage';
import { Button } from './components/Button';
import { Card } from './components/Card';
import { Label } from './components/Label';
import { Text } from './components/Text';
import { Table } from './components/Table';
import { TableHeader } from './components/TableHeader';
import { TableRow } from './components/TableRow';
import { TableCell } from './components/TableCell';

type Section = 'basic' | 'work' | 'skills' | 'resources' | 'setup';

const PageWrapper = styled.div`
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f8fafc;
  color: #0f172a;
  min-height: 100vh;
`;

const NavBar = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  padding: 16px 24px;
  background-color: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  position: sticky;
  top: 0;
  z-index: 10;
`;

const MainContent = styled.main`
  max-width: 1100px;
  margin: 0 auto;
  padding: 32px 20px 64px;
`;

const SectionBox = styled.section`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 28px;
  margin-bottom: 24px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 24px;
  margin-top: 20px;
`;

const ProjectMeta = styled.div`
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const TagList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

const Tag = styled.span`
  background-color: #e0f2fe;
  color: #0369a1;
  font-size: 0.8rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
`;

const ExternalLink = styled.a`
  color: #2563eb;
  font-weight: 600;
  text-decoration: none;
  margin-top: 4px;
  display: inline-block;

  &:hover {
    text-decoration: underline;
  }
`;

export function App() {
  const [activeSection, setActiveSection] = useState<Section>('basic');

  const projects = [
    {
      title: 'UI Garden Component Library & CI/CD Pipeline',
      description:
        'A modular React and TypeScript component library built with Styled Components, documented in Storybook, tested with Jest, and automated via Husky pre-commit hooks and GitHub Actions.',
      imageSrc:
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      link: 'https://github.com/mkaur174/kaur_manpreet_ui_garden_build_checks',
      techList: [
        'React',
        'TypeScript',
        'Storybook',
        'Docker',
        'GitHub Actions',
      ],
    },
    {
      title: 'Customer CRM Web Application',
      description:
        'A Ruby on Rails customer relationship management application featuring customer card layouts, tabbed navigation, ActiveRecord database modeling, and responsive styling.',
      imageSrc:
        'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
      link: 'https://github.com/mkaur174/crm',
      techList: ['Ruby on Rails', 'Ruby', 'SQLite', 'HTML5', 'CSS3'],
    },
    {
      title: 'Simple Store E-Commerce Application',
      description:
        'A Ruby on Rails online store application featuring product index routing, CSV data ingestion, N+1 query optimization, and relational database management.',
      imageSrc:
        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
      link: 'https://github.com/mkaur174/simple_store',
      techList: [
        'Ruby on Rails',
        'Ruby',
        'ActiveRecord',
        'CSV Ingestion',
        'Git',
      ],
    },
  ];

  const resources = [
    {
      title: 'How to Build a Simple Portfolio Blog with Next.js',
      icon: 'https://cdn-icons-png.flaticon.com/512/1006/1006771.png',
      summary:
        'A practical guide by freeCodeCamp covering component layout, static routing, and structuring portfolio sections cleanly.',
      link: 'https://www.freecodecamp.org/news/how-to-build-a-simple-portfolio-blog-with-nextjs',
    },
    {
      title: 'Build a Stunning Portfolio Website with React JS',
      icon: 'https://cdn-icons-png.flaticon.com/512/1126/1126012.png',
      summary:
        'Tutorial demonstrating reusable React components, styled-components architecture, and responsive design patterns for developer portfolios.',
      link: 'https://dev.to/codebucks/build-a-stunning-portfolio-with-react-js-p1',
    },
    {
      title: 'Storybook Documentation for React',
      icon: 'https://cdn-icons-png.flaticon.com/512/5968/5968381.png',
      summary:
        'Official documentation for isolating, documenting, and visually testing reusable UI components.',
      link: 'https://storybook.js.org/docs/get-started/install',
    },
  ];

  return (
    <PageWrapper>
      <HeroImage
        bgImage="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80"
        title="Manpreet Kaur — Full-Stack Web Developer"
        subtitle="WEBD-3012 Business Systems Build and Testing | Component Library Portfolio"
      />

      <NavBar>
        <Button
          label="Basic Info"
          backgroundColor={activeSection === 'basic' ? '#0284c7' : '#475569'}
          onClick={() => setActiveSection('basic')}
        />
        <Button
          label="Work"
          backgroundColor={activeSection === 'work' ? '#0284c7' : '#475569'}
          onClick={() => setActiveSection('work')}
        />
        <Button
          label="Skills"
          backgroundColor={activeSection === 'skills' ? '#0284c7' : '#475569'}
          onClick={() => setActiveSection('skills')}
        />
        <Button
          label="Resources"
          backgroundColor={
            activeSection === 'resources' ? '#0284c7' : '#475569'
          }
          onClick={() => setActiveSection('resources')}
        />
        <Button
          label="Developer Setup"
          backgroundColor={activeSection === 'setup' ? '#0284c7' : '#475569'}
          onClick={() => setActiveSection('setup')}
        />
      </NavBar>

      <MainContent>
        {activeSection === 'basic' && (
          <SectionBox>
            <Label color="#0284c7">BASIC INFORMATION</Label>
            <h2>About Me</h2>
            <Text size="large">
              Hi, I am Manpreet Kaur, a Full-Stack Web Development student at
              Red River College Polytechnic in Winnipeg, Manitoba.
            </Text>
            <br />
            <br />
            <Text size="medium">
              I focus on building maintainable, accessible web applications
              backed by automated testing, strict code quality pipelines
              (ESLint, Prettier, Husky), and reproducible Docker deployments.
              This portfolio showcases coursework projects built using my custom
              React and TypeScript component library.
            </Text>
            <ProjectMeta>
              <Text size="medium">
                <strong>Program:</strong> Full-Stack Web Development (WEBD-3012)
              </Text>
              <Text size="medium">
                <strong>GitHub:</strong>{' '}
                <ExternalLink
                  href="https://github.com/mkaur174"
                  target="_blank"
                  rel="noreferrer"
                >
                  github.com/mkaur174
                </ExternalLink>
              </Text>
            </ProjectMeta>
          </SectionBox>
        )}

        {activeSection === 'work' && (
          <SectionBox>
            <Label color="#0284c7">COURSEWORK & PROJECTS</Label>
            <h2>Featured Work</h2>
            <Text size="medium">
              Below are key applications and component systems developed during
              my program.
            </Text>
            <Grid>
              {projects.map((project) => (
                <div key={project.title}>
                  <Card
                    title={project.title}
                    description={project.description}
                    imageSrc={project.imageSrc}
                  />
                  <ProjectMeta>
                    <Label>Tech List:</Label>
                    <TagList>
                      {project.techList.map((tech) => (
                        <Tag key={tech}>{tech}</Tag>
                      ))}
                    </TagList>
                    <ExternalLink
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View Repository →
                    </ExternalLink>
                  </ProjectMeta>
                </div>
              ))}
            </Grid>
          </SectionBox>
        )}

        {activeSection === 'skills' && (
          <SectionBox>
            <Label color="#0284c7">TECHNICAL PROFICIENCIES</Label>
            <h2>Skills Overview</h2>
            <Text size="medium">
              Through hands-on coursework and lab assignments, I have developed
              end-to-end web development skills spanning front-end component
              architecture, back-end APIs, and automated DevOps workflows.
            </Text>

            <Grid>
              <SectionBox>
                <Label color="#0369a1">Languages & Frameworks</Label>
                <ul>
                  <li>
                    <Text size="medium">TypeScript & JavaScript (ES6+)</Text>
                  </li>
                  <li>
                    <Text size="medium">React & Create React App</Text>
                  </li>
                  <li>
                    <Text size="medium">Ruby & Ruby on Rails</Text>
                  </li>
                  <li>
                    <Text size="medium">Styled Components, CSS3 & HTML5</Text>
                  </li>
                  <li>
                    <Text size="medium">Node.js, Python & SQL</Text>
                  </li>
                </ul>
              </SectionBox>

              <SectionBox>
                <Label color="#0369a1">Tools & DevOps</Label>
                <ul>
                  <li>
                    <Text size="medium">
                      Docker & Nginx Multi-Stage Containers
                    </Text>
                  </li>
                  <li>
                    <Text size="medium">
                      Git, GitHub & GitHub Actions (CI/CD)
                    </Text>
                  </li>
                  <li>
                    <Text size="medium">
                      Storybook, Jest & React Testing Library
                    </Text>
                  </li>
                  <li>
                    <Text size="medium">
                      ESLint, Prettier & Husky Pre-Commit Hooks
                    </Text>
                  </li>
                </ul>
              </SectionBox>
            </Grid>
          </SectionBox>
        )}

        {activeSection === 'resources' && (
          <SectionBox>
            <Label color="#0284c7">LEARNING & REFERENCES</Label>
            <h2>Developer Resources</h2>
            <Text size="medium">
              Key articles and documentation referenced while designing and
              building this portfolio and component library.
            </Text>
            <Grid>
              {resources.map((item) => (
                <div key={item.title}>
                  <Card
                    title={item.title}
                    description={item.summary}
                    imageSrc={item.icon}
                  />
                  <ProjectMeta>
                    <ExternalLink
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open Resource →
                    </ExternalLink>
                  </ProjectMeta>
                </div>
              ))}
            </Grid>
          </SectionBox>
        )}

        {activeSection === 'setup' && (
          <SectionBox>
            <Label color="#0284c7">ENVIRONMENT CONFIGURATION</Label>
            <h2>Developer Setup</h2>
            <Text size="medium">
              My local development workflow is standardized for consistent
              formatting, WSL Linux container builds, and clean code reviews.
            </Text>
            <br />
            <br />
            <Table>
              <thead>
                <TableRow>
                  <TableHeader>Category</TableHeader>
                  <TableHeader>Configuration Details</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                  <TableCell>
                    <strong>VS Code Setup</strong>
                  </TableCell>
                  <TableCell>
                    Configured with ESLint, Prettier (Format on Save enabled),
                    WSL Remote extension, Docker extension, and TypeScript
                    IntelliSense.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <strong>Terminal Setup</strong>
                  </TableCell>
                  <TableCell>
                    WSL (Debian/Ubuntu) Bash integrated inside VS Code for
                    running Docker CLI, Node/npm scripts, and Husky Git hooks.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <strong>Preferred Editor Font</strong>
                  </TableCell>
                  <TableCell>
                    Consolas / Cascadia Code (14px, 1.5 line-height, ligatures
                    enabled for TypeScript arrow functions and operators).
                  </TableCell>
                </TableRow>
              </tbody>
            </Table>
          </SectionBox>
        )}
      </MainContent>
    </PageWrapper>
  );
}

export default App;
