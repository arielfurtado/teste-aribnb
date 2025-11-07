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
  const [bedroomFilter, setBedroomFilter] = useState('all');
  const [sortBy, setSortBy] = useState('price-low');

  useEffect(() => {
    if (cityFilter) {
      setActiveFilter(cityFilter);
    }
    applyFilters();
  }, [cityFilter, activeFilter, bedroomFilter, sortBy]);

  const applyFilters = () => {
    let filtered = [...properties];

    // City filter
    if (activeFilter !== 'all') {
      filtered = filtered.filter(p => p.city === activeFilter);
    }

    // Bedroom filter
    if (bedroomFilter !== 'all') {
      const bedrooms = parseInt(bedroomFilter);
      filtered = filtered.filter(p => p.bedrooms === bedrooms);
    }

    // Sort
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => {
        const priceA = parseFloat(a.price.replace(/[^0-9.,]/g, '').replace(',', '.'));
        const priceB = parseFloat(b.price.replace(/[^0-9.,]/g, '').replace(',', '.'));
        return priceA - priceB;
      });
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => {
        const priceA = parseFloat(a.price.replace(/[^0-9.,]/g, '').replace(',', '.'));
        const priceB = parseFloat(b.price.replace(/[^0-9.,]/g, '').replace(',', '.'));
        return priceB - priceA;
      });
    } else if (sortBy === 'guests') {
      filtered.sort((a, b) => b.guests - a.guests);
    }

    setFilteredProperties(filtered);
  };

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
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
          
          <div className={styles.filterBar}>
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Destino</label>
              <div className={styles.filters}>
                <button
                  className={`${styles.filterButton} ${activeFilter === 'all' ? styles.active : ''}`}
                  onClick={() => handleFilterChange('all')}
                >
                  🌍 Todos
                </button>
                <button
                  className={`${styles.filterButton} ${activeFilter === 'buzios' ? styles.active : ''}`}
                  onClick={() => handleFilterChange('buzios')}
                >
                  🇧🇷 Búzios
                </button>
                <button
                  className={`${styles.filterButton} ${activeFilter === 'orlando' ? styles.active : ''}`}
                  onClick={() => handleFilterChange('orlando')}
                >
                  🇺🇸 Orlando
                </button>
              </div>
            </div>

            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Quartos</label>
              <select
                className={styles.selectFilter}
                value={bedroomFilter}
                onChange={(e) => setBedroomFilter(e.target.value)}
              >
                <option value="all">Todos</option>
                <option value="2">2 quartos</option>
                <option value="3">3 quartos</option>
                <option value="4">4+ quartos</option>
              </select>
            </div>

            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Ordenar por</label>
              <select
                className={styles.selectFilter}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="price-low">Menor preço</option>
                <option value="price-high">Maior preço</option>
                <option value="guests">Mais hóspedes</option>
              </select>
            </div>
          </div>
        </div>

        <div className={styles.stats}>
          <span className={styles.resultsCount}>
            {filteredProperties.length} {filteredProperties.length === 1 ? 'imóvel encontrado' : 'imóveis encontrados'}
          </span>
          {(bedroomFilter !== 'all' || activeFilter !== 'all') && (
            <button className={styles.clearFilters} onClick={() => {
              setActiveFilter('all');
              setBedroomFilter('all');
            }}>
              Limpar filtros
            </button>
          )}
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