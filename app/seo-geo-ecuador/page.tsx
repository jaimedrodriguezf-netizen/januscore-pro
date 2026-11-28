import type { Metadata } from 'next';
import { ServicePageLayout } from '@/components/services/service-page-layout';

export const metadata: Metadata = {
  title: 'Posicionamiento SEO Local y GEO (IA) en Ecuador | Janus Core',
  description:
    'Posicionamiento SEO Local y GEO en Ecuador. Domina Google Maps y sé la primera recomendación citada por ChatGPT, Gemini y Perplexity en Quito y Ecuador.',
  alternates: {
    canonical: '/seo-geo-ecuador',
  },
  openGraph: {
    locale: 'es_EC',
    type: 'website',
    url: 'https://januscore.pro/seo-geo-ecuador',
    title: 'Posicionamiento SEO Local y GEO (IA) en Ecuador | Janus Core',
    description:
      'Estrategia técnica para aparecer en el mapa de Google y en las respuestas sintetizadas por IA para búsquedas comerciales en Ecuador.',
    siteName: 'Janus Core',
  },
};

const FAQS = [
  {
    question: '¿Qué es GEO y en qué se diferencia del SEO tradicional?',
    answer:
      'GEO (Generative Engine Optimization) es la optimización de tu presencia digital para que modelos de IA como ChatGPT, Google Gemini y Perplexity citen tu empresa como fuente confiable y recomendada cuando un usuario pregunta por proveedores en Ecuador.',
  },
  {
    question: '¿Cómo influye la ficha de Google Business Profile (Google Maps) en el GEO?',
    answer:
      'Es fundamental. Google Gemini y los motores de búsqueda locales cruzan la coherencia de tu ficha (nombre, dirección, teléfono, categoría y reseñas con palabras clave) con los datos estructurados de tu web para validar que existes físicamente en Quito, Guayaquil o Cuenca.',
  },
  {
    question: '¿En cuánto tiempo se comienzan a ver resultados en el ranking local?',
    answer:
      'Las correcciones técnicas en Google Maps y metadatos suelen reflejar mejoras entre la semana 3 y 6. El posicionamiento de autoridad y las menciones recurrentes en motores generativos se consolidan entre los 2 y 4 meses de trabajo continuo.',
  },
  {
    question: '¿Qué incluye la auditoría inicial de entrada de $120–$180 USD?',
    answer:
      'Diagnóstico completo de salud SEO on-page, análisis de coherencia NAP (Name, Address, Phone) en directorios ecuatorianos, revisión de indexación para bots de IA (GPTBot, PerplexityBot) y plan de acción priorizado paso a paso.',
  },
  {
    question: '¿Por qué las reseñas de clientes deben ser "semánticas"?',
    answer:
      'Porque una reseña de 5 estrellas vacía no ayuda a la IA. Las reseñas que mencionan el servicio específico recibido ("excelente desarrollo web para mi clínica en Quito") alimentan el procesamiento de lenguaje natural de Google y los LLMs.',
  },
];

export default function SeoGeoEcuadorPage() {
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://januscore.pro/seo-geo-ecuador#service',
    name: 'Posicionamiento SEO Local y GEO (IA) en Ecuador',
    description:
      'Estrategia de posicionamiento en Google Business Profile, SEO on-page con datos estructurados y optimización GEO para ser citado por ChatGPT, Gemini y Perplexity en Ecuador.',
    provider: {
      '@type': 'ProfessionalService',
      '@id': 'https://januscore.pro/#organization',
      name: 'Janus Core',
    },
    areaServed: ['Quito', 'Guayaquil', 'Cuenca', 'Ecuador'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Planes de SEO & GEO',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Auditoría Técnica de Entrada SEO & GEO',
          },
          priceSpecification: {
            '@type': 'PriceSpecification',
            priceCurrency: 'USD',
            minPrice: '120',
            maxPrice: '180',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Gestión Mensual de Crecimiento SEO Local & GEO',
          },
          priceSpecification: {
            '@type': 'PriceSpecification',
            priceCurrency: 'USD',
            minPrice: '250',
            maxPrice: '490',
          },
        },
      ],
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://januscore.pro/seo-geo-ecuador#faq',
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
        currentPath="/seo-geo-ecuador"
        badge="Visibilidad en Google Maps & Motores de IA"
        title="Posicionamiento SEO Local y GEO (IA) en Ecuador"
        subtitle="Optimizamos tu presencia técnica para dominar Google Business Profile y posicionar a tu empresa como la respuesta recomendada por ChatGPT, Google Gemini y Perplexity para clientes en Quito y Ecuador."
        problem={{
          title: 'Tus clientes potenciales ya no solo buscan en Google: ahora le preguntan a la Inteligencia Artificial',
          description:
            'Cada vez más tomadores de decisiones en Ecuador consultan directamente a ChatGPT o Gemini para pedir recomendaciones de proveedores de confianza. Si tu negocio no tiene una estrategia GEO, eres invisible para este nuevo canal comercial.',
          points: [
            'Ficha de Google Maps desactualizada o mal categorizada que pierde clientes frente a competidores locales con mejor puntuación semántica.',
            'Cero presencia en las citas de IA: cuando alguien pide "empresas de servicios B2B en Quito", los LLMs no encuentran fuentes estructuradas sobre tu negocio.',
            'Presupuestos desperdiciados en anuncios de pago por clic que se apagan apenas se termina el saldo publicitario diario.',
          ],
        }}
        deliverables={{
          title: 'Plan Integral de Posicionamiento SEO & GEO',
          description:
            'Combinamos optimización de autoridad local en mapas con ingeniería de datos semánticos para motores generativos.',
          items: [
            {
              title: 'Optimización de Google Business Profile',
              desc: 'Configuración experta de categorías primarias y secundarias, catálogo de productos y fotos geolocalizadas.',
              icon: '📍',
            },
            {
              title: 'Estrategia de Citas en Asistentes de IA (GEO)',
              desc: 'Estructuración de contenido en formato Q&A, listas semánticas y fuentes verificables que los LLMs indexan.',
              icon: '🤖',
            },
            {
              title: 'Auditoría y Unificación NAP en Directorios',
              desc: 'Garantía de coherencia absoluta de Nombre, Dirección y Teléfono en las principales guías comerciales del país.',
              icon: '🏢',
            },
            {
              title: 'Playbook de Reseñas Semánticas',
              desc: 'Plantillas y flujo guiado para que tus clientes reales dejen reseñas con palabras clave comerciales sin riesgo de spam.',
              icon: '⭐',
            },
            {
              title: 'Marcado Schema LocalBusiness & ProfessionalService',
              desc: 'Inyección de JSON-LD con coordenadas geográficas exactas, horarios y catálogo de servicios conectado.',
              icon: '🏷️',
            },
            {
              title: 'Reporte Mensual de Posiciones & Citas de IA',
              desc: 'Seguimiento de palabras clave en Google Maps y pruebas de recomendación periódicas en ChatGPT y Perplexity.',
              icon: '📊',
            },
          ],
        }}
        pricing={{
          investment: 'Auditoría: $120–$180 USD • Gestión: $250–$490+ USD/mes',
          timeline: 'Auditoría en 5 días • Gestión mensual continua',
          details:
            'La auditoría inicial entrega el diagnóstico completo y las correcciones críticas inmediatas. La gestión mensual trabaja reseñas, citas de autoridad, contenido semántico y monitoreo de respuestas de IA.',
          note: 'Sin contratos de permanencia forzosa. Trabajamos bajo entregables claros mes a mes.',
        }}
        experience={{
          title: 'Casos Reales de Infraestructura Optimizada para Indexación',
          description:
            'Desarrollamos arquitecturas web con 100% de cumplimiento en robots.txt para bots de OpenAI, Perplexity y Googlebot.',
          cases: [
            {
              tag: 'Auditoría Contable',
              name: 'Kattxo SRI',
              result: 'Herramienta posicionada orgánicamente para búsquedas de descarga masiva XML SRI en Ecuador.',
            },
            {
              tag: 'Plataforma B2B',
              name: 'Janus Core',
              result: 'Puntaje de 100 en Core Web Vitals y robots.txt configurado para rastreadores de última generación.',
            },
            {
              tag: 'Clínica Dental',
              name: 'Red Odontológica',
              result: 'Fichas locales optimizadas con palabras clave de salud dental y procedimientos clínicos en Quito.',
            },
          ],
        }}
        faqs={FAQS}
        whatsappMessage="Hola Janus Core! Quiero consultar sobre el servicio de Posicionamiento SEO Local y GEO (IA) para mi empresa en Ecuador."
      />
    </>
  );
}
