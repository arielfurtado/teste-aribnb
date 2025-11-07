export const siteConfig = {
  name: 'Fabrichini Rentals',
  description: 'Descubra os melhores imóveis para aluguel em Búzios (RJ) e Orlando (FL). Casas, apartamentos e lofts selecionados para suas férias perfeitas.',
  url: 'https://fabrichini-rentals.vercel.app',
  ogImage: '/og-image.jpg',
  keywords: [
    'Búzios',
    'Orlando',
    'imóveis',
    'aluguel',
    'férias',
    'hospedagem',
    'casas',
    'apartamentos',
    'Rio de Janeiro',
    'Florida'
  ],
  creator: 'Fabrichini Rentals',
  metadataBase: new URL('https://fabrichini-rentals.vercel.app'),
};

export function generatePropertyMetadata(property) {
  if (!property) return {};

  const cityName = property.city === 'buzios' ? 'Búzios' : 'Orlando';
  
  return {
    title: `${property.title} - ${cityName} | Fabrichini Rentals`,
    description: `${property.description.substring(0, 160)}...`,
    keywords: [
      property.title,
      cityName,
      property.city === 'buzios' ? 'Búzios' : 'Orlando',
      'aluguel',
      'férias',
      'imóvel',
      `${property.bedrooms} quartos`,
      `${property.guests} hóspedes`
    ],
    openGraph: {
      title: `${property.title} - ${cityName}`,
      description: property.description,
      type: 'website',
      locale: 'pt_BR',
      url: `/imovel/${property.id}`,
      siteName: siteConfig.name,
      images: [
        {
          url: property.mainImage,
          width: 1200,
          height: 630,
          alt: property.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${property.title} - ${cityName}`,
      description: property.description,
      images: [property.mainImage],
      creator: '@fabrichinirentals',
    },
  };
}

export const defaultMetadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [
    {
      name: siteConfig.creator,
    },
  ],
  creator: siteConfig.creator,
  metadataBase: siteConfig.metadataBase,
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: '@fabrichinirentals',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};