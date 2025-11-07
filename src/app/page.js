import Link from "next/link";
import PropertyCard from "@/components/PropertyCard";
import HeroSection from "@/components/HeroSection";
import { properties } from "@/data/properties";
import styles from "./page.module.css";

export default function Home() {
  const buziosProperties = properties.filter(p => p.city === 'buzios').slice(0, 3);
  const orlandoProperties = properties.filter(p => p.city === 'orlando').slice(0, 3);

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <section className={styles.features}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Por que escolher a Fabrichini Rentals?</h2>
          <div className={styles.featureGrid}>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>🏖️</div>
              <h3>Localização Privilegiada</h3>
              <p>Imóveis selecionados nas melhores regiões de Búzios e Orlando</p>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>⭐</div>
              <h3>Qualidade Garantida</h3>
              <p>Todos os imóveis são verificados e atendem aos nossos altos padrões</p>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>🛡️</div>
              <h3>Suporte 24/7</h3>
              <p>Atendimento personalizado via WhatsApp durante toda sua estadia</p>
            </div>
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section className={styles.destinations}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Nossos Destinos</h2>
          
          {/* Búzios */}
          <div className={styles.destinationSection}>
            <div className={styles.destinationHeader}>
              <h3>🇧🇷 Búzios, Rio de Janeiro</h3>
              <p>Belezas naturais e charme internacional no litoral brasileiro</p>
            </div>
            <div className={styles.propertyGrid}>
              {buziosProperties.map(property => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </div>
          
          {/* Orlando */}
          <div className={styles.destinationSection}>
            <div className={styles.destinationHeader}>
              <h3>🇺🇸 Orlando, Florida</h3>
              <p>Magia e diversão na capital mundial dos parques temáticos</p>
            </div>
            <div className={styles.propertyGrid}>
              {orlandoProperties.map(property => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <h2>Pronto para sua próxima aventura?</h2>
          <p>Encontre o imóvel perfeito para suas férias dos sonhos</p>
          <Link href="/imoveis" className={styles.ctaButton}>
            Explorar Todos os Imóveis
          </Link>
        </div>
      </section>
    </div>
  );
}