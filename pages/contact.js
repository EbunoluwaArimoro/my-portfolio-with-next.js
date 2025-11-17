import Head from 'next/head';
import styles from '../styles/Home.module.css';

export default function Contact() {
  return (
    <>
      <Head>
        <title>Ebunoluwa Arimoro | Contact</title>
      </Head>
      <div className={styles.pageContainer}>
        <h1 className={styles.pageTitle}>Get In Touch</h1>
        <p className={styles.contactText}>
          I'm always open to discussing new projects, creative ideas, or opportunities.
        </p>
        <a href="mailto:your-email@example.com" className={styles.emailLink}>
          Send Me An Email
        </a>
      </div>
    </>
  );
}