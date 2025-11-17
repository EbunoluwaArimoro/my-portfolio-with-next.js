import Head from 'next/head';
import { projectData } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import styles from '../styles/Home.module.css'; // Re-using styles

export default function Projects() {
  return (
    <>
      <Head>
        <title>Ebunoluwa Arimoro | Projects</title>
      </Head>
      <div className={styles.pageContainer}>
        <h1 className={styles.pageTitle}>My Projects</h1>
        <div className={styles.projectGrid}>
          {projectData.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
            
              description={project.description}
              imageUrl={project.imageUrl}
              link={project.link}
            />
          ))}
        </div>
      </div>
    </>
  );
}