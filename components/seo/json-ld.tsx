export function JsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': 'https://januscore.pro/#organization',
    name: 'Janus Core',
    url: 'https://januscore.pro',
    telephone: '+593983144424',
    email: 'jaimedrodriguezf@gmail.com',
    areaServed: ['Quito', 'Guayaquil', 'Cuenca', 'Ecuador'],
    sameAs: ['https://linkedin.com/in/jaime-rodriguez-981463262'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios Profesionales de Tecnología e IA',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Desarrollo Web y Tiendas Online AI Ready',
            description:
              'Diseño y desarrollo de plataformas web y tiendas online modernas, optimizadas para motores de búsqueda y asistentes de IA.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Posicionamiento SEO y GEO (IA)',
            description:
              'Estrategias de visibilidad en Google Maps, motores tradicionales y motores generativos como Gemini y ChatGPT.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Automatizaciones y Asistentes IA Conectados',
            description:
              'Implementación de flujos desatendidos, agentes autónomos y asistentes de IA integrados a bases de datos y sistemas transaccionales.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Analítica de Datos de Negocios',
            description:
              'Dashboards en tiempo real, métricas clave de rendimiento y modelos analíticos para la toma de decisiones empresariales.',
          },
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
