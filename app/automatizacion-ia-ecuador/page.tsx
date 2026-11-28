import type { Metadata } from 'next';
import { ServicePageLayout } from '@/components/services/service-page-layout';

export const metadata: Metadata = {
  title: 'Automatizaciones con IA y Asistentes Conectados en Ecuador | Janus Core',
  description:
    'Automatizaciones con IA y asistentes conectados en Ecuador. Ahorra cientos de horas operativas integrando WhatsApp, ERPs, SRI y bases de datos transaccionales.',
  alternates: {
    canonical: '/automatizacion-ia-ecuador',
  },
  openGraph: {
    locale: 'es_EC',
    type: 'website',
    url: 'https://januscore.pro/automatizacion-ia-ecuador',
    title: 'Automatizaciones con IA y Asistentes Conectados en Ecuador | Janus Core',
    description:
      'Ingeniería de agentes de IA y pipelines desatendidos para operaciones comerciales, contables y de servicio en Ecuador.',
    siteName: 'Janus Core',
  },
};

const FAQS = [
  {
    question: '¿Qué diferencia a un "asistente conectado" de un chatbot básico?',
    answer:
      'Un chatbot básico solo responde mensajes pregrabados con árboles rígidos de opciones. Un asistente conectado cuenta con herramientas (Model Context Protocol / APIs) que consultan tu base de datos en tiempo real, verifican stock, consultan precios, agendan citas o leen comprobantes bancarios.',
  },
  {
    question: '¿Se puede conectar con sistemas contables locales como Contífico o el portal del SRI?',
    answer:
      'Sí. Diseñamos pipelines que consumen APIs oficiales o automatizan tareas repetitivas de extracción de XML, sincronización de inventario y conciliación de facturas con validación estricta de datos.',
  },
  {
    question: '¿Qué pasa si el modelo de inteligencia artificial se equivoca o "alucina"?',
    answer:
      'Implementamos validación a dos capas: esquemas estrictos de validación (Zod/JSON Schema) y separación estricta entre la respuesta generativa y la ejecución transaccional. Para operaciones sensibles (como mover fondos o emitir documentos), se requiere confirmación humana en un clic.',
  },
  {
    question: '¿Cómo se cotiza un proyecto de automatización con IA?',
    answer:
      'Proyectos iniciales específicos (como un asistente de ventas WhatsApp conectado a catálogo o extracción automática de comprobantes) parten desde $450 USD. Sistemas complejos con múltiples integraciones ERP se evalúan según el flujo operativo.',
  },
  {
    question: '¿Cuál es el costo de mantenimiento mensual?',
    answer:
      'Depende del consumo de tokens en los proveedores de IA (OpenAI, Anthropic, Google Cloud) y del monitoreo de APIs. En la mayoría de empresas medianas, el consumo mensual de IA ronda entre $15 y $60 USD, lo cual representa una fracción mínima del costo de horas hombre ahorradas.',
  },
];

export default function AutomatizacionIaEcuadorPage() {
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://januscore.pro/automatizacion-ia-ecuador#service',
    name: 'Automatizaciones de Procesos y Asistentes IA Conectados en Ecuador',
    description:
      'Servicios de ingeniería de agentes autónomos, integración de LLMs con WhatsApp, bases de datos PostgreSQL y sistemas ERP para empresas en Ecuador.',
    provider: {
      '@type': 'ProfessionalService',
      '@id': 'https://januscore.pro/#organization',
      name: 'Janus Core',
    },
    areaServed: ['Quito', 'Guayaquil', 'Cuenca', 'Ecuador'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios de Automatización con IA',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Implementación a Medida de Agentes & Automatizaciones IA',
          },
          priceSpecification: {
            '@type': 'PriceSpecification',
            priceCurrency: 'USD',
            minPrice: '450',
          },
        },
      ],
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://januscore.pro/automatizacion-ia-ecuador#faq',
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
        currentPath="/automatizacion-ia-ecuador"
        badge="Ingeniería de Agentes & Automatización Desatendida"
        title="Automatizaciones de Procesos y Asistentes IA Conectados en Ecuador"
        subtitle="Ahorra cientos de horas hombre operativas conectando modelos de IA mediante APIs con WhatsApp, tus bases de datos, sistemas ERP y portales de gestión para empresas en Quito y todo el país."
        problem={{
          title: 'Tu equipo pasa más del 40% de su jornada copiando datos y respondiendo lo mismo una y otra vez',
          description:
            'En las empresas tradicionales de Ecuador, el personal calificado pierde tiempo valioso digitando pedidos de WhatsApp a mano, persiguiendo facturas del SRI o verificando comprobantes bancarios en PDFs ilegibles.',
          points: [
            'Cuellos de botella en atención al cliente: prospectos calificados esperan horas una cotización porque el asesor está colapsado.',
            'Errores de digitación manual que generan pérdidas financieras en despachos de inventario o emisión de notas contables.',
            'Costos operativos inflados al tener que contratar más personal para tareas mecánicas en lugar de automatizarlas.',
          ],
        }}
        deliverables={{
          title: 'Capacidades Técnicas de Automatización',
          description:
            'Construimos agentes de software con memoria contextual, herramientas transaccionales seguras y supervisión en tiempo real.',
          items: [
            {
              title: 'Asistentes de Ventas y Soporte en WhatsApp',
              desc: 'Agentes inteligentes que cualifican prospectos, consultan disponibilidad real de stock y cierran pedidos 24/7.',
              icon: '💬',
            },
            {
              title: 'Extracción de Datos por Visión Artificial (OCR)',
              desc: 'Procesamiento desatendido de recibos bancarios, facturas físicas y documentos escaneados con validación matemática.',
              icon: '👁️',
            },
            {
              title: 'Integraciones ERP & APIs (Contífico, SRI, SAP)',
              desc: 'Sincronización bidireccional automática para evitar la doble digitación entre sistemas comerciales y contables.',
              icon: '🔄',
            },
            {
              title: 'Model Context Protocol (MCP) & Herramientas Seguras',
              desc: 'Arquitectura que permite a modelos LLM consultar bases de datos bajo permisos estrictos de lectura/escritura.',
              icon: '🛡️',
            },
            {
              title: 'Alertas y Notificaciones de Negocio en Tiempo Real',
              desc: 'Notificaciones automáticas por Telegram o WhatsApp ante pedidos urgentes, rupturas de stock o comprobantes sospechosos.',
              icon: '🔔',
            },
            {
              title: 'Panel de Control & Auditoría de Operaciones',
              desc: 'Dashboard para revisar el historial completo de conversaciones, acciones ejecutadas por la IA y métricas de ahorro.',
              icon: '📊',
            },
          ],
        }}
        pricing={{
          investment: 'Implementación desde $450 USD + Soporte mensual',
          timeline: '7 a 15 días hábiles para el primer flujo operativo',
          details:
            'Cada desarrollo se entrega con garantía de funcionamiento, pruebas de estrés para evitar alucinaciones y capacitación presencial o remota para tu equipo de operaciones.',
          note: 'El costo de consumo de APIs (OpenAI/Anthropic) se factura al costo directo del proveedor, típicamente menor a $30 USD/mes.',
        }}
        experience={{
          title: 'Sistemas Autónomos Corriendo en Operaciones Críticas',
          description:
            'Casos de automatización aplicada donde la precisión y la rapidez son obligatorias.',
          cases: [
            {
              tag: 'Descarga Masiva SRI',
              name: 'Kattxo Extension',
              result: 'Cola de throttling anti-baneo que automatiza la extracción de cientos de XMLs tributarios sin intervención humana.',
            },
            {
              tag: 'Validación Bancaria',
              name: 'JanusCore Verify',
              result: 'Pipeline OCR que extrae montos y códigos QR bancarios en menos de 1.8 segundos por comprobante.',
            },
            {
              tag: 'Gestión de Citas',
              name: 'DentiApp Bot',
              result: 'Confirmación y recordatorio automático de citas clínicas por mensajería reduciendo el ausentismo en un 35%.',
            },
          ],
        }}
        faqs={FAQS}
        whatsappMessage="Hola Janus Core! Quiero automatizar un proceso operativo / conectar un Asistente de IA en mi empresa en Ecuador."
      />
    </>
  );
}
