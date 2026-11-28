import { createContext, useContext, useState, type ReactNode } from 'react'

export type Lang = 'es' | 'en'

type Ctx = {
  lang: Lang
  toggle: () => void
  t: (typeof dict)[Lang]
}

const dict = {
  es: {
    nav: { about: 'Sobre mí', services: 'Servicios', projects: 'Proyectos', skills: 'Habilidades', experience: 'Experiencia', education: 'Educación', contact: 'Contacto' },
    hero: {
      greeting: 'Hola, soy',
      name: 'Carlos Hernández',
      role: 'Desarrollador Full-Stack e Ingeniero en Bioinformática',
      sub: 'Maestría en Ciencia e Ingeniería de la Computación (PCIC-UNAM) · en curso',
      cta1: 'Ver proyectos',
      cta2: 'Contacto',
    },
    about: {
      title: 'Sobre mí',
      p1: 'Desarrollador full-stack e ingeniero en bioinformática, actualmente cursando la maestría en Ciencia e Ingeniería de la Computación en la UNAM (PCIC).',
      p2: 'Construyo aplicaciones web completas —frontends en React/TypeScript, backends en Python y PHP, y bases de datos MySQL— y modelos de Machine Learning. Convierto procesos manuales en sistemas que funcionan.',
      chips: ['Full-Stack Web', 'IA / Machine Learning', 'Automatización', 'SEO técnico'],
    },
    services: {
      title: 'Servicios',
      subtitle: 'Lo que puedo hacer por tu negocio',
      items: [
        { icon: '🧩', name: 'Desarrollo Web Full-Stack', desc: 'Aplicaciones y sitios completos: React + TypeScript, PHP, MySQL, APIs REST.' },
        { icon: '🤖', name: 'IA & Machine Learning', desc: 'Modelos con Python (CNN/RNN, scikit-learn) e integración de LLM / OpenAI.' },
        { icon: '⚙️', name: 'Automatización', desc: 'Procesos sin trabajo manual: webhooks, WhatsApp, Google Sheets, integraciones de APIs.' },
      ],
    },
    projects: {
      title: 'Proyectos',
      subtitle: 'Trabajo real en producción',
      live: 'Ver sitio',
      items: [
        {
          name: 'Liriano & Son Shower Doors',
          desc: 'Sitio corporativo con SEO técnico (schema.org, sitemap, Open Graph, WebP) y una aplicación interna privada (PWA) para seguimiento de trabajos, registros de clientes y reseñas, sobre una API PHP/MySQL con autenticación segura.',
        },
        {
          name: 'DKY Jewelry',
          desc: 'Tienda de joyería bilingüe (ES/EN) con catálogo dinámico, carrito e inventario, construida mobile-first. Incluye compra de oro y sección de segunda mano, más la tienda WooCommerce con financiamiento Acima. Colaboración con EliasWorks.',
        },
        {
          name: 'ZoFloridane',
          desc: 'Modernización mobile-first de una tienda WordPress/WooCommerce con entregas en Cuba: catálogo, carrito y seguimiento de pedidos, con disponibilidad por zona de entrega y pago orientado a Zelle. Colaboración con EliasWorks.',
        },
        {
          name: 'CES-CO',
          desc: 'Sitio corporativo en WordPress con diseño responsivo y SEO on-page: metadatos, encabezados, optimización de imágenes y una navegación clara.',
        },
      ],
    },
    skills: { title: 'Habilidades' },
    experience: {
      title: 'Experiencia',
      items: [
        { role: 'Desarrollador Full-Stack (Freelance)', company: 'Liriano & Son Shower Doors Corp', place: 'Miami, EE. UU. (Remoto)', period: 'mayo 2026 – Actualidad', desc: 'Sitio corporativo con SEO técnico y aplicación interna PWA (seguimiento de trabajos, registros y reseñas) sobre PHP/MySQL.', url: 'https://lirianosonglassprofessional.com/' },
        { role: 'Desarrollador Full-Stack', company: 'DKY Jewelry', place: 'Freelance · con EliasWorks', period: 'abril 2026 – septiembre 2026', desc: 'Tienda de joyería bilingüe (ES/EN) con catálogo dinámico, carrito e inventario mobile-first, más la tienda WooCommerce con financiamiento Acima. Incluye compra de oro y sección de segunda mano.', url: 'https://dkygold.com/' },
        { role: 'Desarrollador Full-Stack', company: 'ZoFloridane', place: 'Freelance · con EliasWorks', period: 'septiembre 2026', desc: 'Modernización mobile-first de una tienda WordPress/WooCommerce con entregas en Cuba: catálogo, carrito y seguimiento de pedidos, disponibilidad por zona de entrega y pago orientado a Zelle.', url: 'https://zofloridane.com/' },
        { role: 'Desarrollador WordPress', company: 'CES Co. Ltd.', place: 'Remoto', period: 'octubre 2025 – noviembre 2025', desc: 'Desarrollo y lanzamiento del sitio corporativo en WordPress con diseño responsivo y SEO on-page.', url: 'https://ces-co.org/' },
        { role: 'Apps Android en Kotlin (Compose)', company: 'Proyectos personales', place: 'Remoto', period: '2025', desc: 'Desarrollo de aplicaciones Android nativas con Kotlin y Jetpack Compose: BudgetBuddy (presupuesto/finanzas), GestionVentas (gestión de ventas) y ProductsControl (control de productos).' },
        { role: 'Clasificación de cirrosis hepática (ML)', company: 'Proyecto personal · Kaggle', place: 'Remoto', period: '2024', desc: 'Modelo de Machine Learning que predice el estadio de la cirrosis hepática con más de 96% de exactitud (25.000 registros, 19 variables, datos limpiados y aumentados sintéticamente).', url: 'https://zenodo.org/records/12628154' },
        { role: 'Happy or Sad — CNN de emociones', company: 'Proyecto personal', place: 'Remoto', period: '2024', desc: 'Red neuronal convolucional (CNN) para clasificar imágenes de personas como feliz o triste: preprocesado, entrenamiento y evaluación con accuracy, F1, sensibilidad y especificidad.', url: 'https://zenodo.org/records/12627628' },
        { role: 'Clasificación binaria de hongos', company: 'Proyecto personal', place: 'Remoto', period: '2024', desc: 'Clasificación de hongos comestibles vs. venenosos con Decision Tree, Random Forest y XGBoost; ingeniería de variables, manejo de nulos y evaluación (accuracy, recall, F1).', url: 'https://zenodo.org/records/12628133' },
        { role: 'RNN en Bioinformática (LSTM)', company: 'Proyecto de investigación', place: 'Remoto', period: '2024', desc: 'Guía de uso de redes recurrentes (LSTM) para predicción sobre secuencias temporales; entreno en TPU de Google Colab y enfoque aplicable a secuencias de ADN y series biomédicas.', url: 'https://zenodo.org/records/12797301' },
        { role: 'Simulación de tienda (reducción de varianza)', company: 'Proyecto personal', place: 'Remoto', period: '2024', desc: 'Simulación en Python de la operación de una tienda de souvenirs: llegada de grupos, recorrido, pagos y colas, con técnicas de reducción de varianza para resultados más precisos.', url: 'https://zenodo.org/records/12629072' },
      ],
    },
    education: {
      title: 'Educación',
      items: [
        { school: 'Universidad Nacional Autónoma de México (UNAM)', degree: 'Maestría en Ciencia e Ingeniería de la Computación (PCIC)', period: '2026 – en curso', url: 'https://www.pcic.unam.mx/' },
        { school: 'Universidad de las Ciencias Informáticas (UCI)', degree: 'Ingeniero en Bioinformática', period: '2022 – 2025', url: 'https://www.uci.cu/' },
      ],
    },
    contact: {
      title: 'Contacto',
      subtitle: '¿Trabajamos juntos? Cuéntame tu idea y te digo cómo la resolvería. Respondo en menos de 24 h.',
      email: 'Enviar correo',
      availability: 'Abierto a proyectos',
      availabilitySub: 'Freelance · Remoto · México / LatAm',
    },
    footer: { made: '' },
  },
  en: {
    nav: { about: 'About', services: 'Services', projects: 'Projects', skills: 'Skills', experience: 'Experience', education: 'Education', contact: 'Contact' },
    hero: {
      greeting: "Hi, I'm",
      name: 'Carlos Hernández',
      role: 'Full-Stack Developer & Bioinformatics Engineer',
      sub: 'M.Sc. in Computer Science (PCIC-UNAM) · in progress',
      cta1: 'View projects',
      cta2: 'Contact',
    },
    about: {
      title: 'About me',
      p1: 'Full-stack developer and bioinformatics engineer, currently pursuing a Master\u2019s in Computer Science at UNAM (PCIC).',
      p2: 'I build complete web applications — React/TypeScript frontends, Python and PHP backends, and MySQL databases — and Machine Learning models. I turn manual processes into working systems.',
      chips: ['Full-Stack Web', 'AI / Machine Learning', 'Automation', 'Technical SEO'],
    },
    services: {
      title: 'Services',
      subtitle: 'What I can do for your business',
      items: [
        { icon: '🧩', name: 'Full-Stack Web Development', desc: 'Complete apps and sites: React + TypeScript, PHP, MySQL, REST APIs.' },
        { icon: '🤖', name: 'AI & Machine Learning', desc: 'Python models (CNN/RNN, scikit-learn) and LLM / OpenAI integration.' },
        { icon: '⚙️', name: 'Automation', desc: 'Remove manual work: webhooks, WhatsApp, Google Sheets, API integrations.' },
      ],
    },
    projects: {
      title: 'Projects',
      subtitle: 'Real production work',
      live: 'View site',
      items: [
        {
          name: 'Liriano & Son Shower Doors',
          desc: 'Corporate website with technical SEO (schema.org, sitemap, Open Graph, WebP) and a private internal PWA for job tracking, client records and reviews, on a PHP/MySQL API with secure authentication.',
        },
        {
          name: 'DKY Jewelry',
          desc: 'Bilingual jewelry store (ES/EN) with dynamic catalog, cart and inventory, built mobile-first. Includes gold buying and a second-hand section, plus the WooCommerce store with Acima financing. Built with EliasWorks.',
        },
        {
          name: 'ZoFloridane',
          desc: 'Mobile-first modernization of a WordPress/WooCommerce store delivering in Cuba: catalog, cart and order tracking, with availability by delivery area and Zelle-oriented payment. Built with EliasWorks.',
        },
        {
          name: 'CES-CO',
          desc: 'Corporate WordPress site with responsive design and on-page SEO: meta tags, headings, image optimization and clear navigation.',
        },
      ],
    },
    skills: { title: 'Skills' },
    experience: {
      title: 'Experience',
      items: [
        { role: 'Full-Stack Developer (Freelance)', company: 'Liriano & Son Shower Doors Corp', place: 'Miami, US (Remote)', period: 'May 2026 – Present', desc: 'Corporate site with technical SEO and an internal PWA (job tracking, records and reviews) on PHP/MySQL.', url: 'https://lirianosonglassprofessional.com/' },
        { role: 'Full-Stack Developer', company: 'DKY Jewelry', place: 'Freelance · with EliasWorks', period: 'Apr 2026 – Sep 2026', desc: 'Bilingual jewelry store (ES/EN) with dynamic catalog, cart and inventory, built mobile-first, plus the WooCommerce store with Acima financing. Includes gold buying and a second-hand section.', url: 'https://dkygold.com/' },
        { role: 'Full-Stack Developer', company: 'ZoFloridane', place: 'Freelance · with EliasWorks', period: 'Sep 2026', desc: 'Mobile-first modernization of a WordPress/WooCommerce store delivering in Cuba: catalog, cart and order tracking, availability by delivery area and Zelle-oriented payment.', url: 'https://zofloridane.com/' },
        { role: 'WordPress Developer', company: 'CES Co. Ltd.', place: 'Remote', period: 'Oct 2025 – Nov 2025', desc: 'Built and launched the corporate WordPress website with responsive design and on-page technical SEO.', url: 'https://ces-co.org/' },
        { role: 'Android apps in Kotlin (Compose)', company: 'Personal projects', place: 'Remote', period: '2025', desc: 'Native Android apps built with Kotlin and Jetpack Compose: BudgetBuddy (budgeting/finance), GestionVentas (sales management) and ProductsControl (product control).' },
        { role: 'Liver Cirrhosis Stage Classification (ML)', company: 'Personal project · Kaggle', place: 'Remote', period: '2024', desc: 'Machine Learning model predicting the stage of liver cirrhosis with over 96% accuracy (25,000 records, 19 features, cleaned and synthetically augmented data).', url: 'https://zenodo.org/records/12628154' },
        { role: 'Happy or Sad — CNN emotion classifier', company: 'Personal project', place: 'Remote', period: '2024', desc: 'Convolutional Neural Network (CNN) classifying images of people as happy or sad: preprocessing, training and evaluation with accuracy, F1-score, sensitivity and specificity.', url: 'https://zenodo.org/records/12627628' },
        { role: 'Mushroom binary classification', company: 'Personal project', place: 'Remote', period: '2024', desc: 'Edible vs. poisonous mushroom classification with Decision Tree, Random Forest and XGBoost; feature engineering, missing-value handling and evaluation (accuracy, recall, F1).', url: 'https://zenodo.org/records/12628133' },
        { role: 'RNN in Bioinformatics (LSTM)', company: 'Research project', place: 'Remote', period: '2024', desc: 'Guide to using Recurrent Neural Networks (LSTM) for sequence prediction; trained on Google Colab TPU, with an approach applicable to DNA sequences and biomedical time series.', url: 'https://zenodo.org/records/12797301' },
        { role: 'Store Simulation (variance reduction)', company: 'Personal project', place: 'Remote', period: '2024', desc: 'Python simulation of a souvenir store operation: group arrivals, store tour, payments and queues, using variance reduction techniques for more accurate results.', url: 'https://zenodo.org/records/12629072' },
      ],
    },
    education: {
      title: 'Education',
      items: [
        { school: 'National Autonomous University of Mexico (UNAM)', degree: 'M.Sc. in Computer Science (PCIC)', period: '2026 – Present', url: 'https://www.pcic.unam.mx/' },
        { school: 'University of Informatic Sciences (UCI)', degree: 'Bioinformatics Engineer', period: '2022 – 2025', url: 'https://www.uci.cu/' },
      ],
    },
    contact: {
      title: 'Contact',
      subtitle: "Let's work together. Tell me your idea and I'll tell you how I'd solve it. I reply within 24 h.",
      email: 'Send email',
      availability: 'Open to projects',
      availabilitySub: 'Freelance · Remote · Mexico / LatAm',
    },
    footer: { made: '' },
  },
} as const

const LangContext = createContext<Ctx | null>(null)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en')
  const value: Ctx = {
    lang,
    toggle: () => setLang((l) => (l === 'es' ? 'en' : 'es')),
    t: dict[lang],
  }
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useI18n() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useI18n must be used within LangProvider')
  return ctx
}
