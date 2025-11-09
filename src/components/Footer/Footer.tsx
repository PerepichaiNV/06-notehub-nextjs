import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <p>© {new Date().getFullYear()} NoteHub. All rights reserved.</p>
        <div className={styles.wrap}>
          <p>Developer: N. Perepichai</p>
          <p>Contact us: <a href="mailto:perepichai@notehub.app">perepichai@notehub.app</a></p>
        </div>
      </div>
    </footer>
  );
}
