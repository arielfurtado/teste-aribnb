'use client';

import { useState, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPropertyById } from '@/data/properties';
import styles from './page.module.css';

export default function PropertyDetailsPage({ params }) {
  const unwrappedParams = use(params);
  const property = getPropertyById(unwrappedParams.id);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!property) {
    notFound();
  }

  const cityFlag = property.city === 'buzios' ? '🇧🇷' : '🇺🇸';
  const cityName = property.city === 'buzios' ? 'Búzios' : 'Orlando';

  // Cálculos de preço
  const EXCHANGE_RATE = 5.00; // 1 USD = 5.00 BRL
  const PIX_DISCOUNT = 0.05; // 5% de desconto no PIX
  const CLEANING_FEE = 50; // R$ 50 taxa de limpeza
  const INSTALLMENT_INTEREST = 0.0299; // 2.99% ao mês

  // Extrair valor numérico do preço
  const priceValue = parseFloat(property.price.replace(/[^0-9.,]/g, '').replace(',', '.'));
  const isBRL = property.city === 'buzios';

  // Preço base em BRL
  const basePriceBRL = isBRL ? priceValue : priceValue * EXCHANGE_RATE;

  // Desconto PIX
  const pixDiscount = basePriceBRL * PIX_DISCOUNT;
  const priceWithPixDiscount = basePriceBRL - pixDiscount;

  // Total com taxa de limpeza
  const totalWithCleaning = basePriceBRL + CLEANING_FEE;
  const totalWithCleaningAndPix = priceWithPixDiscount + CLEANING_FEE;

  // Parcelamento (calculando juros compostos)
  const installmentValue = (basePriceBRL + CLEANING_FEE) * Math.pow(1 + INSTALLMENT_INTEREST, 12) / 12;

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
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>{property.title}</h1>
          <div className={styles.headerInfo}>
            <span className={styles.infoText}>
              {property.bedrooms} quarto{property.bedrooms > 1 ? 's' : ''} · {property.bathrooms} banheiro{property.bathrooms > 1 ? 's' : ''} · {property.guests} hóspede{property.guests > 1 ? 's' : ''}
            </span>
            <span className={styles.separator}>·</span>
            <span className={styles.locationText}>
              {cityFlag} {property.location}
            </span>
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
                <div className={styles.priceDisplay}>
                  <span className={styles.bookingPrice}>
                    {property.price}
                  </span>
                  <span className={styles.priceLabel}>por noite</span>
                </div>
              </div>

              <div className={styles.bookingContent}>
                {/* Price Breakdown */}
                <div className={styles.priceBreakdown}>
                  <div className={styles.priceRow}>
                    <span>Diária</span>
                    <span>{property.price}</span>
                  </div>

                  {!isBRL && (
                    <div className={styles.priceRow}>
                      <span>Em reais</span>
                      <span>R$ {basePriceBRL.toFixed(2)}</span>
                    </div>
                  )}

                  <div className={styles.priceRow}>
                    <span>Taxa de limpeza</span>
                    <span>R$ {CLEANING_FEE.toFixed(2)}</span>
                  </div>

                  <div className={styles.priceRowHighlight}>
                    <span>PIX (-5%)</span>
                    <span className={styles.discount}>- R$ {pixDiscount.toFixed(2)}</span>
                  </div>

                  <div className={styles.divider}></div>

                  <div className={styles.totalRow}>
                    <strong>Total no PIX</strong>
                    <strong>R$ {totalWithCleaningAndPix.toFixed(2)}</strong>
                  </div>

                  <div className={styles.totalRowAlt}>
                    <span>Total cartão</span>
                    <span>R$ {totalWithCleaning.toFixed(2)}</span>
                  </div>

                  <div className={styles.installmentInfo}>
                    <div className={styles.installmentRow}>
                      <span>12x de</span>
                      <strong>R$ {installmentValue.toFixed(2)}</strong>
                    </div>
                    <small>com juros de 2,99% a.m.</small>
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

      {/* Fixed WhatsApp Button */}
      <a
        href="https://wa.me/5511999999999?text=Olá!%20Tenho%20interesse%20no%20imóvel:%20{property.title}"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.fixedWhatsAppButton}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
        <span>Entrar em contato</span>
      </a>
    </div>
  );
}