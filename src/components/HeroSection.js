"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./HeroSection.module.css";

const backgroundImages = [
  {
    src: "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?w=1920&h=1080&fit=crop",
    alt: "Búzios Beach"
  },
  {
    src: "https://images.unsplash.com/photo-1580837119756-563d608dd119?w=1920&h=1080&fit=crop",
    alt: "Disney Castle Orlando"
  },
  {
    src: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&h=1080&fit=crop",
    alt: "Búzios Coast"
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&fit=crop",
    alt: "Orlando Theme Park"
  }
];

export default function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        (prevIndex + 1) % backgroundImages.length
      );
    }, 5000); // Troca a cada 5 segundos

    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.hero}>
      {/* Background Image Carousel */}
      <div className={styles.heroBackground}>
        {backgroundImages.map((image, index) => (
          <Image
            key={index}
            src={image.src}
            alt={image.alt}
            fill
            className={`${styles.backgroundImage} ${
              index === currentImageIndex ? styles.active : ''
            }`}
            priority={index === 0}
            quality={90}
          />
        ))}
        <div className={styles.overlay} />
      </div>

      {/* Content */}
      <div className={styles.heroContent}>
        <div className={styles.contentWrapper}>
          <h1 className={styles.heroTitle}>
            Encontre o lugar perfeito para suas férias
          </h1>
          <p className={styles.heroSubtitle}>
            Imóveis selecionados em Búzios e Orlando
          </p>

          {/* Action Buttons */}
          <div className={styles.actionButtons}>
            <Link href="/imoveis" className={styles.primaryAction}>
              <span>Ver todos os imóveis</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Link>
          </div>

          {/* Quick Filter Buttons */}
          <div className={styles.quickFilters}>
            <Link href="/imoveis?city=buzios" className={styles.quickFilterButton}>
              <span className={styles.filterIcon}>🇧🇷</span>
              <span>Búzios</span>
            </Link>
            <Link href="/imoveis?city=orlando" className={styles.quickFilterButton}>
              <span className={styles.filterIcon}>🇺🇸</span>
              <span>Orlando</span>
            </Link>
          </div>

          {/* Quick Stats */}
          <div className={styles.stats}>
            <div className={styles.stat}>
              <strong>10+</strong>
              <span>Propriedades</span>
            </div>
            <div className={styles.stat}>
              <strong>2</strong>
              <span>Destinos</span>
            </div>
            <div className={styles.stat}>
              <strong>100%</strong>
              <span>Verificados</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
