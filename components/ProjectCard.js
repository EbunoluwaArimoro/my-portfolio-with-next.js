import Image from 'next/image';
import styles from '../styles/ProjectCard.module.css';

export default function ProjectCard({ title, description, imageUrl, link }) {
  return (
    <div className={styles.card}>
      <Image 
        src={imageUrl} 
        alt={title} 
        width={400} 
        height={250} 
        className={styles.cardImage} 
      />
      <div className={styles.cardContent}>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardDescription}>{description}</p>
        <a 
          href={link} 
          target="_blank" 
          rel="noopener noreferrer" 
          className={styles.cardLink}
        >
          View Project
        </a>
      </div>
    </div>
  );
}