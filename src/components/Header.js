import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <h1>Fabrichini Rentals</h1>
          <span>Búzios & Orlando</span>
        </Link>
        
        <nav className={styles.nav}>
          <Link href="/" className={styles.navLink}>
            Início
          </Link>
          <Link href="/imoveis" className={styles.navLink}>
            Imóveis
          </Link>
          <Link href="/imoveis?city=buzios" className={styles.navLink}>
            Búzios
          </Link>
          <Link href="/imoveis?city=orlando" className={styles.navLink}>
            Orlando
          </Link>
        </nav>
      </div>
    </header>
  );
}