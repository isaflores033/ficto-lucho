import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  CreditCard,
  Lock,
  Mail,
  MessageCircle,
  Minus,
  Plus,
  Video,
  X,
} from 'lucide-react';
import {
  ALL_FICTO_PHOTOS,
  DEFAULT_PHOTO_ASSIGNMENTS,
  FictoPhoto,
  PhotoAssignments,
} from './photoData';
import { LivePhotoTester } from './LivePhotoTester';

interface ModuleItem {
  number: '01' | '02' | '03';
  subtitle: string;
  title: string;
  intro: string;
  listTitle: string;
  bullets: string[];
  result: string;
  caption: string;
}

const HERO_GALLERY_SHAPES = [
  'w-[195px] sm:w-[245px] h-[215px] sm:h-[265px]', // 01: Medium portrait
  'w-[215px] sm:w-[275px] h-[155px] sm:h-[195px]', // 02: Landscape centered
  'w-[195px] sm:w-[245px] h-[255px] sm:h-[315px]', // 03: Tall vertical statement
  'w-[205px] sm:w-[255px] h-[200px] sm:h-[245px]', // 04: Square-ish
  'w-[195px] sm:w-[245px] h-[260px] sm:h-[320px]', // 05: Tall vertical
  'w-[220px] sm:w-[280px] h-[160px] sm:h-[200px]', // 06: Landscape centered
  'w-[200px] sm:w-[250px] h-[225px] sm:h-[275px]', // 07: Medium portrait
  'w-[215px] sm:w-[265px] h-[175px] sm:h-[215px]', // 08: Compact horizontal
];

const MODULES_DATA: ModuleItem[] = [
  {
    number: '01',
    subtitle: 'Espacio e infraestructura',
    title: 'Cómo escoger el local ideal',
    intro:
      'El local equivocado puede costarte meses de tiempo y miles de dólares. Muchos proyectos han tenido que esperar meses porque el local no cumplía con las características técnicas. O tuvieron que cambiar de espacio porque no daban los horarios.',
    listTitle: 'Aprenderás a evaluar:',
    bullets: [
      'Ubicación real vs. ubicación aparente.',
      'Accesos y circulación.',
      'Servicios básicos.',
      '¿Restricciones de vecinos?',
      'Salidas de humo y aguas residuales.',
      'Factibilidad y cálculo con referencia al arriendo: cuánto vender si el arriendo es de $1.000, $2.000, etc.',
    ],
    result:
      'Ahorra el equivalente a un mes de arriendo más garantías, evitando locales que parecen perfectos pero terminan siendo inviables.',
    caption: 'Auditoría técnica de local antes de firmar contrato',
  },
  {
    number: '02',
    subtitle: 'Metodología y coordinación',
    title: 'Qué esperar realmente de tu equipo de diseño y construcción',
    intro:
      'Muchos emprendedores alquilan primero y diseñan después. Nosotros te mostraremos por qué eso suele ser un error.',
    listTitle: 'Aprenderás:',
    bullets: [
      'Qué información te va a pedir tu equipo de diseño.',
      'Qué debes esperar de tu equipo de diseño.',
      'Qué decisiones tomar antes y cuáles deben tomar en conjunto.',
      'Cómo aprovechar de mejor manera a tus diseñadores.',
      'Cómo trabajar diseño, presupuestos y planificación en paralelo.',
    ],
    result:
      'Evita quemar dinero teniendo un local vacío mientras esperas conceptos, defines tu menú y revisas permisos. Todo esto se puede hacer sin local; es más, con toda esta información puedes empezar a buscar el local ideal.',
    caption: 'Planificación, menú y presupuesto antes de pagar arriendo',
  },
  {
    number: '03',
    subtitle: 'Presupuesto y tiempos reales',
    title: 'Cuánto tiempo y dinero vas a necesitar realmente',
    intro:
      'La mayoría de proyectos abren tarde y cuestan más de lo previsto. Algunos apuros resultan costosos. Muy costosos.',
    listTitle: 'Aprenderás a calcular:',
    bullets: [
      'Tiempo de adecuación.',
      'Capital mínimo requerido.',
      'Colchón financiero.',
      'Inversión inicial.',
      'Costos ocultos.',
      'Cronograma realista.',
    ],
    result:
      'Evita tomar decisiones apresuradas que terminan costando miles de dólares adicionales.',
    caption: 'Control financiero de obra y cronograma crítico',
  },
];

const SAVINGS_BENTO = [
  {
    num: '01',
    title: 'Meses de arriendo innecesario por elegir mal tu local.',
    detail:
      'Identifica limitaciones eléctricas, sanitarias o normativas antes de comprometer tu garantía.',
  },
  {
    num: '02',
    title: 'Meses de arriendo desperdiciado por procesos mal coordinados.',
    detail:
      'Aprende qué avanzar al 100% antes de que corra el primer día de alquiler.',
  },
  {
    num: '03',
    title: 'Gastos urgentes y sobrecostos por una mala planificación financiera.',
    detail:
      'Elimina compras de emergencia y cambios de obra a mitad de construcción.',
  },
  {
    num: '04',
    title: 'Malas sorpresas al presupuestar el flujo del proyecto.',
    detail:
      'Calcula con precisión tu colchón operativo y punto de equilibrio real.',
  },
];

const DELIVERABLES = [
  {
    num: '01',
    title: 'Checklist Técnico del Local Ideal',
    value: '$47 USD',
    description:
      'Lista de verificación punto por punto para auditar cualquier local antes de firmar contrato.',
    points: [
      'Validación de salidas de humo, gas y aguas residuales',
      'Revisión de carga eléctrica, accesos y restricciones vecinales',
      'Cálculo rápido de factibilidad según el valor del arriendo',
    ],
  },
  {
    num: '02',
    title: 'Guía de Pautas para tu Equipo de Diseño',
    value: '$67 USD',
    description:
      'Qué pedir, qué entregar y cómo coordinar tiempos sin fricciones.',
    points: [
      'Información clave que debes definir antes de contratar diseño',
      'Entregables técnicos para exigir antes de iniciar obra',
      'Secuencia para avanzar concepto y permisos sin pagar local vacío',
    ],
  },
  {
    num: '03',
    title: 'Plantilla de Presupuesto y Cronograma',
    value: '$97 USD',
    description:
      'Hoja de cálculo para proyectar tiempos de adecuación, capital mínimo y relación arriendo/ventas.',
    points: [
      'Desglose de inversión inicial, adecuación y costos ocultos',
      'Estimación de capital mínimo requerido y colchón financiero',
      'Cronograma realista por etapas hasta el día de apertura',
    ],
  },
];

const REAL_QUESTIONS = [
  {
    q: '¿Este local me sirve?',
    moduleTag: 'Módulo 01 · Selección del local',
    risk: 'Muchos emprendedores firman por emoción al ver una buena fachada y descubren tarde que no hay factibilidad para extracción de humos, carga eléctrica o permisos vecinales.',
    ctx: 'Lo evaluamos en el Módulo 01 con criterios técnicos de extracción, carga eléctrica, desagües, accesos y la fórmula real de relación arriendo vs. facturación necesaria.',
    floatClass: 'float-q-1',
    txLg: '-325px',
    tyLg: '-145px',
    txXl: '-385px',
    tyXl: '-155px',
    burstDelayMs: 120,
    tailSide: 'right' as const,
  },
  {
    q: '¿Cuánto dinero necesito realmente?',
    moduleTag: 'Módulo 03 · Presupuesto real',
    risk: 'Calcular solo el mobiliario y la cocina deja por fuera garantías, capital de trabajo, permisos e imprevistos de obra que asfixian la caja antes de inaugurar.',
    ctx: 'Desglosamos inversión dura, adecuación técnica, costos ocultos y el colchón financiero exacto para no quedarte sin liquidez a días de abrir.',
    floatClass: 'float-q-2',
    txLg: '-340px',
    tyLg: '8px',
    txXl: '-420px',
    tyXl: '10px',
    burstDelayMs: 240,
    tailSide: 'right' as const,
  },
  {
    q: '¿Cuánto tiempo va a tomar?',
    moduleTag: 'Módulo 03 · Cronograma crítico',
    risk: 'Subestimar los tiempos de diseño, licencias y obra civil provoca meses pagando alquiler con las puertas cerradas y decisiones apresuradas de último minuto.',
    ctx: 'Construimos un cronograma realista que integra conceptualización, ingeniería, obra civil y pruebas operativas antes de comprometer fechas.',
    floatClass: 'float-q-3',
    txLg: '-320px',
    tyLg: '155px',
    txXl: '-375px',
    tyXl: '165px',
    burstDelayMs: 360,
    tailSide: 'right' as const,
  },
  {
    q: '¿Cuándo debo empezar a pagar arriendo?',
    moduleTag: 'Módulo 02 · Planificación sin local',
    risk: 'Alquilar primero y diseñar después es uno de los errores más caros: quemas meses de arriendo mientras recién defines el concepto, el menú y el layout.',
    ctx: 'Te enseñamos cómo desarrollar concepto, menú, layout técnico y presupuesto base antes de firmar un contrato, para no pagar un solo mes de local vacío.',
    floatClass: 'float-q-4',
    txLg: '330px',
    tyLg: '-95px',
    txXl: '395px',
    tyXl: '-105px',
    burstDelayMs: 180,
    tailSide: 'left' as const,
  },
  {
    q: '¿Qué debería tener listo antes de construir?',
    moduleTag: 'Módulo 02 · Equipo de diseño y obra',
    risk: 'Entrar a obra sin definiciones claras genera cambios a mitad de construcción, roces con contratistas y sobrecostos que multiplican el presupuesto inicial.',
    ctx: 'Definimos la secuencia exacta entre menú, flujo operativo de cocina, pautas para tus diseñadores y presupuestos comparables antes de poner el primer ladrillo.',
    floatClass: 'float-q-5',
    txLg: '335px',
    tyLg: '115px',
    txXl: '410px',
    tyXl: '120px',
    burstDelayMs: 300,
    tailSide: 'left' as const,
  },
];

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  yOffset = 28,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -36px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transform: visible
          ? 'translate3d(0, 0, 0)'
          : `translate3d(0, ${yOffset}px, 0)`,
        opacity: visible ? 1 : 0,
      }}
      className={`transition-[opacity,transform] duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${className}`}
    >
      {children}
    </div>
  );
};

const FAQS = [
  {
    question: '¿Cuándo y cómo recibo el acceso tras pagar?',
    answer:
      'Inmediatamente después de completar tu inscripción recibirás un correo electrónico de confirmación con tu pase privado de Zoom para el lunes 07 de diciembre de 2026, el enlace para agendarlo en tu calendario y acceso anticipado a la carpeta con las 3 herramientas descargables.',
  },
  {
    question: '¿Necesito experiencia previa en gastronomía o arquitectura?',
    answer:
      'No. Mesa Cero está diseñado específicamente para traducir 19 años de diseño interior, arquitectura y operación gastronómica a un lenguaje claro, práctico y financiero, ideal tanto si estás por abrir tu primer concepto como si eres inversionista.',
  },
  {
    question: '¿Qué pasa si tengo dudas específicas sobre un local que estoy viendo?',
    answer:
      'El workshop incluye un bloque de Q&A (Preguntas y Respuestas) en directo con Lucho Vallejo. Podrás exponer las condiciones de tu local o proyecto para recibir criterio directo aplicable a tu caso.',
  },
  {
    question: '¿Qué pasa si no puedo asistir en vivo?',
    answer:
      'Aunque recomendamos asistir en vivo para aprovechar el bloque de preguntas y respuestas en directo, todos los inscritos reciben la grabación completa en alta definición más las 3 herramientas descargables al día siguiente.',
  },
  {
    question: '¿Cuáles son los métodos de pago aceptados?',
    answer:
      'Aceptamos todas las tarjetas de crédito y débito internacionales (Visa, Mastercard, American Express) a través de nuestra pasarela segura en línea, además de transferencia bancaria directa coordinada por WhatsApp.',
  },
];

export const App: React.FC = () => {
  const [photoAssignments, setPhotoAssignments] = useState<PhotoAssignments>(
    DEFAULT_PHOTO_ASSIGNMENTS
  );
  const [activeModuleIndex, setActiveModuleIndex] = useState<number>(0);
  const [activeQuestionModal, setActiveQuestionModal] = useState<number | null>(
    null
  );
  const [questionsBurstOpen, setQuestionsBurstOpen] = useState<boolean>(false);
  const [activeAudienceTab, setActiveAudienceTab] = useState<'yes' | 'no'>('yes');
  const [openTools, setOpenTools] = useState<Record<number, boolean>>({});
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const constellationStageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stageEl = constellationStageRef.current;
    if (!stageEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
            setQuestionsBurstOpen(true);
          } else if (!entry.isIntersecting && entry.intersectionRatio === 0) {
            setQuestionsBurstOpen(false);
          }
        });
      },
      { threshold: [0, 0.25, 0.45] }
    );

    observer.observe(stageEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveQuestionModal(null);
        setIsCheckoutOpen(false);
        setLegalModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const moduleRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const idx = Number(entry.target.getAttribute('data-module-index'));
          if (!Number.isNaN(idx)) {
            setActiveModuleIndex(idx);
          }
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, {
      root: null,
      rootMargin: '-28% 0px -45% 0px',
      threshold: 0.15,
    });

    moduleRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const getPhotoMetadata = (src: string, fallbackIndex: number): FictoPhoto => {
    const found = ALL_FICTO_PHOTOS.find((p) => p.src === src);
    if (found) return found;
    return {
      id: `custom-${fallbackIndex}`,
      filename: src.split('/').pop() || 'Foto Ficto',
      src,
      width: 1800,
      height: 1200,
      orientation: 'horizontal',
      projectTag: `Proyecto 0${fallbackIndex + 1}`,
      specLabel: 'Caso Ficto',
      locationNote: 'Concepto, arquitectura y apertura gastronómica',
    };
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToModule = (index: number) => {
    setActiveModuleIndex(index);
    const target = moduleRefs.current[index];
    if (target) {
      const yOffset = -100;
      const y =
        target.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const heroPhotos = photoAssignments.heroCarousel;

  return (
    <div className="min-h-screen bg-[#EFEFEA] text-[#121212] relative selection:bg-[#E5532D] selection:text-white">
      {/* =====================================================================
          BARRA SUPERIOR MINIMALISTA Y SOBRIA (CERO FUGAS)
      ====================================================================== */}
      <header className="fixed top-0 inset-x-0 z-40 bg-[#EFEFEA]/85 backdrop-blur-md border-b border-black/[0.06]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 h-16">
          <a
            href="#top"
            className="flex items-center gap-3 text-[#121212] focus:outline-none"
          >
            <span className="text-base font-semibold tracking-[-0.03em]">
              FICTO
            </span>
            <span className="text-black/20 font-light">|</span>
            <span className="text-xs text-[#5C5C59] tracking-wide">
              Mesa Cero
            </span>
          </a>

          <div className="flex items-center gap-5">
            <span className="hidden sm:inline-block text-[11px] uppercase tracking-[0.14em] text-[#5C5C59]">
              En vivo · 07 Dic 2026
            </span>
            <button
              onClick={() => scrollToSection('checkout-section')}
              className="rounded-lg bg-[#121212] hover:bg-[#E5532D] text-white px-4 py-2 text-xs font-medium transition-colors"
            >
              Reservar cupo
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          SECCIÓN 1: HERO 100VH SOBRIO + CARRUSEL INFERIOR ESCALONADO
          Aire generoso entre bloques de texto y carrusel anclado en la base
      ====================================================================== */}
      <section
        id="top"
        className="relative min-h-[100svh] flex flex-col justify-between pt-28 sm:pt-36 pb-6 sm:pb-8 melius-canvas overflow-hidden"
      >
        {/* Bloque central de texto con respiración editorial amplia */}
        <div className="flex-1 flex flex-col items-center justify-center mx-auto max-w-4xl px-5 sm:px-8 py-8 sm:py-12 text-center">
          {/* Titular Principal en 2 líneas limpias: Sans + Italic Serif editorial */}
          <h1 className="hero-enter-1 text-3xl sm:text-5xl lg:text-[58px] font-light tracking-[-0.03em] leading-[1.18] text-[#121212]">
            Ahorra{' '}
            <em className="font-serif italic font-normal text-[1.14em] tracking-[-0.01em]">
              miles de dólares
            </em>
            <br className="hidden sm:block" /> antes de comprar la{' '}
            <em className="font-serif italic font-normal text-[1.14em] tracking-[-0.01em]">
              primera silla
            </em>
          </h1>

          {/* Subtítulo breve con mayor separación vertical */}
          <p className="hero-enter-3 mx-auto mt-7 sm:mt-9 max-w-lg text-sm sm:text-base text-[#5C5C59] leading-[1.75]">
            Las tres decisiones críticas que más dinero te harán ahorrar antes
            de abrir tu negocio gastronómico.
          </p>

          {/* Acciones sobrias con aire amplio respecto al texto y al carrusel */}
          <div className="hero-enter-4 mt-9 sm:mt-11 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
            <button
              onClick={() => scrollToSection('checkout-section')}
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-[#E5532D] hover:bg-[#CC4420] px-7 py-3.5 text-sm font-medium text-white transition-colors"
            >
              Reserva tu lugar — $57 USD
            </button>

            <button
              onClick={() => scrollToSection('temario-section')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-white hover:bg-black/[0.03] text-[#121212] border border-black/10 px-6 py-3.5 text-sm font-medium transition-colors"
            >
              <span>Ver temario</span>
              <ChevronDown className="h-4 w-4 text-black/45" />
            </button>
          </div>

          <p className="hero-enter-4 mt-4 sm:mt-5 text-[11px] tracking-wide text-[#5C5C59]">
            Lunes 07 Dic 2026 · Precio regular{' '}
            <span className="line-through">$77 USD</span>
          </p>
        </div>

        {/* Carrusel continuo inferior más abajo, anclado al pie del 100vh */}
        <div className="hero-enter-5 mt-12 sm:mt-16 w-full overflow-hidden">
          <div className="animate-hero-marquee items-center">
            {[0, 1].map((loopIndex) => (
              <div
                key={`marquee-half-${loopIndex}`}
                className="flex items-center shrink-0"
                aria-hidden={loopIndex === 1}
              >
                {heroPhotos.map((src, idx) => {
                  const meta = getPhotoMetadata(src, idx);
                  const shapeClass =
                    HERO_GALLERY_SHAPES[idx % HERO_GALLERY_SHAPES.length];
                  return (
                    <div
                      key={`hero-slide-${loopIndex}-${idx}`}
                      className="shrink-0 pr-5 sm:pr-8 lg:pr-10"
                    >
                      <div
                        className={`relative ${shapeClass} overflow-hidden bg-[#E2E2DC] shadow-sm`}
                      >
                        <img
                          src={src}
                          alt={meta.projectTag}
                          loading={loopIndex === 0 && idx < 5 ? 'eager' : 'lazy'}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          PREMISA EDITORIAL (Separada del Hero con amplio respiro vertical)
      ====================================================================== */}
      <section className="py-24 sm:py-32 md:py-40 bg-[#EFEFEA] border-y border-black/[0.07]">
        <Reveal className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
          <p className="text-xl sm:text-2xl md:text-[30px] font-light tracking-[-0.02em] text-[#121212] !leading-[1.7]">
            19 años creando, diseñando y abriendo conceptos gastronómicos nos
            han enseñado una verdad:{' '}
            <em className="font-serif italic font-normal text-[1.12em] text-[#E5532D]">
              los negocios gastronómicos rara vez fracasan por la comida.
            </em>{' '}
            Fallan por decisiones equivocadas antes de abrir, y arrancar les
            cuesta mucho más de lo que debería.
          </p>
        </Reveal>
      </section>

      {/* =====================================================================
          SECCIÓN 2: ¿QUÉ APRENDERÁS? — COLUMNA STICKY + 3 MÓDULOS
      ====================================================================== */}
      <section
        id="temario-section"
        className="relative py-28 md:py-40 bg-[#F7F7F4] border-b border-black/[0.07]"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-3xl mb-20 md:mb-24">
            <h2 className="text-3xl sm:text-5xl font-light tracking-[-0.03em] text-[#121212] leading-[1.15]">
              Los 3 errores que{' '}
              <em className="font-serif italic font-normal text-[1.12em]">
                más dinero cuestan
              </em>{' '}
              en gastronomía
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* COLUMNA IZQUIERDA (5 cols - lg:sticky lg:top-24) */}
            <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
              <div className="flex items-center justify-between mb-2.5 px-0.5">
                <span className="text-xs text-[#5C5C59]">
                  Módulo {MODULES_DATA[activeModuleIndex].number} de 03 —{' '}
                  {MODULES_DATA[activeModuleIndex].subtitle}
                </span>
                <div className="flex items-center gap-1">
                  {MODULES_DATA.map((mod, idx) => (
                    <button
                      key={mod.number}
                      onClick={() => scrollToModule(idx)}
                      className={`px-2.5 py-0.5 rounded text-xs font-medium transition-all ${activeModuleIndex === idx
                        ? 'bg-[#121212] text-white'
                        : 'text-[#5C5C59] hover:text-[#121212] hover:bg-black/5'
                        }`}
                    >
                      {mod.number}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-white border border-black/10 overflow-hidden shadow-lg shadow-black/[0.04]">
                <div className="relative aspect-[4/3.6] w-full overflow-hidden bg-[#EFEFEA]">
                  {photoAssignments.modules.map((src, idx) => {
                    const isActive = activeModuleIndex === idx;
                    return (
                      <img
                        key={`sticky-mod-${idx}`}
                        src={src}
                        alt={MODULES_DATA[idx].title}
                        className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${isActive
                          ? 'opacity-100 scale-100'
                          : 'opacity-0 scale-105 pointer-events-none'
                          }`}
                      />
                    );
                  })}
                </div>

                <div className="p-6 bg-white">
                  <p className="text-xs text-[#5C5C59]">
                    {MODULES_DATA[activeModuleIndex].caption}
                  </p>
                  <h3 className="text-lg font-medium text-[#121212] mt-1">
                    {MODULES_DATA[activeModuleIndex].number}.{' '}
                    {MODULES_DATA[activeModuleIndex].title}
                  </h3>

                  <div className="mt-5 grid grid-cols-3 gap-2">
                    {MODULES_DATA.map((mod, idx) => (
                      <button
                        key={mod.number}
                        onClick={() => scrollToModule(idx)}
                        aria-label={`Ir al módulo ${mod.number}`}
                        className="text-left group focus:outline-none"
                      >
                        <div className="h-0.5 w-full bg-black/10 overflow-hidden">
                          <div
                            className={`h-full transition-all duration-500 ${idx <= activeModuleIndex
                              ? 'w-full bg-[#E5532D]'
                              : 'w-0 bg-transparent'
                              }`}
                          />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* COLUMNA DERECHA (7 cols) */}
            <div className="lg:col-span-7 space-y-12 md:space-y-16">
              {MODULES_DATA.map((mod, idx) => {
                const isActive = activeModuleIndex === idx;
                return (
                <article
                  key={mod.number}
                  ref={(el) => {
                    moduleRefs.current[idx] = el;
                  }}
                  data-module-index={idx}
                  className="scroll-mt-28"
                >
                  <Reveal
                    delay={idx * 80}
                    className={`rounded-xl bg-white border transition-all duration-500 overflow-hidden ${
                      isActive
                        ? 'border-black/20 shadow-lg shadow-black/[0.04]'
                        : 'border-black/10'
                    }`}
                  >
                    <div className="relative lg:hidden aspect-[16/9] w-full overflow-hidden border-b border-black/10">
                      <img
                        src={photoAssignments.modules[idx]}
                        alt={mod.title}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="p-7 sm:p-11">
                      <div className="flex items-center justify-between pb-5 mb-7 border-b border-black/[0.07]">
                        <span className="text-xs uppercase tracking-[0.16em] text-[#5C5C59]">
                          {mod.subtitle}
                        </span>
                        <span className="font-serif italic text-xl text-[#121212]">
                          {mod.number} / 03
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-[#121212] leading-snug">
                        {mod.number}. {mod.title}
                      </h3>

                      <p className="mt-5 text-[15px] sm:text-base text-[#3A3A38] leading-[1.75]">
                        {mod.intro}
                      </p>

                      <div className="mt-8 rounded-lg bg-[#F7F7F4] border border-black/[0.06] p-6 sm:p-8">
                        <h4 className="text-xs uppercase tracking-[0.14em] font-medium text-[#121212] mb-4">
                          {mod.listTitle}
                        </h4>
                        <ul className="space-y-3.5">
                          {mod.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-3 text-sm sm:text-[15px] text-[#3A3A38] leading-relaxed"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E5532D]" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7 rounded-lg bg-[#EFEFEA] border border-black/10 p-6">
                        <p className="text-sm sm:text-[15px] text-[#121212] leading-[1.7]">
                          <strong className="font-semibold">Resultado:</strong>{' '}
                          {mod.result}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECCIÓN 3: LO QUE TE AHORRAS
      ====================================================================== */}
      <section className="relative py-28 md:py-40 melius-canvas border-b border-black/[0.07]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-3xl">
            <h2 className="text-3xl sm:text-5xl font-light tracking-[-0.03em] text-[#121212] leading-[1.16]">
              Mesa Cero no se trata de ganar más dinero.{' '}
              <em className="font-serif italic font-normal text-[1.12em] text-[#E5532D]">
                Se trata de no perderlo.
              </em>
            </h2>
            <p className="mt-6 text-base text-[#5C5C59]">
              Si aplicas correctamente lo aprendido puedes evitar:
            </p>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-7">
            {SAVINGS_BENTO.map((item, idx) => (
              <Reveal key={item.num} delay={idx * 90} className="h-full">
                <div className="h-full rounded-xl bg-white border border-black/10 p-8 sm:p-10 flex flex-col justify-between">
                  <div className="mb-8">
                    <span className="font-serif italic text-2xl text-black/40">
                      {item.num}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg sm:text-xl font-medium tracking-[-0.015em] text-[#121212] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-sm sm:text-[15px] text-[#5C5C59] leading-[1.7]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={180} className="mt-12">
            <div className="rounded-xl bg-white border border-black/10 p-8 sm:p-11 flex flex-col md:flex-row items-center justify-between gap-8">
              <p className="text-xl sm:text-2xl font-light tracking-[-0.02em] text-[#121212] !leading-[1.55]">
                “Una sola decisión correcta puede pagar el valor completo del
                workshop{' '}
                <em className="font-serif italic font-normal text-[1.14em] text-[#E5532D]">
                  varias veces.
                </em>
                ”
              </p>

              <button
                onClick={() => scrollToSection('checkout-section')}
                className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-lg bg-[#E5532D] hover:bg-[#CC4420] px-7 py-3.5 text-sm font-medium text-white transition-colors"
              >
                <span>Reserva tu lugar ahora</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          SECCIÓN 4: ENTREGABLES Y HERRAMIENTAS INCLUIDAS
      ====================================================================== */}
      <section className="relative py-28 md:py-36 bg-[#F7F7F4] border-b border-black/[0.07]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-5xl font-light tracking-[-0.03em] text-[#121212] leading-[1.15] lg:whitespace-nowrap">
              Herramientas prácticas{' '}
              <em className="font-serif italic font-normal text-[1.12em]">
                listas para aplicar
              </em>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-start">
            {DELIVERABLES.map((tool, idx) => {
              const isExpanded = Boolean(openTools[idx]);
              const toggleTool = () =>
                setOpenTools((prev) => ({ ...prev, [idx]: !prev[idx] }));
              return (
                <Reveal key={tool.num} delay={idx * 100}>
                  <article
                    role="button"
                    tabIndex={0}
                    aria-expanded={isExpanded}
                    onClick={toggleTool}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleTool();
                      }
                    }}
                    className={`group rounded-xl bg-white border p-7 sm:p-8 cursor-pointer select-none transition-all duration-300 focus:outline-none ${
                      isExpanded
                        ? 'border-[#E5532D]/45 shadow-xl shadow-black/[0.06]'
                        : 'border-black/10 hover:border-black/25 shadow-sm'
                    }`}
                  >
                    {/* Fila superior discreta con numeración y valor */}
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-black/[0.06]">
                      <span className="font-serif italic text-2xl text-black/45">
                        {tool.num}
                      </span>
                      <span className="text-xs font-medium text-[#E5532D]">
                        Incluido hoy ·{' '}
                        <span className="line-through text-black/40">
                          {tool.value}
                        </span>
                      </span>
                    </div>

                    {/* Estado visible en reposo: solo Título + pequeña flecha interactiva */}
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-lg sm:text-xl font-medium tracking-[-0.015em] text-[#121212] leading-snug group-hover:text-[#E5532D] transition-colors">
                        {tool.title}
                      </h3>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isExpanded
                            ? 'bg-[#E5532D] border-[#E5532D] text-white rotate-180'
                            : 'bg-[#F7F7F4] border-black/10 text-[#121212] group-hover:border-[#E5532D]/50 group-hover:text-[#E5532D]'
                        }`}
                      >
                        <ChevronDown
                          className={`h-4 w-4 ${
                            isExpanded ? '' : 'arrow-invite'
                          }`}
                        />
                      </span>
                    </div>

                    {/* Contenido desplegable suave al pasar el mouse o hacer click */}
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isExpanded
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pt-5 mt-5 border-t border-black/[0.06] space-y-4">
                          <p className="text-sm sm:text-[15px] text-[#5C5C59] leading-[1.7]">
                            {tool.description}
                          </p>

                          <ul className="space-y-2.5 pt-1">
                            {tool.points.map((pt) => (
                              <li
                                key={pt}
                                className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3A3A38] leading-relaxed"
                              >
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E5532D]" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="pt-3 border-t border-black/[0.05] flex items-center justify-between text-[11px] text-[#5C5C59]">
                            <span>Plantilla descargable lista para usar</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECCIÓN 5: ¿POR QUÉ FICTO? — FOTO AL CENTRO + PREGUNTAS QUE EMERGEN POR DETRÁS
      ====================================================================== */}
      <section className="relative py-28 md:py-40 melius-canvas border-b border-black/[0.07] overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* Encabezado centrado */}
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl sm:text-5xl font-light tracking-[-0.03em] text-[#121212] leading-[1.12]">
              ¿Por qué{' '}
              <em className="font-serif italic font-normal text-[1.12em]">
                Ficto
              </em>
              ?
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-[#5C5C59]">
              Haz clic en cualquiera de las preguntas alrededor para ver cómo la
              respondemos
            </p>
          </Reveal>

          {/* Escenario espacial: las preguntas salen desde el centro DETRÁS (z-10) de la foto (z-20) */}
          <div
            ref={constellationStageRef}
            className="relative mx-auto max-w-6xl mt-14 sm:mt-20 lg:min-h-[520px] flex flex-col items-center justify-center"
          >
            {/* Preguntas flotantes en Desktop: nacen ocultas detrás de la mitad de la foto y se despliegan */}
            {REAL_QUESTIONS.map((item, idx) => (
              <div
                key={item.q}
                style={
                  {
                    '--tx-lg': item.txLg,
                    '--ty-lg': item.tyLg,
                    '--tx-xl': item.txXl,
                    '--ty-xl': item.tyXl,
                    transitionDelay: questionsBurstOpen
                      ? `${item.burstDelayMs}ms`
                      : '0ms',
                  } as React.CSSProperties
                }
                className={`hidden lg:block absolute z-10 hover:z-30 question-orbit-anchor ${
                  questionsBurstOpen
                    ? 'question-orbit-visible'
                    : 'question-orbit-hidden'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveQuestionModal(idx)}
                  className={`relative flex items-center justify-between gap-3.5 w-[250px] xl:w-[285px] rounded-2xl bg-white/95 backdrop-blur-md border border-black/10 px-5 py-4 text-left hover:border-[#E5532D]/60 transition-colors duration-300 group cursor-pointer ${item.floatClass}`}
                >
                  <span className="text-sm xl:text-[15px] font-normal text-[#121212] leading-snug group-hover:text-[#E5532D] transition-colors">
                    {item.q}
                  </span>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F7F7F4] text-[#121212] group-hover:bg-[#E5532D] group-hover:text-white transition-colors">
                    <Plus className="h-3.5 w-3.5" />
                  </span>

                  {/* Puntero tipo globo de pregunta apuntando hacia la foto central */}
                  {item.tailSide === 'right' ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-1.5 top-1/2 -translate-y-1/2 h-3 w-3 rotate-45 bg-white border-t border-r border-black/10 group-hover:border-[#E5532D]/60 transition-colors"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-1.5 top-1/2 -translate-y-1/2 h-3 w-3 rotate-45 bg-white border-b border-l border-black/10 group-hover:border-[#E5532D]/60 transition-colors"
                    />
                  )}
                </button>
              </div>
            ))}

            {/* Fotografía Central de Lucho Vallejo / Ficto en z-20 (delante del punto de origen) */}
            <Reveal
              yOffset={22}
              className="relative z-20 w-full max-w-[320px] sm:max-w-[360px] mx-auto"
            >
              <div className="relative overflow-hidden rounded-2xl bg-white border border-black/10 shadow-2xl shadow-black/[0.10]">
                <div className="relative aspect-[4/4.9] w-full overflow-hidden bg-[#EFEFEA]">
                  <img
                    src={photoAssignments.luchoPortrait}
                    alt="Lucho Vallejo • Director en Ficto"
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute bottom-3.5 inset-x-3.5 rounded-xl bg-white/95 backdrop-blur-md border border-black/10 p-4 text-center shadow-sm">
                    <h3 className="text-sm sm:text-base font-medium text-[#121212]">
                      Lucho Vallejo · Director en Ficto
                    </h3>
                    <p className="mt-0.5 text-[11px] sm:text-xs text-[#5C5C59]">
                      +19 años · +50 proyectos gastronómicos
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Versión Móvil / Tablet: emergen desde detrás de la foto hacia abajo con flotación suave */}
            <div className="flex lg:hidden flex-wrap items-center justify-center gap-3 mt-8 max-w-xl mx-auto">
              {REAL_QUESTIONS.map((item, idx) => (
                <div
                  key={`mob-${item.q}`}
                  style={{
                    transitionDelay: questionsBurstOpen
                      ? `${100 + idx * 80}ms`
                      : '0ms',
                    transform: questionsBurstOpen
                      ? 'translate3d(0, 0, 0) scale(1)'
                      : 'translate3d(0, -48px, 0) scale(0.75)',
                    opacity: questionsBurstOpen ? 1 : 0,
                  }}
                  className="transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                >
                  <button
                    type="button"
                    onClick={() => setActiveQuestionModal(idx)}
                    className={`inline-flex items-center gap-2.5 rounded-2xl bg-white border border-black/10 px-4 py-3 text-left text-sm text-[#121212] active:scale-[0.99] hover:border-[#E5532D]/50 transition-colors ${item.floatClass}`}
                  >
                    <span>{item.q}</span>
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F7F7F4] text-[#E5532D]">
                      <Plus className="h-3 w-3" />
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Narrativa centrada debajo de la foto */}
          <Reveal
            delay={220}
            className="mx-auto max-w-2xl text-center mt-14 sm:mt-20 space-y-6"
          >
            <p className="text-[15px] sm:text-lg text-[#3A3A38] !leading-[1.8]">
              Durante 19 años hemos participado en el desarrollo de proyectos
              gastronómicos desde su conceptualización hasta su apertura. Hemos
              visto las mismas preguntas una y otra vez.
            </p>

            <p className="text-xl sm:text-2xl md:text-[26px] font-light tracking-[-0.02em] text-[#121212] !leading-[1.55]">
              “Mesa Cero nace para responder esas preguntas{' '}
              <em className="font-serif italic font-normal text-[1.14em] text-[#E5532D]">
                antes de que cuesten dinero.
              </em>
              ”
            </p>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          SECCIÓN 6: ¿PARA QUIÉN ES?
      ====================================================================== */}
      <section className="relative py-24 md:py-32 bg-[#F7F7F4] border-b border-black/[0.07]">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal className="text-center mb-10">
            <h2 className="text-3xl sm:text-5xl font-light tracking-[-0.03em] text-[#121212]">
              ¿Es este workshop{' '}
              <em className="font-serif italic font-normal text-[1.12em]">
                para ti
              </em>
              ?
            </h2>

            <div className="mt-7 inline-flex p-1 rounded-lg bg-[#EFEFEA] border border-black/10">
              <button
                onClick={() => setActiveAudienceTab('yes')}
                className={`rounded-md px-5 py-2.5 text-xs sm:text-sm font-medium transition-all ${activeAudienceTab === 'yes'
                  ? 'bg-white text-[#121212] shadow-sm'
                  : 'text-[#5C5C59] hover:text-[#121212]'
                  }`}
              >
                Este workshop SÍ es para ti
              </button>
              <button
                onClick={() => setActiveAudienceTab('no')}
                className={`rounded-md px-5 py-2.5 text-xs sm:text-sm font-medium transition-all ${activeAudienceTab === 'no'
                  ? 'bg-white text-[#121212] shadow-sm'
                  : 'text-[#5C5C59] hover:text-[#121212]'
                  }`}
              >
                NO es para ti
              </button>
            </div>
          </Reveal>

          <Reveal delay={120}>
            {activeAudienceTab === 'yes' ? (
              <div className="rounded-xl bg-white border border-black/10 p-7 sm:p-10">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    'Personas que quieren abrir su primer negocio gastronómico.',
                    'Emprendedores que están buscando local.',
                    'Socios que están evaluando una inversión.',
                    'Personas que tienen una idea, pero aún no han firmado un contrato de arriendo.',
                  ].map((item) => (
                    <li
                      key={item}
                      className="rounded-lg bg-[#F7F7F4] border border-black/[0.06] p-5 flex items-start gap-3"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E5532D]" />
                      <span className="text-sm sm:text-[15px] text-[#121212] leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-black/[0.07] flex items-center justify-between flex-wrap gap-4">
                  <p className="text-sm text-[#5C5C59]">
                    <strong className="text-[#121212] font-medium">Nota:</strong>{' '}
                    “Mientras más temprano lo tomes, más dinero te puede ahorrar.”
                  </p>
                  <button
                    onClick={() => scrollToSection('checkout-section')}
                    className="text-xs font-medium text-[#E5532D] hover:underline flex items-center gap-1"
                  >
                    <span>Reservar mi cupo</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-xl bg-white border border-black/10 p-7 sm:p-10">
                <ul className="space-y-3.5">
                  {[
                    'Quienes ya tienen un restaurante operando y solo buscan recetas o marketing de redes sociales.',
                    'Quienes buscan fórmulas mágicas sin planificar tiempos ni inversión real.',
                  ].map((item) => (
                    <li
                      key={item}
                      className="rounded-lg bg-[#F7F7F4] border border-black/[0.06] p-5 flex items-start gap-3"
                    >
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-black/45" />
                      <span className="text-sm sm:text-[15px] text-[#3A3A38] leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          SECCIÓN 7: OFERTA Y CTA FINAL
      ====================================================================== */}
      <section
        id="checkout-section"
        className="relative py-24 md:py-32 melius-canvas border-b border-black/[0.07]"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-5xl font-light tracking-[-0.03em] text-[#121212] leading-[1.14]">
              Antes de invertir miles en tu negocio, invierte unas horas en{' '}
              <em className="font-serif italic font-normal text-[1.12em] text-[#E5532D]">
                entender dónde podrías perderlas.
              </em>
            </h2>
          </Reveal>

          <Reveal delay={140} className="rounded-2xl bg-white border border-black/10 shadow-xl shadow-black/[0.04] overflow-hidden">
            <div className="p-7 sm:p-10 md:p-12">
              <div className="flex flex-wrap items-start justify-between gap-6 pb-8 border-b border-black/[0.08]">
                <div>
                  <h3 className="text-3xl sm:text-4xl font-light tracking-[-0.02em] text-[#121212]">
                    Mesa Cero
                  </h3>
                  <p className="mt-1 text-sm sm:text-base text-[#5C5C59]">
                    Ahorra miles de dólares antes de comprar la primera silla.
                  </p>
                </div>

                <div className="rounded-xl bg-[#F7F7F4] border border-black/[0.08] px-6 py-4 text-left sm:text-right">
                  <span className="text-xs text-black/45 line-through">
                    Precio regular $77 USD
                  </span>
                  <div className="mt-0.5 flex items-baseline sm:justify-end gap-1">
                    <span className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#E5532D]">
                      $57
                    </span>
                    <span className="text-sm font-medium text-[#5C5C59]">
                      USD
                    </span>
                  </div>
                  <span className="block text-[11px] text-[#5C5C59] mt-0.5">
                    Pago único · Cupos limitados
                  </span>
                </div>
              </div>

              <div className="mt-6 rounded-lg bg-[#EFEFEA] border border-black/[0.07] p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 text-sm text-[#121212]">
                  <Video className="h-4 w-4 text-[#E5532D] shrink-0" />
                  <span>
                    En vivo vía Zoom (2-3 horas) + Q&amp;A en directo ·{' '}
                    <strong>Lunes 07 de diciembre de 2026</strong>
                  </span>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  'Sesión en vivo de 2 a 3 horas con Lucho Vallejo (07 Dic 2026).',
                  'Bloque de Q&A en directo para consultar dudas de tu proyecto o local.',
                  'Checklist Técnico del Local Ideal (Valorado en $47 USD).',
                  'Guía de Pautas para tu Equipo de Diseño (Valorado en $67 USD).',
                  'Plantilla de Presupuesto y Cronograma (Valorado en $97 USD).',
                  'Grabación completa en HD para revisar cuantas veces necesites.',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-lg bg-[#F7F7F4] border border-black/[0.05] p-3.5"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E5532D]" />
                    <span className="text-sm text-[#121212] leading-snug">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => setIsCheckoutOpen(true)}
                  className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#E5532D] hover:bg-[#CC4420] px-7 py-4 text-base font-medium text-white transition-colors"
                >
                  <span>Reserva tu cupo ahora — $57 USD</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <a
                  href="https://wa.me/593999999999?text=Hola%20Lucho%20y%20equipo%20Ficto%2C%20quiero%20reservar%20mi%20cupo%20en%20Mesa%20Cero%20($57%20USD)."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-white hover:bg-black/[0.03] text-[#121212] border border-black/15 px-6 py-4 text-sm font-medium transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#121212]" />
                  <span>Reservar por WhatsApp</span>
                </a>
              </div>

              <div className="mt-5 flex items-center justify-center gap-2 text-xs text-[#5C5C59]">
                <Lock className="h-3.5 w-3.5 text-black/40" />
                <span>
                  Pago seguro · Recibes tu acceso y las 3 herramientas de
                  inmediato
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          SECCIÓN 8: PREGUNTAS FRECUENTES
      ====================================================================== */}
      <section className="relative py-24 md:py-32 bg-[#F7F7F4] border-b border-black/[0.07]">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal className="text-center mb-12">
            <h2 className="text-3xl sm:text-5xl font-light tracking-[-0.03em] text-[#121212]">
              Preguntas{' '}
              <em className="font-serif italic font-normal text-[1.12em]">
                frecuentes
              </em>
            </h2>
          </Reveal>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-xl bg-white border border-black/10 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none"
                  >
                    <span className="text-[15px] sm:text-base font-medium text-[#121212]">
                      {faq.question}
                    </span>
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#F7F7F4] text-[#121212]">
                      {isOpen ? (
                        <Minus className="h-4 w-4 text-[#E5532D]" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm sm:text-[15px] text-[#5C5C59] leading-relaxed border-t border-black/[0.05]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECCIÓN 9: FOOTER LEGAL
      ====================================================================== */}
      <footer className="bg-[#EFEFEA] py-14 text-[#5C5C59]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-black/10">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5">
                <span className="text-base font-semibold tracking-[-0.03em] text-[#121212]">
                  FICTO
                </span>
                <span className="text-xs text-black/30">×</span>
                <span className="text-xs font-medium text-[#121212]">
                  Lucho Vallejo
                </span>
              </div>
              <p className="text-xs text-[#5C5C59] max-w-md">
                Estudio especializado en conceptualización, arquitectura
                interior y apertura de negocios gastronómicos. +19 años y +50
                proyectos ejecutados.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/593999999999?text=Hola%20equipo%20Ficto%2C%20quiero%20informaci%C3%B3n%20sobre%20el%20workshop%20Mesa%20Cero"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-white hover:bg-black/[0.03] border border-black/10 px-4 py-2 text-xs font-medium text-[#121212] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#E5532D]" />
                <span>Soporte WhatsApp</span>
              </a>
              <a
                href="mailto:hola@fictoestudio.com?subject=Consulta%20Workshop%20Mesa%20Cero"
                className="inline-flex items-center gap-2 rounded-lg bg-white hover:bg-black/[0.03] border border-black/10 px-4 py-2 text-xs font-medium text-[#121212] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#121212]" />
                <span>hola@fictoestudio.com</span>
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs">
            <p>
              © {new Date().getFullYear()} Ficto Estudio / Lucho Vallejo. Todos
              los derechos reservados.
            </p>
            <div className="flex items-center gap-6">
              <button
                onClick={() => setLegalModal('privacy')}
                className="hover:text-[#121212] underline underline-offset-4"
              >
                Políticas de Privacidad
              </button>
              <button
                onClick={() => setLegalModal('terms')}
                className="hover:text-[#121212] underline underline-offset-4"
              >
                Términos y Condiciones
              </button>
            </div>
          </div>

          <p className="mt-5 text-[11px] text-black/45 leading-relaxed max-w-5xl">
            Descargo de responsabilidad: Los ahorros y resultados mencionados en
            Mesa Cero dependen de la correcta evaluación técnica, negociación e
            implementación por parte de cada emprendedor o inversionista en su
            respectivo mercado local. Este sitio no forma parte del sitio web de
            Meta™, Facebook™, Instagram™ ni Google™ Inc.
          </p>
        </div>
      </footer>

      {/* =====================================================================
          MODAL DE PREGUNTA INTERACTIVA (SECCIÓN ¿POR QUÉ FICTO?)
      ====================================================================== */}
      {activeQuestionModal !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveQuestionModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-2xl bg-white border border-black/10 shadow-2xl overflow-hidden text-[#121212]"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-black/[0.08] bg-[#F7F7F4]">
              <div className="flex items-center gap-2.5">
                <span className="font-serif italic text-lg text-[#E5532D]">
                  0{activeQuestionModal + 1} / 0{REAL_QUESTIONS.length}
                </span>
                <span className="text-black/20">·</span>
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#5C5C59] font-medium">
                  {REAL_QUESTIONS[activeQuestionModal].moduleTag}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveQuestionModal(null)}
                aria-label="Cerrar respuesta"
                className="rounded-lg p-1.5 text-black/50 hover:bg-black/5 hover:text-[#121212] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <h3 className="text-2xl sm:text-3xl font-light tracking-[-0.025em] text-[#121212] leading-snug">
                {REAL_QUESTIONS[activeQuestionModal].q}
              </h3>

              <div className="space-y-4">
                <div className="rounded-xl bg-[#F7F7F4] border border-black/[0.06] p-5">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#5C5C59] font-medium mb-2">
                    El error habitual antes de abrir
                  </p>
                  <p className="text-sm sm:text-[15px] text-[#3A3A38] leading-[1.7]">
                    {REAL_QUESTIONS[activeQuestionModal].risk}
                  </p>
                </div>

                <div className="rounded-xl bg-[#EFEFEA] border border-black/10 p-5">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#E5532D] font-medium mb-2">
                    Cómo lo resolvemos en Mesa Cero
                  </p>
                  <p className="text-sm sm:text-[15px] text-[#121212] leading-[1.7]">
                    {REAL_QUESTIONS[activeQuestionModal].ctx}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-black/[0.07] flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveQuestionModal(
                        (activeQuestionModal - 1 + REAL_QUESTIONS.length) %
                          REAL_QUESTIONS.length
                      )
                    }
                    aria-label="Pregunta anterior"
                    className="inline-flex items-center justify-center h-9 w-9 rounded-lg border border-black/10 bg-white hover:bg-[#F7F7F4] text-[#121212] transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveQuestionModal(
                        (activeQuestionModal + 1) % REAL_QUESTIONS.length
                      )
                    }
                    aria-label="Siguiente pregunta"
                    className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-black/10 bg-white hover:bg-[#F7F7F4] text-xs font-medium text-[#121212] transition-colors"
                  >
                    <span>Siguiente pregunta</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setActiveQuestionModal(null);
                    scrollToSection('checkout-section');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#E5532D] hover:bg-[#CC4420] px-4 py-2 text-xs font-medium text-white transition-colors"
                >
                  <span>Reservar cupo</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL DE RESERVA RÁPIDA
      ====================================================================== */}
      {isCheckoutOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-lg rounded-xl bg-white border border-black/10 shadow-2xl overflow-hidden text-[#121212]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-black/10 bg-[#F7F7F4]">
              <h3 className="text-base font-medium text-[#121212]">
                Reserva tu lugar en Mesa Cero
              </h3>
              <button
                onClick={() => setIsCheckoutOpen(false)}
                className="rounded-md p-1.5 text-black/50 hover:bg-black/5 hover:text-[#121212]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="rounded-lg bg-[#F7F7F4] border border-black/10 p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-[#121212]">
                    Pase En Vivo Mesa Cero + 3 Herramientas
                  </p>
                  <p className="text-xs text-[#5C5C59] mt-0.5">
                    Lunes 07 Dic 2026 · Vía Zoom + Grabación HD
                  </p>
                </div>
                <div className="text-right">
                  <span className="block text-xs text-black/40 line-through">
                    $77 USD
                  </span>
                  <span className="text-xl font-semibold text-[#E5532D]">
                    $57 USD
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <a
                  href="#checkout-passthrough"
                  onClick={(e) => {
                    e.preventDefault();
                    window.open(
                      'https://wa.me/593999999999?text=Hola%20Lucho%20y%20equipo%20Ficto%2C%20quiero%20el%20link%20de%20pago%20con%20tarjeta%20para%20reservar%20mi%20cupo%20en%20Mesa%20Cero%20($57%20USD).',
                      '_blank'
                    );
                  }}
                  className="w-full flex items-center justify-between rounded-lg bg-[#E5532D] hover:bg-[#CC4420] px-5 py-4 font-medium text-white transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <CreditCard className="h-5 w-5" />
                    <div className="text-left">
                      <span className="block text-sm sm:text-base">
                        Pagar con Tarjeta de Crédito / Débito
                      </span>
                      <span className="block text-xs text-white/80 font-normal">
                        Acceso inmediato · Pasarela segura
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5" />
                </a>

                <a
                  href="https://wa.me/593999999999?text=Hola%20Lucho%20y%20equipo%20Ficto%2C%20quiero%20reservar%20mi%20cupo%20en%20el%20workshop%20Mesa%20Cero%20($57%20USD)%20por%20transferencia%20o%20atenci%C3%B3n%20directa."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between rounded-lg bg-white hover:bg-[#F7F7F4] border border-black/15 px-5 py-4 font-medium text-[#121212] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle className="h-5 w-5 text-[#E5532D]" />
                    <div className="text-left">
                      <span className="block text-sm sm:text-base">
                        Reservar por WhatsApp / Transferencia
                      </span>
                      <span className="block text-xs text-[#5C5C59] font-normal">
                        Atención directa del equipo de Ficto
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-black/50" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL LEGAL
      ====================================================================== */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-2xl rounded-xl bg-white border border-black/10 shadow-2xl overflow-hidden text-[#121212] max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-black/10 bg-[#F7F7F4]">
              <h3 className="text-base font-medium text-[#121212]">
                {legalModal === 'privacy'
                  ? 'Políticas de Privacidad — Ficto Estudio'
                  : 'Términos y Condiciones — Workshop Mesa Cero'}
              </h3>
              <button
                onClick={() => setLegalModal(null)}
                className="rounded-md p-1.5 text-black/50 hover:bg-black/5 hover:text-[#121212]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4 text-sm text-[#3A3A38] leading-relaxed">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    En <strong>Ficto Estudio</strong> respetamos tu privacidad y
                    protegemos los datos personales proporcionados al
                    inscribirte en el workshop <strong>Mesa Cero</strong>.
                  </p>
                  <p>
                    <strong>1. Uso de la información:</strong> Tu nombre, correo
                    electrónico y número de WhatsApp se utilizan exclusivamente
                    para enviarte los accesos a la sesión en vivo vía Zoom,
                    entregar las 3 herramientas descargables, remitir la
                    grabación del evento y brindarte soporte directo.
                  </p>
                  <p>
                    <strong>2. Confidencialidad:</strong> No vendemos,
                    alquilamos ni cedemos tus datos personales a terceros.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    La inscripción al workshop <strong>Mesa Cero</strong> otorga
                    un pase personal para asistir a la sesión en vivo del lunes
                    07 de diciembre de 2026, junto con acceso a la grabación y
                    las tres herramientas descargables de trabajo.
                  </p>
                  <p>
                    <strong>1. Propiedad intelectual:</strong> Todo el material
                    metodológico, plantillas, checklists y grabaciones son
                    propiedad intelectual de Ficto / Lucho Vallejo para uso
                    exclusivo del participante en sus propios proyectos.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          WIDGET FLOTANTE TEMPORAL "PROBAR FOTOS"
      ====================================================================== */}
      <LivePhotoTester
        assignments={photoAssignments}
        onChange={setPhotoAssignments}
      />
    </div>
  );
};

export default App;
