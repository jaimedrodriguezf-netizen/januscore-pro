import type { Metadata } from 'next';
import { ServicePageLayout } from '@/components/services/service-page-layout';

export const metadata: Metadata = {
  title: 'Analítica de Datos y Tableros Ejecutivos en Ecuador | Janus Core',
  description:
    'Analítica de datos y tableros ejecutivos en Ecuador. Mide visitas desde ChatGPT y Gemini en GA4, embudos comerciales y KPIs en tiempo real para tomar decisiones.',
  alternates: {
    canonical: '/analitica-datos-negocios',
  },
  openGraph: {
    locale: 'es_EC',
    type: 'website',
    url: 'https://januscore.pro/analitica-datos-negocios',
    title: 'Analítica de Datos y Tableros Ejecutivos en Ecuador | Janus Core',
    description:
      'Dashboards en tiempo real y medición avanzada de conversiones para gerentes y directores comerciales en Ecuador.',
    siteName: 'Janus Core',
  },
};

const FAQS = [
  {
    question: '¿Por qué es crucial medir el tráfico que llega desde Inteligencia Artificial en GA4?',
    answer:
      'Porque usuarios que llegan desde ChatGPT, Perplexity o Gemini son prospectos con alta intención de compra que ya recibieron una recomendación cualificada de la IA. Si no tienes canales personalizados para aislarlos en GA4, estás ciego ante tus mejores leads.',
  },
  {
    question: '¿Qué tipo de tableros ejecutivos desarrollan?',
    answer:
      'Creamos dashboards interactivos conectados a tus fuentes reales: Google Analytics 4, Search Console, bases de datos PostgreSQL o reportes de ventas. Muestran KPIs clave como costo de adquisición, tasa de cierre por WhatsApp y valor de ticket promedio.',
  },
  {
    question: '¿Es necesario que mi empresa tenga grandes volúmenes de datos (Big Data)?',
    answer:
      'No. Para una pyme o empresa mediana en Ecuador, lo prioritario es la "Smart Data": tener claras 4 o 5 métricas que definen la rentabilidad de la semana en lugar de acumular gigabytes de datos que nadie revisa.',
  },
  {
    question: '¿Cómo garantizan la privacidad y seguridad de los datos comerciales?',
    answer:
      'Toda la arquitectura analítica se monta bajo protocolos de conexión segura SSL/TLS y aislamiento de credenciales. La empresa mantiene el control total de sus accesos y cuentas maestras en todo momento.',
  },
  {
    question: '¿Cuál es el tiempo de implementación de un tablero ejecutivo?',
    answer:
      'La configuración técnica de eventos en GA4 y Search Console toma 3 a 5 días hábiles. Un tablero interactivo consolidado con métricas comerciales en tiempo real se entrega en 10 a 15 días con sesión de capacitación ejecutiva.',
  },
];

export default function AnaliticaDatosNegociosPage() {
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://januscore.pro/analitica-datos-negocios#service',
    name: 'Analítica de Datos y Tableros Ejecutivos para Negocios en Ecuador',
    description:
      'Implementación de medición avanzada en Google Analytics 4 con seguimiento de tráfico desde IA, Google Search Console, embudos comerciales y dashboards en tiempo real.',
    provider: {
      '@type': 'ProfessionalService',
      '@id': 'https://januscore.pro/#organization',
      name: 'Janus Core',
    },
    areaServed: ['Quito', 'Guayaquil', 'Cuenca', 'Ecuador'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios de Analítica de Datos',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Setup Analítico GA4 + GSC + Dashboard Ejecutivo',
          },
          priceSpecification: {
            '@type': 'PriceSpecification',
            priceCurrency: 'USD',
            minPrice: '350',
          },
        },
      ],
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://januscore.pro/analitica-datos-negocios#faq',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ServicePageLayout
        currentPath="/analitica-datos-negocios"
        badge="Medición Estratégica & Inteligencia Comercial"
        title="Analítica de Datos y Tableros Ejecutivos para Negocios en Ecuador"
        subtitle="Convierte visitas anónimas en decisiones de negocio: configuramos Google Analytics 4 para rastrear tráfico desde ChatGPT y Gemini, optimizamos Search Console y diseñamos tableros en tiempo real para gerentes en Quito y Ecuador."
        problem={{
          title: 'Decisiones a ciegas: el 80% de empresas en Ecuador no saben qué canal comercial les genera clientes reales',
          description:
            'Tener un contador de visitas genérico o reportes automáticos que nadie lee no sirve para tomar decisiones de inversión publicitaria o crecimiento operativo.',
          points: [
            'Imposibilidad de saber cuántas personas llegaron recomendadas por ChatGPT o búsquedas de Google Maps antes de escribir a WhatsApp.',
            'Reportes desordenados en hojas de cálculo que tardan horas en consolidarse a fin de mes cuando ya es tarde para corregir el rumbo.',
            'Cero visibilidad sobre la fuga de prospectos: no se sabe en qué paso del catálogo o cotizador abandonan la compra.',
          ],
        }}
        deliverables={{
          title: 'Entregables Técnicos del Servicio de Analítica',
          description:
            'Estructuramos un ecosistema de medición confiable que reporta únicamente los datos que impactan en la facturación.',
          items: [
            {
              title: 'Seguimiento de Tráfico desde Asistentes de IA en GA4',
              desc: 'Segmentos personalizados para aislar y medir el volumen de leads provenientes de ChatGPT, Perplexity y Gemini.',
              icon: '🤖',
            },
            {
              title: 'Medición de Conversiones en Google Analytics 4',
              desc: 'Eventos personalizados para registrar clics en WhatsApp, descargas de catálogos y llamadas telefónicas.',
              icon: '🎯',
            },
            {
              title: 'Auditoría Profunda de Google Search Console',
              desc: 'Detección de términos de búsqueda reales con alta intención de compra y corrección de páginas sin indexar.',
              icon: '🔍',
            },
            {
              title: 'Tableros Ejecutivos en Tiempo Real',
              desc: 'Dashboards claros, visuales y accesibles desde el celular con los indicadores clave de rendimiento (KPIs).',
              icon: '📊',
            },
            {
              title: 'Análisis de Embudos de Conversión (Funnels)',
              desc: 'Identificación visual del punto exacto donde los visitantes abandonan tu propuesta comercial.',
              icon: '📉',
            },
            {
              title: 'Sesión de Transferencia & Capacitación Gerencial',
              desc: 'Taller práctico de 60 minutos con tu equipo directivo para interpretar los tableros y tomar decisiones ágiles.',
              icon: '🎓',
            },
          ],
        }}
        pricing={{
          investment: 'Configuración Analítica desde $350 USD',
          timeline: '5 a 12 días laborables',
          details:
            'Incluye auditoría de medición previa, configuración completa de etiquetas, eventos personalizados en GA4, Search Console y diseño del tablero ejecutivo.',
          note: 'Opcional: acompañamiento mensual de análisis comercial y optimización de conversión.',
        }}
        experience={{
          title: 'Dashboards Transaccionales en Producción',
          description:
            'Desarrollamos métricas en tiempo real con seguridad bancaria y almacenamiento estructurado.',
          cases: [
            {
              tag: 'Métricas Bancarias',
              name: 'JanusCore Metrics',
              result: 'Panel en tiempo real que mide tasas de verificación de comprobantes y efectividad de lectura QR por sucursal.',
            },
            {
              tag: 'E-commerce B2B',
              name: 'Tenddy Analytics',
              result: 'Seguimiento de productos más cotizados y tasa de conversión de carritos enviados a WhatsApp.',
            },
            {
              tag: 'Clínica SaaS',
              name: 'DentiApp Metrics',
              result: 'Trazabilidad de historias clínicas generadas y control de tratamientos odontológicos completados.',
            },
          ],
        }}
        faqs={FAQS}
        whatsappMessage="Hola Janus Core! Me interesa implementar Analítica de Datos y un Tablero Ejecutivo para mi negocio en Ecuador."
      />
    </>
  );
}
