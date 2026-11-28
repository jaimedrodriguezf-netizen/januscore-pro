import type { Metadata } from 'next';
import { ServicePageLayout } from '@/components/services/service-page-layout';

export const metadata: Metadata = {
  title: 'Desarrollo Web y Tiendas Online AI Ready en Ecuador',
  description:
    'Desarrollo web y tiendas online AI Ready en Ecuador. Páginas ultra rápidas con Next.js y Astro SSR, JSON-LD estructurado y embudos directos a WhatsApp.',
  alternates: {
    canonical: '/desarrollo-web-ecuador',
  },
  openGraph: {
    locale: 'es_EC',
    type: 'website',
    url: 'https://januscore.pro/desarrollo-web-ecuador',
    title: 'Desarrollo Web y Tiendas Online AI Ready en Ecuador | Janus Core',
    description:
      'Páginas web y e-commerce modernos en Ecuador preparados para motores de búsqueda tradicionales y modelos generativos como ChatGPT y Gemini.',
    siteName: 'Janus Core',
  },
};

const FAQS = [
  {
    question: '¿Qué significa que una página web sea "AI Ready"?',
    answer:
      'Significa que además de cargar en menos de un segundo para humanos, su código contiene microdatos semánticos (JSON-LD) y una jerarquía HTML limpia que permite a ChatGPT, Perplexity y Gemini interpretar tus servicios, precios y horarios sin alucinaciones.',
  },
  {
    question: '¿Por qué Next.js o Astro en lugar de plantillas pesadas de WordPress?',
    answer:
      'Porque eliminan la lentitud y los riesgos de hackeo por plugins desactualizados. Next.js ofrece renderizado en servidor (SSR), 100% de puntuación en Core Web Vitals de Google y una tasa de conversión superior para el tráfico móvil en Ecuador.',
  },
  {
    question: '¿Cómo se conecta la tienda online con los pedidos de WhatsApp?',
    answer:
      'Desarrollamos carritos inteligentes donde el cliente arma su pedido o cotización y al pulsar "Comprar" se abre una conversación de WhatsApp con el detalle exacto de items, montos y datos de envío prellenados para cierre directo.',
  },
  {
    question: '¿Qué herramientas de medición y analítica entregan configuradas?',
    answer:
      'Entregamos el sitio con Google Search Console verificado, Google Analytics 4 (GA4) con seguimiento de eventos clave (clicks a WhatsApp, envíos de formulario) y ficha de Google Merchant Center si es catálogo de productos.',
  },
  {
    question: '¿Cuál es el tiempo promedio de entrega del proyecto?',
    answer:
      'Un sitio corporativo profesional o landing de alta conversión toma entre 10 y 15 días laborables. Una tienda online con catálogo amplio o cotizador masivo toma entre 3 y 4 semanas con capacitación incluida.',
  },
];

export default function DesarrolloWebEcuadorPage() {
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://januscore.pro/desarrollo-web-ecuador#service',
    name: 'Desarrollo Web y Tiendas Online AI Ready en Ecuador',
    description:
      'Diseño y desarrollo de sitios web de alto rendimiento y tiendas online optimizadas con SSR, JSON-LD, Search Console, GA4 y embudos a WhatsApp para negocios en Ecuador.',
    provider: {
      '@type': 'ProfessionalService',
      '@id': 'https://januscore.pro/#organization',
      name: 'Janus Core',
    },
    areaServed: ['Quito', 'Guayaquil', 'Cuenca', 'Ecuador'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios de Desarrollo Web',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Desarrollo Web Next.js / Astro SSR',
          },
          priceSpecification: {
            '@type': 'PriceSpecification',
            priceCurrency: 'USD',
            minPrice: '1000',
          },
        },
      ],
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://januscore.pro/desarrollo-web-ecuador#faq',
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
        currentPath="/desarrollo-web-ecuador"
        badge="Ingeniería Web & E-Commerce AI Ready"
        title="Desarrollo Web y Tiendas Online AI Ready en Ecuador"
        subtitle="Construimos plataformas web ultra rápidas sobre Next.js y Astro SSR con datos estructurados para Google y motores de IA (ChatGPT, Gemini), integradas a embudos directos de WhatsApp para negocios en Quito y todo Ecuador."
        problem={{
          title: 'El 85% de páginas web en Ecuador no convierten ni son entendidas por la IA',
          description:
            'La mayoría de empresas pagan por sitios web montados sobre plantillas lentas de WordPress que tardan más de 4 segundos en abrir en teléfonos celulares, pierden la mitad del tráfico y son invisibles para los asistentes generativos.',
          points: [
            'Sitios lentos que penalizan el ranking en Google y provocan abandono inmediato de clientes con internet móvil.',
            'Cero microdatos estructurados: ChatGPT o Gemini no pueden recomendar tu empresa porque el código carece de contexto semántico.',
            'Carritos de compra complejos que exigen registros engorrosos en lugar de canalizar ventas rápidas al WhatsApp del asesor.',
          ],
        }}
        deliverables={{
          title: 'Arquitectura Técnica y Entregables del Proyecto',
          description:
            'Cada desarrollo se construye con estándares de ingeniería de software moderna, garantizando velocidad y posicionamiento orgánico.',
          items: [
            {
              title: 'Arquitectura Next.js 16 / React 19 o Astro SSR',
              desc: 'Carga instantánea en menos de 1 segundo con renderizado híbrido en servidor, sin plugins lentos.',
              icon: '⚡',
            },
            {
              title: 'Marcado Semántico JSON-LD Completo',
              desc: 'Esquemas Organization, Service, Product y FAQPage validados para Google y motores de respuesta IA.',
              icon: '🧠',
            },
            {
              title: 'Setup Técnico de Medición (GSC, GA4, GMC)',
              desc: 'Indexación en Google Search Console, seguimiento de eventos en Google Analytics 4 y catálogo Merchant Center.',
              icon: '📈',
            },
            {
              title: 'Embudo de Cierre por WhatsApp Directo',
              desc: 'Cotizadores interactivos y botones de contacto con mensaje parametrizado por producto o servicio.',
              icon: '💬',
            },
            {
              title: 'Diseño Responsivo Mobile-First & Dark/Light Mode',
              desc: 'Experiencia fluida en smartphones con tipografía optimizada y accesibilidad web WCAG.',
              icon: '📱',
            },
            {
              title: 'Seguridad SSL, CSP y Hosting Cloud Serverless',
              desc: 'Despliegues en infraestructura global con protección CDN, headers de seguridad y cero mantenimiento técnico.',
              icon: '🛡️',
            },
          ],
        }}
        pricing={{
          investment: 'Desde $1,000 USD',
          timeline: '10 a 20 días hábiles',
          details:
            'El presupuesto final depende de la complejidad: landing page corporativa de alta conversión, plataforma institucional multi-sección o tienda con catálogo e inventario conectado.',
          note: 'Incluye despliegue en producción, configuración de dominio corporativo, SSL y 30 días de soporte post-lanzamiento.',
        }}
        experience={{
          title: 'Arquitectura Probada en Entornos Reales de Alto Tráfico',
          description:
            'Aplicamos los mismos principios de ingeniería utilizados en plataformas comerciales en producción activa.',
          cases: [
            {
              tag: 'E-commerce B2B',
              name: 'Tenddy Shop',
              result: 'Catálogo de más de 3,000 productos con carga instantánea y canalización de órdenes cerradas directo a WhatsApp.',
            },
            {
              tag: 'SaaS Clínico',
              name: 'DentiApp Online',
              result: 'Plataforma multi-clínica con historial médico Formulario 033 MSP e interfaz odontológica interactiva.',
            },
            {
              tag: 'Antifraude Financiero',
              name: 'JanusCore Verify',
              result: 'Motor de verificación con OCR y QR bancario sobre PostgreSQL con políticas de Row Level Security (RLS).',
            },
          ],
        }}
        faqs={FAQS}
        whatsappMessage="Hola Janus Core! Me interesa cotizar un proyecto de Desarrollo Web / Tienda Online AI Ready para mi negocio en Ecuador."
      />
    </>
  );
}
