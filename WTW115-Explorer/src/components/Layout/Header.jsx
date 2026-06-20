import { Link, useLocation } from 'react-router-dom';
import styles from './Header.module.css';

export default function Header() {
  const loc = useLocation();

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        <span className={styles.logoIcon}>{'{ }'}</span>
        <span className={styles.logoText}>WTW 115</span>
      </Link>
      <nav className={styles.nav}>
        <Link to="/theme/1" className={`${styles.navLink} ${loc.pathname.includes('/theme/1') ? styles.active : ''}`}>
          Logic
        </Link>
        <Link to="/theme/2" className={`${styles.navLink} ${loc.pathname.includes('/theme/2') ? styles.active : ''}`}>
          Proofs & Induction
        </Link>
        <Link to="/theme/3" className={`${styles.navLink} ${loc.pathname.includes('/theme/3') ? styles.active : ''}`}>
          Set Theory
        </Link>
        <Link to="/theme/4" className={`${styles.navLink} ${loc.pathname.includes('/theme/4') ? styles.active : ''}`}>
          Combinatorics
        </Link>
      </nav>
      <Link to="/search" className={styles.searchBtn} title="Search">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
      </Link>
    </header>
  );
}
