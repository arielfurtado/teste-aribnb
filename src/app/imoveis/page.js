'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import PropertyCard from '@/components/PropertyCard';
import { properties, getPropertiesByCity } from '@/data/properties';
import styles from './page.module.css';

function ImoveisContent() {
  const searchParams = useSearchParams();
  const cityFilter = searchParams.get('city');
  
  const [filteredProperties, setFilteredProperties] = useState(properties);
  const [activeFilter, setActiveFilter] = useState(cityFilter || 'all');

  useEffect(() => {
    if (cityFilter) {
      setFilteredProperties(getPropertiesByCity(cityFilter));
      setActiveFilter(cityFilter);
    }
  }, [cityFilter]);

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    if (filter === 'all') {
      setFilteredProperties(properties);
    } else {
      setFilteredProperties(getPropertiesByCity(filter));
    }
  };

  const getFilterTitle = () => {
    switch (activeFilter) {
      case 'buzios':
        return 'Imóveis em Búzios';
      case 'orlando':
        return 'Imóveis em Orlando';
      default:
        return 'Todos os Imóveis';
    }
  };

  const getFilterDescription = () => {
    switch (activeFilter) {
      case 'buzios':
        return 'Descubra as melhores opções de hospedagem no paraíso tropical de Búzios';
      case 'orlando':
        return 'Encontre o imóvel ideal para suas férias na capital mundial dos parques temáticos';
      default:
        return 'Explore nossa seleção completa de imóveis em Búzios e Orlando';
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>{getFilterTitle()}</h1>
          <p className={styles.description}>{getFilterDescription()}</p>
          
          <div className={styles.filters}>
            <button
              className={`${styles.filterButton} ${activeFilter === 'all' ? styles.active : ''}`}
              onClick={() => handleFilterChange('all')}
            >
              🌍 Todos ({properties.length})
            </button>
            <button
              className={`${styles.filterButton} ${activeFilter === 'buzios' ? styles.active : ''}`}
              onClick={() => handleFilterChange('buzios')}
            >
              🇧🇷 Búzios ({properties.filter(p => p.city === 'buzios').length})
            </button>
            <button
              className={`${styles.filterButton} ${activeFilter === 'orlando' ? styles.active : ''}`}
              onClick={() => handleFilterChange('orlando')}
            >
              🇺🇸 Orlando ({properties.filter(p => p.city === 'orlando').length})
            </button>
          </div>
        </div>

        <div className={styles.stats}>
          <span className={styles.resultsCount}>
            {filteredProperties.length} {filteredProperties.length === 1 ? 'imóvel encontrado' : 'imóveis encontrados'}
          </span>
        </div>

        {filteredProperties.length > 0 ? (
          <div className={styles.propertyGrid}>
            {filteredProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className={styles.noResults}>
            <h3>Nenhum imóvel encontrado</h3>
            <p>Tente ajustar seus filtros ou explore todas as opções disponíveis.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ImoveisPage() {
  return (
    <Suspense fallback={
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.loading}>
            <div className={styles.loadingSpinner}></div>
            <p>Carregando imóveis...</p>
          </div>
        </div>
      </div>
    }>
      <ImoveisContent />
    </Suspense>
  );
}