import Head from 'next/head';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <>
      <Head>
        <title>Ebunoluwa Arimoro | Home</title>
        <meta name="description" content="Welcome to my portfolio" />
      </Head>
      <div className={styles.hero}>
        <h1 className={styles.title}>
          Hi, I'm <span className={styles.name}>Ebunoluwa</span>
        </h1>
        <p className={styles.description}>
          I'm a Software Engineer building awesome things for the web.
        </p>
      </div>
    </>
  );
}