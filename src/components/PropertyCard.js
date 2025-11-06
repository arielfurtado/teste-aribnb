import Image from 'next/image';
import Link from 'next/link';
import styles from './PropertyCard.module.css';

export default function PropertyCard({ property }) {
  const cityFlag = property.city === 'buzios' ? '🇧🇷' : '🇺🇸';
  
  return (
    <Link href={`/imovel/${property.id}`} className={styles.card}>
      <div className={styles.imageContainer}>
        <Image
          src={property.mainImage}
          alt={property.title}
          fill
          className={styles.image}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className={styles.cityBadge}>
          {cityFlag} {property.city === 'buzios' ? 'Búzios' : 'Orlando'}
        </div>
      </div>
      
      <div className={styles.content}>
        <h3 className={styles.title}>{property.title}</h3>
        <p className={styles.location}>{property.location}</p>
        
        <div className={styles.details}>
          <span className={styles.detail}>
            🛏️ {property.bedrooms} quarto{property.bedrooms > 1 ? 's' : ''}
          </span>
          <span className={styles.detail}>
            🚿 {property.bathrooms} banheiro{property.bathrooms > 1 ? 's' : ''}
          </span>
          <span className={styles.detail}>
            👥 {property.guests} hóspede{property.guests > 1 ? 's' : ''}
          </span>
        </div>
        
        <div className={styles.priceContainer}>
          <span className={styles.price}>{property.price}</span>
        </div>
      </div>
    </Link>
  );
}