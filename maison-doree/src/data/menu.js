export const MENU = [
  {
    id: 'entrees',
    label: 'Entrées',
    description: 'Para comenzar',
    hero: {
      name: 'Soufflé de Gruyère',
      description: 'Soufflé horneado al momento con gruyère madurado 12 meses, cebollín y una base de béchamel especiada. Servido con pan brioche y manteca de hierbas.',
      price: '$8.400',
      image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=900&q=85',
      tag: 'Firma de la casa',
    },
    items: [
      { name: 'Foie Gras Poêlé', description: 'Hígado de pato salteado en manteca, compota tibia de higos, brioche tostado y reducción de Pedro Ximénez.', price: '$12.600', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80', tags: ['Firma'] },
      { name: 'Velouté de Champignons', description: 'Crema suave de hongos silvestres con aceite de trufa negra, crutones de pan de campo y cebollín fresco.', price: '$6.800', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=80', tags: ['Novedad'] },
      { name: 'Tartare de Saumon', description: 'Salmón marinado en cítricos, alcaparras, mostaza Dijon antigua y yema curada. Con tostadas de centeno.', price: '$9.200', image: 'https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=600&q=80', tags: [] },
      { name: 'Escargots à la Bourguignonne', description: 'Caracoles de Borgoña gratinados con manteca de ajo, perejil y pan de campo artesanal.', price: '$7.600', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80', tags: ['Clásico'] },
      { name: 'Salade Niçoise', description: 'Atún sellado, huevos de codorniz, judías verdes, aceitunas de Niza y vinagreta de anchoas.', price: '$8.200', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80', tags: [] },
    ],
  },
  {
    id: 'plats',
    label: 'Plats',
    description: 'Platos principales',
    hero: {
      name: 'Magret de Canard',
      description: 'Pechuga de pato a la plancha, punto rosado perfecto. Reducción de naranja y cointreau, gratin dauphinois y haricots verts salteados en manteca de avellanas.',
      price: '$18.500',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=900&q=85',
      tag: 'Plato estrella',
    },
    items: [
      { name: 'Sole Meunière', description: 'Lenguado fresco en manteca dorada con alcaparras, limón y perejil. Con puré de papa trufado.', price: '$16.200', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&q=80', tags: ['Novedad'] },
      { name: 'Entrecôte Bordelaise', description: 'Bife de chorizo añejado, salsa bordelesa de vino tinto y tuétano. Con papas soufflé.', price: '$21.000', image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=600&q=80', tags: ['Firma'] },
      { name: 'Coq au Vin', description: 'Pollo de campo braseado en vino de Borgogna con champiñones, lardons y cebollitas perla.', price: '$14.800', image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c4?w=600&q=80', tags: ['Clásico'] },
      { name: 'Ratatouille Provençale', description: 'Vegetales de temporada confitados lentamente, coulis de tomate especiado y hierbas de Provenza.', price: '$11.400', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80', tags: [] },
      { name: 'Bouillabaisse Marseillaise', description: 'Guiso provenzal de mariscos y pescados del día, caldo de azafrán, rouille y pan de baguette tostado.', price: '$19.500', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80', tags: ['Especial'] },
    ],
  },
  {
    id: 'fromages',
    label: 'Fromages',
    description: 'Tabla de quesos',
    hero: {
      name: 'Plateau de Fromages',
      description: 'Selección de quesos franceses importados: Brie de Meaux, Comté 18 meses, Roquefort Papillon y Chèvre frais. Con membrillo, nueces y uvas frescas.',
      price: '$14.800',
      image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=900&q=85',
      tag: 'Para compartir',
    },
    items: [
      { name: 'Brie de Meaux', description: 'Queso de pasta blanda, corteza florida. Suave, mantecoso, con notas de champiñón. x2 porciones.', price: '$4.200', image: 'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=600&q=80', tags: [] },
      { name: 'Comté 18 Meses', description: 'Queso de montaña con maduración larga. Complejo, con notas de avellana y frutos secos.', price: '$4.800', image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=600&q=80', tags: ['Firma'] },
      { name: 'Roquefort Papillon', description: 'El rey de los azules franceses. Intenso, cremoso, con venas de penicillium roqueforti. x2 porciones.', price: '$5.200', image: 'https://images.unsplash.com/photo-1554475901-4538ddfbccc2?w=600&q=80', tags: [] },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    description: 'El cierre perfecto',
    hero: {
      name: 'Tarte Tatin',
      description: 'Manzanas Granny Smith caramelizadas lentamente en manteca y azúcar mascabo, masa hojaldrada invertida al horno. Servida tibia con crème fraîche y helado de vainilla Bourbon.',
      price: '$7.200',
      image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=900&q=85',
      tag: 'Favorito de la casa',
    },
    items: [
      { name: 'Crème Brûlée', description: 'Crema de vainilla de Tahití con costra de azúcar caramelizado al instante con soplete. Clásico sin concesiones.', price: '$6.400', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80', tags: ['Clásico'] },
      { name: 'Moelleux au Chocolat', description: 'Bizcochuelo de chocolate Valrhona 70% con centro líquido. Con helado de almendras tostadas y polvo de cacao.', price: '$7.800', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80', tags: ['Novedad'] },
      { name: 'Île Flottante', description: 'Merengue ligero flotando en crema inglesa de vainilla con pralinée de avellanas y caramelo.', price: '$5.600', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80', tags: [] },
      { name: 'Paris-Brest', description: 'Masa choux en forma de rueda con crema muselina de praliné y avellanas caramelizadas. Receta de 1910.', price: '$6.800', image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=600&q=80', tags: ['Firma'] },
      { name: 'Mille-Feuille', description: 'Mil hojas de masa hojaldrada con crema pastelera de vainilla y glaseado de fondant en damero.', price: '$6.200', image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80', tags: [] },
    ],
  },
  {
    id: 'vins',
    label: 'Vins',
    description: 'Carta de vinos',
    hero: {
      name: 'Sélection du Sommelier',
      description: 'Nuestra carta de vinos cambia con las estaciones. El sommelier puede recomendarte el maridaje ideal para tu plato. Contamos con más de 80 etiquetas de Francia, Argentina e Italia.',
      price: 'Desde $12.000',
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=900&q=85',
      tag: 'Maridaje disponible',
    },
    items: [
      { name: 'Chablis Premier Cru', description: 'Borgogna, Francia. Mineral, fresco, con notas cítricas y de manzana verde. Ideal para mariscos.', price: '$18.000', image: 'https://images.unsplash.com/photo-1474722883778-792e7990302f?w=600&q=80', tags: ['Blanco'] },
      { name: 'Côtes du Rhône Rouge', description: 'Valle del Ródano. Blend de Syrah y Grenache. Especias, frutos rojos maduros y taninos sedosos.', price: '$14.500', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80', tags: ['Tinto'] },
      { name: 'Champagne Brut NV', description: 'Blend de Chardonnay y Pinot Noir. Burbujas finas y persistentes. Notas de pan tostado y frutos blancos.', price: '$24.000', image: 'https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=600&q=80', tags: ['Espumante'] },
      { name: 'Sauternes Bordelais', description: 'Vino dulce de Burdeos. Botrytis cinerea. Miel, albaricoque y azafrán. Perfecto con foie o postres.', price: '$16.800', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80', tags: ['Dulce'] },
    ],
  },
]

export const HOURS = {
  0: [],
  1: [[12, 15], [20, 23]],
  2: [[12, 15], [20, 23]],
  3: [[12, 15], [20, 23]],
  4: [[12, 15], [20, 23]],
  5: [[12, 15], [20, 24]],
  6: [[20, 24]],
}

export const DAYS_ES = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
