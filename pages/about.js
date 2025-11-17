import Head from 'next/head';
import Image from 'next/image';
import styles from '../styles/Home.module.css'; // Re-using some styles

export default function About() {
  return (
    <>
      <Head>
        <title>Ebunoluwa Arimoro | About</title>
      </Head>
      <div className={styles.pageContainer}>
        <h1 className={styles.pageTitle}>About Me</h1>
        <Image
          src="/profile-pic.jpg" // Looks for this in the 'public' folder
          alt="My Profile Picture"
          width={200}
          height={200}
          className={styles.profileImage}
        />
        <div className={styles.aboutContent}>
          <p>Hello! I'm a passionate developer with expertise in...</p>
          <p>My skills include React, Next.js, Node.js, and more...</p>
        </div>
      </div>
    </>
  );
}