'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPropertyById } from '@/data/properties';
import styles from './page.module.css';

export default function PropertyDetailsPage({ params }) {
  const property = getPropertyById(params.id);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!property) {
    notFound();
  }

  const cityFlag = property.city === 'buzios' ? '🇧🇷' : '🇺🇸';
  const cityName = property.city === 'buzios' ? 'Búzios' : 'Orlando';

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb}>
          <Link href="/">Início</Link>
          <span>/</span>
          <Link href="/imoveis">Imóveis</Link>
          <span>/</span>
          <Link href={`/imoveis?city=${property.city}`}>{cityName}</Link>
          <span>/</span>
          <span>{property.title}</span>
        </nav>

        {/* Header */}
        <div className={styles.header}>
          <div className={styles.titleSection}>
            <h1 className={styles.title}>{property.title}</h1>
            <div className={styles.location}>
              <span className={styles.cityBadge}>
                {cityFlag} {property.location}
              </span>
            </div>
          </div>
          <div className={styles.priceSection}>
            <span className={styles.price}>{property.price}</span>
          </div>
        </div>

        {/* Image Gallery */}
        <div className={styles.imageGallery}>
          <div className={styles.mainImageContainer}>
            <Image
              src={property.images[currentImageIndex]}
              alt={`${property.title} - Foto ${currentImageIndex + 1}`}
              fill
              className={styles.mainImage}
              priority
            />
            {property.images.length > 1 && (
              <>
                <button 
                  className={`${styles.imageNav} ${styles.prevButton}`}
                  onClick={prevImage}
                  aria-label="Foto anterior"
                >
                  ←
                </button>
                <button 
                  className={`${styles.imageNav} ${styles.nextButton}`}
                  onClick={nextImage}
                  aria-label="Próxima foto"
                >
                  →
                </button>
              </>
            )}
            <div className={styles.imageCounter}>
              {currentImageIndex + 1} / {property.images.length}
            </div>
          </div>
          
          {property.images.length > 1 && (
            <div className={styles.thumbnails}>
              {property.images.map((image, index) => (
                <button
                  key={index}
                  className={`${styles.thumbnail} ${index === currentImageIndex ? styles.active : ''}`}
                  onClick={() => setCurrentImageIndex(index)}
                >
                  <Image
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    fill
                    className={styles.thumbnailImage}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Content Grid */}
        <div className={styles.contentGrid}>
          {/* Main Content */}
          <div className={styles.mainContent}>
            {/* Quick Info */}
            <div className={styles.quickInfo}>
              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>🛏️</span>
                <span>{property.bedrooms} quarto{property.bedrooms > 1 ? 's' : ''}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>🚿</span>
                <span>{property.bathrooms} banheiro{property.bathrooms > 1 ? 's' : ''}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>👥</span>
                <span>{property.guests} hóspede{property.guests > 1 ? 's' : ''}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>📐</span>
                <span>{property.area}</span>
              </div>
            </div>

            {/* Description */}
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Sobre este espaço</h2>
              <p className={styles.description}>{property.description}</p>
            </section>

            {/* Bed Types */}
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Onde você vai dormir</h2>
              <div className={styles.bedTypes}>
                {property.bedTypes.map((bedType, index) => (
                  <div key={index} className={styles.bedType}>
                    <span className={styles.bedIcon}>🛏️</span>
                    <span>{bedType}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Amenities */}
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>O que este lugar oferece</h2>
              <div className={styles.amenities}>
                {property.amenities.map((amenity, index) => (
                  <div key={index} className={styles.amenity}>
                    <span className={styles.amenityIcon}>✓</span>
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className={styles.sidebar}>
            <div className={styles.bookingCard}>
              <div className={styles.bookingHeader}>
                <span className={styles.bookingPrice}>{property.price}</span>
              </div>
              
              <div className={styles.bookingContent}>
                <div className={styles.propertyStats}>
                  <div className={styles.stat}>
                    <strong>{property.bedrooms}</strong> quarto{property.bedrooms > 1 ? 's' : ''}
                  </div>
                  <div className={styles.stat}>
                    <strong>{property.bathrooms}</strong> banheiro{property.bathrooms > 1 ? 's' : ''}
                  </div>
                  <div className={styles.stat}>
                    <strong>{property.guests}</strong> hóspede{property.guests > 1 ? 's' : ''}
                  </div>
                </div>

                <button className={styles.contactButton}>
                  💬 Entrar em contato via WhatsApp
                </button>
                
                <div className={styles.contactInfo}>
                  <p>Entre em contato para verificar disponibilidade e fazer sua reserva.</p>
                </div>
              </div>
            </div>

            {/* Location Info */}
            <div className={styles.locationCard}>
              <h3>📍 Localização</h3>
              <p><strong>{property.location}</strong></p>
              <p>
                {property.city === 'buzios' 
                  ? 'Búzios é um destino paradisíaco no litoral do Rio de Janeiro, famoso por suas praias cristalinas e vida noturna agitada.'
                  : 'Orlando é a capital mundial dos parques temáticos, oferecendo diversão para toda a família e experiências inesquecíveis.'
                }
              </p>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <div className={styles.backSection}>
          <Link href="/imoveis" className={styles.backButton}>
            ← Voltar para todos os imóveis
          </Link>
        </div>
      </div>
    </div>
  );
}