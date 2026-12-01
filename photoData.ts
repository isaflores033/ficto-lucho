export interface FictoPhoto {
  id: string;
  filename: string;
  src: string;
  width: number;
  height: number;
  orientation: 'vertical' | 'horizontal';
  projectTag: string;
  specLabel: string;
  locationNote: string;
}

export const ALL_FICTO_PHOTOS: FictoPhoto[] = [
  {
    id: 'aphro-1',
    filename: 'Aphrodiziac 1.webp',
    src: '/imgs/Aphrodiziac 1.webp',
    width: 1800,
    height: 1191,
    orientation: 'horizontal',
    projectTag: 'Aphrodiziac • Atmósfera',
    specLabel: 'Aphrodiziac',
    locationNote: 'Iluminación cálida puntual y escultura focal',
  },
  {
    id: 'aphro-2',
    filename: 'Aphrodiziac 2.webp',
    src: '/imgs/Aphrodiziac 2.webp',
    width: 1800,
    height: 1174,
    orientation: 'horizontal',
    projectTag: 'Aphrodiziac • Salón & Acústica',
    specLabel: 'Salón principal',
    locationNote: 'Control acústico, plafones y circulación fluida',
  },
  {
    id: 'aphro-3',
    filename: 'Aphrodiziac 3.webp',
    src: '/imgs/Aphrodiziac 3.webp',
    width: 1248,
    height: 1820,
    orientation: 'vertical',
    projectTag: 'Aphrodiziac • Interiorismo',
    specLabel: 'Perspectiva vertical',
    locationNote: 'Ritmo visual, mobiliario y barra al fondo',
  },
  {
    id: 'aphro-4',
    filename: 'Aphrodiziac 4.webp',
    src: '/imgs/Aphrodiziac 4.webp',
    width: 1800,
    height: 1152,
    orientation: 'horizontal',
    projectTag: 'Aphrodiziac • Iluminación escénica',
    specLabel: 'Ejes de luz',
    locationNote: 'Contraste escénico y zonificación de mesas',
  },
  {
    id: 'aphro-5',
    filename: 'Aphrodiziac 5.webp',
    src: '/imgs/Aphrodiziac 5.webp',
    width: 1800,
    height: 1188,
    orientation: 'horizontal',
    projectTag: 'Aphrodiziac • Distribución',
    specLabel: 'Layout comercial',
    locationNote: 'Optimización de densidad de sillas por m²',
  },
  {
    id: 'arbolito-1',
    filename: 'Arbolito 1.webp',
    src: '/imgs/Arbolito 1.webp',
    width: 1800,
    height: 1156,
    orientation: 'horizontal',
    projectTag: 'El Arbolito • Retail gastronómico',
    specLabel: 'Flujo & exhibición',
    locationNote: 'Diseño de mostradores, menú board y cava',
  },
  {
    id: 'arbolito-2',
    filename: 'Arbolito 2.webp',
    src: '/imgs/Arbolito 2.webp',
    width: 1800,
    height: 1146,
    orientation: 'horizontal',
    projectTag: 'El Arbolito • Ingeniería y frío',
    specLabel: 'Línea de frío',
    locationNote: 'Integración técnica de instalaciones y señalética',
  },
  {
    id: 'arbolito-3',
    filename: 'Arbolito 3.webp',
    src: '/imgs/Arbolito 3.webp',
    width: 1800,
    height: 1159,
    orientation: 'horizontal',
    projectTag: 'El Arbolito • Comedor alta rotación',
    specLabel: 'Comedor interior',
    locationNote: 'Bancas continuas y circulación operativa',
  },
  {
    id: 'arbolito-4',
    filename: 'Arbolito 4.webp',
    src: '/imgs/Arbolito 4.webp',
    width: 1800,
    height: 1172,
    orientation: 'horizontal',
    projectTag: 'El Arbolito • Simetría & Obra',
    specLabel: 'Eje arquitectónico',
    locationNote: 'Madera ranurada, acústica y durabilidad',
  },
  {
    id: 'arbolito-5',
    filename: 'Arbolito 5.webp',
    src: '/imgs/Arbolito 5.webp',
    width: 1800,
    height: 1312,
    orientation: 'horizontal',
    projectTag: 'El Arbolito • Terraza interior',
    specLabel: 'Terraza & luz natural',
    locationNote: 'Transición interior-exterior y mobiliario ligero',
  },
  {
    id: 'varias-1',
    filename: 'Varias 1.webp',
    src: '/imgs/Varias 1.webp',
    width: 1418,
    height: 1884,
    orientation: 'vertical',
    projectTag: 'Ficto Estudio • Pieza de autor',
    specLabel: 'Escultura & gaviones',
    locationNote: 'Identidad escultórica y materialidad en obra',
  },
  {
    id: 'varias-2',
    filename: 'Varias 2.webp',
    src: '/imgs/Varias 2.webp',
    width: 1236,
    height: 1826,
    orientation: 'vertical',
    projectTag: 'Un Cerdo Que No Vuela • Barra',
    specLabel: 'Diseño de barra',
    locationNote: 'Ladrillo visto, hormigón y cerámica hidráulica',
  },
  {
    id: 'varias-3',
    filename: 'Varias 3.webp',
    src: '/imgs/Varias 3.webp',
    width: 1800,
    height: 1152,
    orientation: 'horizontal',
    projectTag: 'Un Cerdo Que No Vuela • Lounge',
    specLabel: 'Arquitectura interior',
    locationNote: 'Doble ambiente, cubierta desplazable y barra',
  },
  {
    id: 'varias-4',
    filename: 'Varias 4.webp',
    src: '/imgs/Varias 4.webp',
    width: 1800,
    height: 1171,
    orientation: 'horizontal',
    projectTag: 'Concepto Mexicano • Identidad',
    specLabel: 'Color & carácter',
    locationNote: 'Identidad vibrante, barra frontal y gráfica mural',
  },
  {
    id: 'varias-5',
    filename: 'Varias 5.webp',
    src: '/imgs/Varias 5.webp',
    width: 1800,
    height: 1074,
    orientation: 'horizontal',
    projectTag: 'Un Cerdo Que No Vuela • Operación',
    specLabel: 'Barra operativa',
    locationNote: 'Ergonomía de servicio y protagonismo escénico',
  },
];

export interface PhotoAssignments {
  heroCarousel: string[]; // 8 photos for the Melius spatial arc & showcase
  modules: [string, string, string]; // 3 module sticky photos
  luchoPortrait: string; // 1 vertical/editorial photo for Authority block
}

export const DEFAULT_PHOTO_ASSIGNMENTS: PhotoAssignments = {
  heroCarousel: [
    '/imgs/Varias 3.webp',
    '/imgs/Aphrodiziac 1.webp',
    '/imgs/Varias 2.webp',
    '/imgs/Arbolito 5.webp',
    '/imgs/Aphrodiziac 3.webp',
    '/imgs/Varias 4.webp',
    '/imgs/Arbolito 1.webp',
    '/imgs/Aphrodiziac 4.webp',
  ],
  modules: [
    '/imgs/Varias 5.webp',      // 01. Cómo escoger el local ideal
    '/imgs/Aphrodiziac 2.webp', // 02. Qué esperar realmente de tu equipo de diseño y construcción
    '/imgs/Arbolito 4.webp',    // 03. Cuánto tiempo y dinero vas a necesitar realmente
  ],
  luchoPortrait: '/imgs/Varias 1.webp',
};
