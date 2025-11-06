import Image from "next/image";
import Link from "next/link";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/data/properties";
import styles from "./page.module.css";

export default function Home() {
  const featuredProperties = properties.slice(0, 6);
  const buziosProperties = properties.filter(p => p.city === 'buzios').slice(0, 3);
  const orlandoProperties = properties.filter(p => p.city === 'orlando').slice(0, 3);

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Suas férias dos sonhos em
            <span className={styles.highlight}> Búzios</span> e
            <span className={styles.highlight}> Orlando</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Descubra imóveis únicos e experiências inesquecíveis em dois dos destinos mais desejados do mundo
          </p>
          <div className={styles.heroButtons}>
            <Link href="/imoveis" className={styles.primaryButton}>
              Ver Todos os Imóveis
            </Link>
            <Link href="/imoveis?city=buzios" className={styles.secondaryButton}>
              🇧🇷 Explorar Búzios
            </Link>
            <Link href="/imoveis?city=orlando" className={styles.secondaryButton}>
              🇺🇸 Explorar Orlando
            </Link>
          </div>
        </div>
        <div className={styles.heroImageGrid}>
          <div className={styles.heroImage}>
            <Image
              src="https://images.unsplash.com/photo-1544550285-f813152fb2fd?w=800&h=600&fit=crop"
              alt="Búzios"
              fill
              className={styles.image}
              priority
            />
            <div className={styles.imageOverlay}>
              <h3>Búzios</h3>
              <p>Paraíso tropical brasileiro</p>
            </div>
          </div>
          <div className={styles.heroImage}>
            <Image
              src="https://images.unsplash.com/photo-1539650116574-75c0c6d7da56?w=800&h=600&fit=crop"
              alt="Orlando"
              fill
              className={styles.image}
              priority
            />
            <div className={styles.imageOverlay}>
              <h3>Orlando</h3>
              <p>Capital mundial dos parques</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Por que escolher a Coastal Stays?</h2>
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