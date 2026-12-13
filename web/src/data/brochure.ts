export type BrochureProject = {
  id: string;
  number: string;
  title: string;
  category: string;
  type: "Residencial" | "Comercial" | "Interiores";
  areaM2: number;
  location: string;
  year: 2023 | 2024 | 2025;
  scope: string;
};

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
};

export const studioInfo = {
  tagline: "Desarrollamos tu proyecto junto a usted, desde la idea hasta la ejecución.",
  mission:
    "Diseñamos y desarrollamos proyectos de arquitectura y estructuras únicos que optimizan cada metro cuadrado de espacio, integrando funcionalidad, estética y precisión técnica. Aplicamos tecnología avanzada y criterio de diseño para crear soluciones claras, construibles y de alta calidad, alineadas a las necesidades del cliente y a su contexto.",
  vision:
    "Ser un estudio de arquitectura referente en Perú y Latinoamérica, reconocido por su capacidad de integrar diseño contemporáneo, precisión técnica y sensibilidad al contexto, desarrollando proyectos que trascienden en el tiempo y elevan el estándar de calidad en cada obra.",
  services: [
    { number: "01", title: "Diseño Arquitectónico", detail: "Anteproyectos, proyectos integrales residenciales, comerciales y urbanos." },
    { number: "02", title: "Diseño de Interiores", detail: "Espacios funcionales con identidad material, iluminación y mobiliario a medida." },
    { number: "03", title: "Diseño Estructural y Especialidades", detail: "Ingeniería sismorresistente y coordinación integral de especialidades técnicas." },
    { number: "04", title: "Ejecución de Obras", detail: "Construcción con control técnico, eficiencia en plazos y acabados de precisión." },
    { number: "05", title: "Supervisión Técnica", detail: "Acompañamiento en obra, control de calidad y cumplimiento normativo." },
  ],
  team: [
    {
      name: "Dany Smith Ríos Chanca",
      role: "Dirección · Arquitectura y Desarrollo Urbano",
      bio: "Experiencia en planes de desarrollo urbano y expedientes técnicos, integrando diseño, normativa y viabilidad para propuestas coherentes y contextualizadas con el territorio.",
    },
    {
      name: "Neecker Arturo Llatance Oyarce",
      role: "Especialista en Diseño Estructural",
      bio: "Especialista en diseño estructural sismorresistente con experiencia en proyectos de alta exigencia técnica y cálculo estructural.",
    },
    {
      name: "Wendi Guadalupe Llatance Oyarce",
      role: "Gestión ISO, Sostenibilidad y Riesgos",
      bio: "Especialista en sistemas de gestión ISO, sostenibilidad y gestión de riesgos aplicados a la planificación y calidad de proyectos.",
    },
    {
      name: "Pool Hanz Ríos Chahua",
      role: "Diseño Arquitectónico y Modelado 3D",
      bio: "Especializado en diseño arquitectónico, modelado 3D y representación visual con dominio de AutoCAD, Revit y SketchUp.",
    },
    {
      name: "Karla Vanessa Anglas Palomino",
      role: "Arquitectura y Diseño de Interiores",
      bio: "Desarrollo de propuestas arquitectónicas, herramientas digitales y diseño de interiores integrando funcionalidad, estética e identidad.",
    },
  ] satisfies TeamMember[],
};

export const brochureProjects: BrochureProject[] = [
  {
    id: "double-block",
    number: "01",
    title: "Double Block",
    category: "Vivienda multifamiliar",
    type: "Residencial",
    areaM2: 1100,
    location: "Psje. Los Claveles, Huancayo",
    year: 2025,
    scope: "Arquitectura y Desarrollo de Especialidades",
  },
  {
    id: "valle",
    number: "02",
    title: "Valle",
    category: "Vivienda multifamiliar",
    type: "Residencial",
    areaM2: 690,
    location: "Psje. Calmell del Solar, Huancayo",
    year: 2025,
    scope: "Arquitectura y Desarrollo de Especialidades",
  },
  {
    id: "royal-house",
    number: "03",
    title: "Royal House",
    category: "Vivienda multifamiliar",
    type: "Residencial",
    areaM2: 230,
    location: "Urb. La Planicie, Huancayo",
    year: 2025,
    scope: "Arquitectura, Interiores y Especialidades",
  },
  {
    id: "sandoval",
    number: "04",
    title: "Sandoval",
    category: "Ampliación y remodelación multifamiliar",
    type: "Interiores",
    areaM2: 200,
    location: "El Tambo, Huancayo",
    year: 2025,
    scope: "Diseño de Interiores y Especialidades",
  },
  {
    id: "vertice-4",
    number: "05",
    title: "Vértice 4",
    category: "Vivienda multifamiliar",
    type: "Residencial",
    areaM2: 365,
    location: "Pilcomayo, Huancayo",
    year: 2024,
    scope: "Arquitectura, Interiores y Especialidades",
  },
  {
    id: "las-colinas-2024",
    number: "06",
    title: "Las Colinas",
    category: "Vivienda unifamiliar · Residencia estudiantil",
    type: "Residencial",
    areaM2: 360,
    location: "San Antonio, Huancayo",
    year: 2024,
    scope: "Arquitectura y Desarrollo de Especialidades",
  },
  {
    id: "black-box",
    number: "07",
    title: "Black Box",
    category: "Ampliación edificio residencial",
    type: "Residencial",
    areaM2: 320,
    location: "El Tambo, Huancayo",
    year: 2024,
    scope: "Arquitectura y Desarrollo de Especialidades",
  },
  {
    id: "casa-blanca",
    number: "08",
    title: "Casa Blanca",
    category: "Ampliación vivienda multifamiliar",
    type: "Residencial",
    areaM2: 225,
    location: "Chilca, Huancayo",
    year: 2024,
    scope: "Arquitectura, Interiores y Especialidades",
  },
  {
    id: "residencial-lux",
    number: "09",
    title: "Residencial Lux",
    category: "Remodelación de vivienda multifamiliar",
    type: "Interiores",
    areaM2: 60,
    location: "Huancayo",
    year: 2024,
    scope: "Diseño de Interiores y Especialidades",
  },
  {
    id: "the-lattice",
    number: "10",
    title: "The Lattice",
    category: "Vivienda multifamiliar",
    type: "Residencial",
    areaM2: 1300,
    location: "Chilca, Huancayo",
    year: 2023,
    scope: "Arquitectura y Desarrollo de Especialidades",
  },
  {
    id: "la-huandina",
    number: "11",
    title: "La Huandina",
    category: "Vivienda · Huerto productivo (4 bloques)",
    type: "Comercial",
    areaM2: 1270,
    location: "Orcotuna, Concepción",
    year: 2023,
    scope: "Planteamiento General, Estructura Metálica e Interiores",
  },
  {
    id: "prisma-cero",
    number: "12",
    title: "Prisma Cero",
    category: "Vivienda multifamiliar",
    type: "Residencial",
    areaM2: 760,
    location: "Huancayo, Junín",
    year: 2023,
    scope: "Arquitectura y Desarrollo de Especialidades",
  },
  {
    id: "huarivilca",
    number: "13",
    title: "Huarivilca",
    category: "Local de recepciones",
    type: "Comercial",
    areaM2: 605,
    location: "Huancán, Huancayo",
    year: 2023,
    scope: "Arquitectura y Desarrollo de Especialidades",
  },
  {
    id: "slat-house",
    number: "14",
    title: "Slat House",
    category: "Vivienda multifamiliar",
    type: "Residencial",
    areaM2: 600,
    location: "Pilcomayo, Huancayo",
    year: 2023,
    scope: "Arquitectura y Desarrollo de Especialidades",
  },
  {
    id: "prisma-pop",
    number: "15",
    title: "Prisma Pop",
    category: "Vivienda multifamiliar",
    type: "Residencial",
    areaM2: 600,
    location: "El Tambo, Huancayo",
    year: 2023,
    scope: "Arquitectura y Desarrollo de Especialidades",
  },
  {
    id: "the-slope",
    number: "16",
    title: "The Slope",
    category: "Vivienda unifamiliar",
    type: "Residencial",
    areaM2: 250,
    location: "Pichanaki, Junín",
    year: 2023,
    scope: "Arquitectura y Desarrollo de Especialidades",
  },
  {
    id: "the-spine",
    number: "17",
    title: "The Spine",
    category: "Vivienda multifamiliar",
    type: "Residencial",
    areaM2: 250,
    location: "Huancayo",
    year: 2023,
    scope: "Arquitectura y Desarrollo de Especialidades",
  },
];

export const totalAreaM2 = brochureProjects.reduce((sum, p) => sum + p.areaM2, 0);
