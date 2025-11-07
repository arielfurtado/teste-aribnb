import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.section}>
            <h3>Fabrichini Rentals</h3>
            <p>Imóveis selecionados em Búzios e Orlando para suas melhores férias.</p>
          </div>
          
          <div className={styles.section}>
            <h4>Destinos</h4>
            <ul>
              <li>Búzios, RJ</li>
              <li>Orlando, FL</li>
            </ul>
          </div>
          
          <div className={styles.section}>
            <h4>Contato</h4>
            <ul>
              <li>📧 contato@fabrichinirentals.com</li>
              <li>📱 (22) 99999-9999</li>
              <li>🌐 WhatsApp disponível</li>
            </ul>
          </div>
        </div>
        
        <div className={styles.bottom}>
          <p>&copy; 2024 Fabrichini Rentals. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}