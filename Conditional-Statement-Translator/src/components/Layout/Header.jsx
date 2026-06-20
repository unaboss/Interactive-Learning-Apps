import { Link } from 'react-router-dom';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        <span className={styles.logoIcon}>{'{ }'}</span>
        <span className={styles.logoText}>WTW 115 Practice Tests</span>
      </Link>
      <nav className={styles.nav}>
        <Link to="/theme/1" className={styles.navLink}>Logic</Link>
        <Link to="/theme/2" className={styles.navLink}>Proofs</Link>
        <Link to="/theme/3" className={styles.navLink}>Sets</Link>
        <Link to="/theme/4" className={styles.navLink}>Combinatorics</Link>
      </nav>
    </header>
  );
}
